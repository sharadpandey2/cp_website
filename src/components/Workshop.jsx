/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, Rocket, Users, ArrowRight, GraduationCap, Microscope,
  Wrench, X, CheckCircle, Loader2, MapPin, FileText, User, Mail, Phone
} from "lucide-react";

// --- FIREBASE IMPORTS ---
import { db } from "../firebase"; 
import { collection, addDoc } from "firebase/firestore"; 

// --- WORKSHOP REGISTRATION MODAL ---
const WorkshopModal = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    purpose: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // SEND TO FIREBASE "workshops" COLLECTION
      await addDoc(collection(db, "workshops"), {
        ...formData,
        date: new Date().toISOString()
      });

      setIsSuccess(true);

      // Close after delay
      setTimeout(() => {
        onClose();
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({ name: "", email: "", phone: "", city: "", purpose: "" });
        }, 300);
      }, 2000);

    } catch (error) {
      console.error("Error registering workshop:", error);
      alert("Registration failed. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#0a0a0a] border border-cyan-500/30 rounded-2xl p-8 shadow-[0_0_50px_-10px_rgba(34,211,238,0.2)] overflow-hidden z-10"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {!isSuccess ? (
              <>
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                      <GraduationCap className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Workshop Request</h3>
                  </div>
                  <p className="text-sm text-gray-400">
                    Fill in the details to schedule a session for your institution.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div className="relative group">
                    <User className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                    <input 
                      required
                      type="text" 
                      placeholder="Coordinator Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative group">
                      <Mail className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                      <input 
                        required
                        type="email" 
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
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
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div className="relative group">
                    <MapPin className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                    <input 
                      required
                      type="text" 
                      placeholder="City / Location"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                    />
                  </div>

                  {/* Purpose */}
                  <div className="relative group">
                    <FileText className="absolute top-3 left-3 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                    <textarea 
                      required
                      rows={3}
                      placeholder="Purpose of Workshop (e.g. STEM Week, Robotics Club, Annual Tech Fest)"
                      value={formData.purpose}
                      onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
                    />
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full mt-2 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-widest text-xs rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Registering...</>
                    ) : (
                      <>Submit Request <ArrowRight className="w-4 h-4" /></>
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
                <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest">Registered</h3>
                <p className="text-gray-400">Our educational coordinator will contact you shortly.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- FEATURE CARD COMPONENT ---
const SchoolFeature = ({ icon: Icon, title, desc }) => (
  <div className="flex gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-500/50 transition-all duration-300 group">
    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500/30">
      <Icon className="w-5 h-5 text-cyan-400" />
    </div>
    <div>
      <h4 className="text-white font-bold mb-1 tracking-tight">{title}</h4>
      <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
    </div>
  </div>
);

// --- MAIN WORKSHOP COMPONENT ---
export default function Workshop() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="workshop" className="relative py-24 px-6 bg-black overflow-hidden">
      
      {/* Include Modal */}
      <WorkshopModal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* Aesthetic Background Accents */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Educational Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-cyan-400 w-5 h-5" />
                <h2 className="text-cyan-500 font-mono text-xs tracking-[0.3em] uppercase">
                  Future Engineers Program
                </h2>
              </div>
              <h3 className="text-5xl md:text-6xl font-black text-white leading-tight tracking-tighter">
                INSPIRING THE NEXT <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  GENERATION OF PILOTS
                </span>
              </h3>
            </div>

            <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
              We bring the laboratory to your school. Canopy Puffs offers hands-on STEM workshops 
              where students explore the physics of flight, drone assembly, and the future of 
              autonomous technology.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <SchoolFeature 
                icon={Microscope} 
                title="Physics of Flight" 
                desc="Interactive lessons on Bernoulli's principle and aerodynamics."
              />
              <SchoolFeature 
                icon={Wrench} 
                title="Drone Assembly" 
                desc="Students build and configure their own mini-quadcopters."
              />
              <SchoolFeature 
                icon={Rocket} 
                title="Flight Sim" 
                desc="Safe, virtual environment training for future UAV pilots."
              />
              <SchoolFeature 
                icon={BookOpen} 
                title="Career Pathing" 
                desc="Insights into careers in Aerospace and Robotics."
              />
            </div>
          </motion.div>

          {/* Right Side: School Registration Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* HUD Viewfinder Borders */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-cyan-500/40 rounded-tl-xl" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-cyan-500/40 rounded-br-xl" />
            
            <div className="relative bg-[#0a0a0a] border border-white/10 p-10 rounded-[2rem] shadow-2xl backdrop-blur-xl">
              <div className="mb-8">
                <h4 className="text-white text-2xl font-bold mb-2">School Registration</h4>
                <p className="text-gray-500 text-sm">Book a session for your institution</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Student Capacity</p>
                    <p className="text-white font-bold text-sm font-mono">30 - 100 per Batch</p>
                  </div>
                </div>
                
                <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Curriculum Level</p>
                    <p className="text-white font-bold text-sm font-mono">Grade 6 - Grade 12</p>
                  </div>
                </div>
              </div>

              {/* REPLACED BUTTON HERE */}
              <button 
                onClick={() => setShowModal(true)}
                className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-[0.15em] text-xs rounded-lg transition-all flex items-center justify-center gap-2 group"
              >
                Connect for Workshop <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-center text-[10px] text-gray-600 mt-6 uppercase tracking-widest leading-loose">
                Affiliated with National STEM Standards • Certified Instructors
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}