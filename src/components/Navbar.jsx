/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Zap, ShoppingBag, ArrowRight, Lock } from "lucide-react"; // Added Lock icon
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import LogoImg from "../assets/logo.svg"; 

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Updated Links Array to include Workshop
const LINKS = [
  { name: "About", href: "#about" },
  { name: "Workshop", href: "#workshop", isNew: true },
  { name: "Solutions", href: "#solutions" },
  { name: "Contact", href: "#cta" },
];

export default function Navbar({ onAdminClick }) { // Accepting a prop for the admin action if needed
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const scrolled = latest > 50;
    if (scrolled !== isScrolled) setIsScrolled(scrolled);
  });

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileOpen]);

  // Handler for admin button click
  const handleAdminClick = () => {
    if (onAdminClick) {
        onAdminClick();
    } else {
        // Fallback or placeholder behavior
        console.log("Admin clicked");
        // You might want to setIsAdminMode(true) here if you lift state up or use Context
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out border-b",
          isScrolled
            ? "bg-black/80 backdrop-blur-xl border-white/10 py-3 shadow-[0_0_30px_-10px_rgba(34,211,238,0.2)]"
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center relative">
          
          {/* --- BRAND SECTION --- */}
          <div className="flex items-center gap-6 z-50">
            <span className="hidden lg:block text-[10px] font-mono text-cyan-500/60 tracking-widest">
              
            </span>

            <a href="#" className="group flex items-center gap-4">
              <div className="relative h-12 px-2 flex items-center justify-center bg-white/5 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 group-hover:border-cyan-400/50 transition-all duration-500">
                <img 
                  src={LogoImg} 
                  alt="Canopy Puffs Logo" 
                  className="h-7 w-auto object-contain relative z-10 mix-blend-screen group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-cyan-400/10 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000" />
              </div>
              
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-[0.05em] text-white leading-none">
                  CANOPY PUFFS
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase leading-none mt-1 group-hover:text-cyan-300 transition-colors">
                  Aeronautics Pvt. Ltd.
                </span>
              </div>
            </a>
          </div>

          {/* --- DESKTOP MENU --- */}
          <ul className="hidden md:flex items-center gap-10">
            {LINKS.map((link) => (
              <li key={link.name} className="relative group">
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors block py-2"
                >
                  {link.name}
                </a>
                
                {/* "NEW" Badge for Workshop */}
                {link.isNew && (
                  <span className="absolute -top-1 -right-6 text-[8px] font-bold bg-cyan-500 text-black px-1.5 py-0.5 rounded-full animate-pulse">
                    NEW
                  </span>
                )}

                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </li>
            ))}
          </ul>

          {/* --- ACTIONS --- */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* ADMIN LOGIN BUTTON */}
            <button 
              onClick={handleAdminClick} 
              className="text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
              title="Admin Access"
            >
              <Lock className="w-4 h-4" />
            </button>

            <button className="text-gray-400 hover:text-cyan-400 transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-6 py-2.5 bg-cyan-500 text-black font-bold text-[10px] uppercase tracking-widest rounded-full overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                Order Now <Zap className="w-3 h-3 fill-black" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>
          </div>

          {/* --- MOBILE TOGGLE --- */}
          <div className="md:hidden z-50">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-md text-white"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* --- MOBILE OVERLAY --- */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-sm px-8 flex flex-col gap-8 relative z-10">
              {LINKS.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-between text-white border-b border-white/5 pb-4 group"
                >
                  <div className="flex items-center gap-3">
                    <span className="uppercase tracking-widest text-xl">{link.name}</span>
                    {/* Mobile Badge */}
                    {link.isNew && (
                      <span className="text-[9px] font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 px-2 py-0.5 rounded-full">
                        NEW
                      </span>
                    )}
                  </div>
                  <ArrowRight className="w-5 h-5 text-cyan-500 group-hover:-rotate-45 transition-transform" />
                </motion.a>
              ))}

              {/* Mobile Admin Link */}
              <motion.button
                 initial={{ x: -20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ delay: 0.5 }}
                 onClick={() => { setIsMobileOpen(false); handleAdminClick(); }}
                 className="flex items-center gap-3 text-gray-500 hover:text-white mt-4 w-full border-t border-white/5 pt-4"
              >
                <Lock className="w-4 h-4" />
                <span className="text-sm font-mono uppercase">Admin Access</span>
              </motion.button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}