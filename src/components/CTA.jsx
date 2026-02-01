/* eslint-disable no-unused-vars */
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, Shield, Globe, Zap, X, User, Mail, Phone, MessageSquare, Loader2 } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// --- FIREBASE IMPORTS ---
import { db } from "../firebase"; 
import { collection, addDoc } from "firebase/firestore"; 

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- Background Grid Animation ---
const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px]" 
      />
      <motion.div 
        animate={{ opacity: [0.2, 0.5, 0.2], scale: [1.2, 1, 1.2] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" 
      />
    </div>
  );
};

// --- Feature Badge Component ---
const FeatureBadge = ({ icon: Icon, text, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium text-gray-300"
  >
    <Icon className="w-3.5 h-3.5 text-cyan-400" />
    {text}
  </motion.div>
);

// --- NEW CONTACT MODAL COMPONENT ---
const ContactModal = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reason: ""
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // SEND TO FIREBASE "contacts" COLLECTION
      await addDoc(collection(db, "contacts"), {
        ...formData,
        date: new Date().toISOString()
      });

      setIsSuccess(true);
      
      // Auto close after success
      setTimeout(() => {
        onClose();
        // Reset form
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({ name: "", email: "", phone: "", reason: "" });
        }, 300);
      }, 2000);

    } catch (error) {
      console.error("Error sending contact request:", error);
      alert("Transmission failed. Check network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#0a0a0a] border border-cyan-500/30 rounded-2xl p-8 shadow-[0_0_50px_-10px_rgba(34,211,238,0.2)] overflow-hidden z-10"
          >
            {/* HUD Decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {!isSuccess ? (
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Establish Uplink</h3>
                  <p className="text-sm text-gray-400">
                    Connect with our engineering team. Please provide mission details below.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative group">
                      <User className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                      <input 
                        required
                        type="text" 
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-gray-600"
                      />
                    </div>
                    <div className="relative group">
                      <Phone className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                      <input 
                        required
                        type="tel" 
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  <div className="relative group">
                    <Mail className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                    <input 
                      required
                      type="email" 
                      placeholder="Official Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-gray-600"
                    />
                  </div>

                  <div className="relative group">
                    <MessageSquare className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                    <textarea 
                      required
                      rows={3}
                      placeholder="Mission Objective (Why do you want to connect?)"
                      value={formData.reason}
                      onChange={(e) => setFormData({...formData, reason: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-gray-600 resize-none"
                    />
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full mt-2 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-widest text-xs rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Transmitting...</>
                    ) : (
                      <>Initialize Connection <ArrowRight className="w-4 h-4" /></>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/50"
                >
                  <CheckCircle className="text-green-500 w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest">Received</h3>
                <p className="text-gray-400">Our team will establish contact shortly.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default function CTA() {
  const [showModal, setShowModal] = useState(false);
  const containerRef = useRef(null);
  
  // Parallax Effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section 
      ref={containerRef}
      className="relative py-32 overflow-hidden border-t border-white/10"
    >
      <GridBackground />

      {/* --- RENDER CONTACT MODAL --- */}
      <ContactModal isOpen={showModal} onClose={() => setShowModal(false)} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        {/* --- Top Badges --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <FeatureBadge icon={Shield} text="Military-Grade Security" delay={0} />
          <FeatureBadge icon={Globe} text="Global Logistics" delay={0.1} />
          <FeatureBadge icon={Zap} text="Next-Gen Propulsion" delay={0.2} />
        </div>

        {/* --- Main Headline --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Ready to <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-200 to-purple-400">
              ASCEND WITH US?
              <motion.span 
                className="absolute -bottom-2 left-0 w-full h-1 bg-cyan-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </h2>
        </motion.div>

        <motion.p 
          className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Initiate a sequence with Canopy Puffs. Whether for commercial partnerships, 
          technology demos, or <span className="text-cyan-400">defense contracts</span>, 
          we are ready to deploy.
        </motion.p>

        {/* --- Main CTA Button (Replaced Form) --- */}
        <motion.div 
          style={{ y }}
          className="relative inline-block group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-full opacity-75 blur transition duration-1000 group-hover:opacity-100 animate-gradient-xy" />
          
          <button 
            onClick={() => setShowModal(true)}
            className="relative px-12 py-6 bg-black rounded-full border border-white/10 ring-1 ring-white/10 flex items-center gap-4 text-white font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
          >
            Connect With Us <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* --- Footer Links / Stats --- */}
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-6">
          <div className="flex gap-8">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Engagement</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Security Clearance</a>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            System Status: Operational
          </div>
        </div>

      </div>
    </section>
  );
}