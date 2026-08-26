import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 font-ui text-white pointer-events-auto ${scrolled ? 'py-4' : 'py-6'}`}>
      {/* Glassmorphic background that appears on scroll */}
      <div className={`absolute inset-0 bg-black/40 backdrop-blur-xl border-b border-white/5 transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}></div>

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 relative z-10">
        {/* Logo */}
        <div className="text-2xl font-heading tracking-widest uppercase drop-shadow-md cursor-pointer hover:text-primary transition-colors">
          Aryan.
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 items-center text-white/80 text-sm font-medium tracking-wider">
          {['Home', 'Projects', 'About', 'Skills', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-primary transition-colors duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <a href="#contact" className="group relative overflow-hidden bg-primary text-black font-button font-bold px-8 py-3 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(217,255,0,0.3)] hover:shadow-[0_0_30px_rgba(217,255,0,0.6)] inline-block">
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0"></div>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden flex flex-col gap-2 z-50 relative p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`block w-8 h-[2px] bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[10px]' : ''}`}></span>
          <span className={`block w-8 h-[2px] bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-8 h-[2px] bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[10px]' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Overlay */}
      <motion.div 
        initial={{ opacity: 0, y: "-100%" }}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : "-100%" }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-10 md:hidden z-40"
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        {['Home', 'Projects', 'About', 'Skills', 'Contact'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`} 
            onClick={() => setIsOpen(false)} 
            className="text-4xl font-heading hover:text-primary transition-colors duration-300 drop-shadow-md"
          >
            {item}
          </a>
        ))}
        <a 
          href="#contact" 
          onClick={() => setIsOpen(false)} 
          className="mt-8 bg-primary text-black font-button font-bold text-lg px-10 py-4 rounded-full shadow-[0_0_20px_rgba(217,255,0,0.4)]"
        >
          Get Started
        </a>
      </motion.div>
    </nav>
  );
};

export default Navbar;
