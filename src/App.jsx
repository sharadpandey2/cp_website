import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Workshop from './components/Workshop';
import About from './components/About';
import Solutions from './components/Solutions';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard'; 

import SmoothScroll from './components/ui/SmoothScroll';
import Cursor from './components/ui/Cursor';

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  // If Admin Mode is active, show the Dashboard
  if (isAdminMode) {
    // PASS THE EXIT FUNCTION HERE
    return <AdminDashboard onExit={() => setIsAdminMode(false)} />;
  }

  return (
    <SmoothScroll>
      <Cursor />
      <div className="bg-noise pointer-events-none fixed inset-0 z-0 opacity-5"></div>

      <Navbar onAdminClick={() => setIsAdminMode(true)} /> 
      
      <main className="relative z-10 flex flex-col w-full min-h-screen">
        <section id="hero" className="w-full"><Hero /></section>
        <section id="cta" className="w-full"><CTA /></section>
        <section id="workshop" className="w-full"><Workshop /></section>
        <section id="solutions" className="w-full"><Solutions /></section>
        <section id="about" className="w-full"><About /></section>
        
      </main>
      
      <Footer />

    </SmoothScroll>
  );
}

export default App;