/* eslint-disable no-unused-vars */
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
// Removed unused icon imports (Cpu, Battery, Wifi, ShieldCheck, Crosshair)
import { 
  ChevronDown, 
  GraduationCap
} from "lucide-react";

// --- Configuration ---
import FighterJet from "../assets/fighterjet.png"; 

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0, filter: "blur(10px)" },
  visible: { 
    y: 0, 
    opacity: 1, 
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

// --- SUB-COMPONENTS ---
// Removed unused StatBadge component

const HUDCorner = ({ className }) => (
  <div className={`absolute w-16 h-16 border-cyan-500/30 ${className} hidden md:block`}>
    <div className="absolute inset-0 border-2 border-transparent" />
  </div>
);

// --- MAIN HERO COMPONENT ---
export default function Hero() {
  const ref = useRef(null);
  
  // Scroll Animation
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // --- SCROLL HANDLERS ---
  const scrollToWorkshop = () => document.getElementById('workshop')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToSolutions = () => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section 
      ref={ref} 
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20 bg-black"
    >
      
      {/* ------------------------------------------------ */}
      {/* NORMAL HERO CONTENT                              */}
      {/* ------------------------------------------------ */}

      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y, opacity, scale }} className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
                backgroundImage: `url(${FighterJet})`,
                filter: 'brightness(0.65) contrast(1.1) saturate(0.9)' 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_90%)] opacity-70" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(34,211,238,0.02)_50%)] bg-[size:100%_4px] pointer-events-none" />
      </div>

      {/* --- HUD INTERFACE LAYER --- */}
      <div className="absolute inset-0 z-10 pointer-events-none px-6 py-6 md:p-12">
        <div className="absolute top-24 left-6 md:left-12 flex items-center gap-2 text-xs font-mono text-cyan-500/60 uppercase tracking-widest">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
        </div>
        <HUDCorner className="top-24 left-6 border-t-2 border-l-2 rounded-tl-2xl" />
        <HUDCorner className="top-24 right-6 border-t-2 border-r-2 rounded-tr-2xl" />
        <HUDCorner className="bottom-12 left-6 border-b-2 border-l-2 rounded-bl-2xl" />
        <HUDCorner className="bottom-12 right-6 border-b-2 border-r-2 rounded-br-2xl" />
      </div>

      {/* --- HERO TEXT CONTENT --- */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative z-20 text-center max-w-5xl mx-auto">
        
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="px-4 py-1.5 rounded-full border border-cyan-500/30 bg-black/60 text-cyan-400 text-[10px] font-bold tracking-[0.3em] uppercase backdrop-blur-md">
            Empowering Future Aerospace Leaders
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-6xl md:text-9xl font-black leading-none tracking-tighter text-white mb-8">
          AERIAL<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-cyan-600">
            SUPERIORITY
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10 font-medium px-4">
          Canopy Puffs bridges the gap between <span className="text-white">classroom STEM</span> and high-performance aeronautics through immersive school workshops.
        </motion.p>

        {/* --- BUTTONS --- */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-16">
          
          <motion.button onClick={scrollToSolutions} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto px-10 py-4 bg-cyan-500 text-black font-black text-xs uppercase tracking-[0.2em] rounded-sm transition-all">
            Explore Systems
          </motion.button>

          <motion.button onClick={scrollToWorkshop} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto px-10 py-4 border border-cyan-500/50 text-cyan-400 font-black text-xs uppercase tracking-[0.2em] rounded-sm flex items-center justify-center gap-3 backdrop-blur-sm group">
            <GraduationCap className="w-4 h-4 group-hover:rotate-12 transition-transform" /> Connect For Workshop
          </motion.button>

        </motion.div>

        {/* Live Specs Bar REMOVED HERE */}
      
      </motion.div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan-500/30">
        <ChevronDown className="w-10 h-10 stroke-[1px]" />
      </motion.div>
    </section>
  );
}