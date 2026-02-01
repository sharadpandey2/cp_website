/* eslint-disable no-unused-vars */
import React, { useRef, useState, useEffect } from "react";
import { 
  motion, 
  useMotionTemplate, 
  useMotionValue, 
  useSpring 
} from "framer-motion";
import { 
  Sprout, 
  ShieldAlert, 
  ArrowUpRight,
  Cpu,
  Plane, // For ASTRA Drone
  Bot,   // For Robotic Version
  ScanEye // For Detection
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- 3D TILT CARD COMPONENT ---
const TiltCard = ({ title, subtitle, theme, icon: Icon, features, index }) => {
  const ref = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }) {
    if (isTouch) return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const rotateX = useMotionTemplate`${mouseY.get() * -20}deg`;
  const rotateY = useMotionTemplate`${mouseX.get() * 20}deg`;
  
  // Dynamic Color Logic
  const getThemeColor = (opacity = 1) => {
    if (theme === "cyan") return `rgba(34, 211, 238, ${opacity})`;
    if (theme === "green") return `rgba(34, 197, 94, ${opacity})`; // Green for Agri-Bot
    return `rgba(168, 85, 247, ${opacity})`; // Purple default
  };

  const getThemeClasses = () => {
    if (theme === "cyan") return "hover:border-cyan-500/50";
    if (theme === "green") return "hover:border-green-500/50";
    return "hover:border-purple-500/50";
  };

  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${
    mouseX.get() * 100 + 50
  }% ${mouseY.get() * 100 + 50}%, ${getThemeColor(0.15)}, transparent 80%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }} // Faster stagger
      viewport={{ once: true }}
      className="relative w-full h-full min-h-[500px]"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={ isTouch ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "relative h-full overflow-hidden rounded-3xl border border-white/10 bg-black/50 backdrop-blur-sm p-6 md:p-8 group transition-colors duration-500 flex flex-col",
          getThemeClasses()
        )}
      >
        {!isTouch && (
          <motion.div
            style={{ background: spotlight }}
            className="absolute inset-0 z-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
          />
        )}

        <div style={isTouch ? {} : { transform: "translateZ(50px)" }} className="relative z-10 flex flex-col h-full flex-grow">
          
          {/* Header */}
          <div className="flex justify-between items-start mb-6 md:mb-8">
            <div className={cn(
              "p-3 md:p-4 rounded-2xl border bg-opacity-10 backdrop-blur-md transition-colors",
              theme === "cyan" && "bg-cyan-500 border-cyan-500/30 text-cyan-400",
              theme === "green" && "bg-green-500 border-green-500/30 text-green-400",
              theme === "purple" && "bg-purple-500 border-purple-500/30 text-purple-400"
            )}>
              <Icon className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            
            <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-hover:text-white transition-colors" />
          </div>

          <h3 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tight">
            {title}
          </h3>
          <p className={cn(
            "text-[10px] md:text-xs font-bold tracking-widest uppercase mb-6 md:mb-8",
            theme === "cyan" && "text-cyan-500",
            theme === "green" && "text-green-500",
            theme === "purple" && "text-purple-500"
          )}>
            {subtitle}
          </p>

          {/* Feature List */}
          <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow">
            {features.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-400 group-hover:text-gray-200 transition-colors">
                <div className={cn(
                  "mt-1.5 w-1.5 h-1.5 rounded-full shadow-[0_0_10px] flex-shrink-0",
                  theme === "cyan" && "bg-cyan-400 shadow-cyan-400",
                  theme === "green" && "bg-green-400 shadow-green-400",
                  theme === "purple" && "bg-purple-400 shadow-purple-400"
                )} />
                <span className="text-sm font-medium leading-tight">{item}</span>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <button className={cn(
            "mt-auto w-full py-3 md:py-4 rounded-xl font-bold uppercase tracking-wider text-[10px] md:text-xs transition-all flex items-center justify-center gap-2",
            "bg-white/5 border border-white/10 hover:bg-white text-white hover:text-black",
            theme === "cyan" && "hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.6)]",
            theme === "green" && "hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.6)]",
            theme === "purple" && "hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.6)]"
          )}>
            View Specs <Cpu className="w-3 h-3 md:w-4 md:h-4" />
          </button>
        </div>

        {/* Grid Background */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

export default function Solutions() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 px-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] md:text-xs text-gray-400 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            OPERATIONAL CAPABILITIES
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight"
          >
            Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-green-400 to-purple-500">Ecosystem.</span>
          </motion.h2>
        </div>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 1. ASTRA - Aerial Drone */}
          <TiltCard 
            index={0}
            title="ASTRA"
            subtitle="Drontic Sprinkling System"
            theme="cyan"
            icon={Plane}
            features={[
              "Aerial Pesticide Dispersal",
              "Automated Flight Paths",
              "Wide-Area Rapid Coverage",
              "Liquid Payload Telemetry",
              "Drift-Reduction Rotors"
            ]}
          />

          {/* 2. AGRI-BOT - Ground Robot */}
          <TiltCard 
            index={1}
            title="SMART ROVER"
            subtitle="Infection-Based Treatment"
            theme="green"
            icon={Bot}
            features={[
              "AI Infection Detection",
              "Selective Precision Spraying",
              "Ground Terrain Navigation",
              "Plant-by-Plant Diagnosis",
              "Resource Optimization Mode"
            ]}
          />

          {/* 3. DEFENSE - Surveillance */}
          <TiltCard 
            index={2}
            title="DEFENSE"
            subtitle="Tactical Surveillance Units"
            theme="purple"
            icon={ShieldAlert}
            features={[
              "Thermal / Night Vision Optics",
              "AES-256 Encrypted Datalink",
              "Autonomous Target Tracking",
              "Perimeter Breach Detection",
              "Anti-Jamming GPS Navigation"
            ]}
          />
        </div>

        {/* Bottom Stat Strip */}
        <div className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 border-t border-white/10 pt-12">
          {[
            { label: "Flight Hours", value: "12,500+" },
            { label: "Infections Cured", value: "850K+" },
            { label: "Active Units", value: "240" },
            { label: "Accuracy", value: "99.8%" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="text-center"
            >
              <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</h4>
              <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}