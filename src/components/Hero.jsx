import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';
import FrameAnimation from './FrameAnimation';

const Github = ({size=24}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg>;
const Linkedin = ({size=24}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-black">
      {/* 1. ONE Animation Layer: Massive Cinematic Moon */}
      <FrameAnimation />

      {/* Subtle Space Fog Layer - Optimized opacity for moon visibility */}
      <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)] z-10 pointer-events-none"></div>

      {/* Content: Premium Futuristic UI Layered on Top */}
      <motion.div 
        className="relative z-20 px-6 pt-20 flex flex-col items-center w-full max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Floating Space Dust Accents for UI Depth (Optimized with translateZ) */}
        <motion.div 
          animate={{ y: [0, -10, 0], opacity: [0.2, 0.5, 0.2] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[15%] top-[10%] w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(217,255,0,0.5)] hidden md:block pointer-events-none"
        />
        <motion.div 
          animate={{ y: [0, 15, 0], opacity: [0.1, 0.4, 0.1] }} 
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute right-[20%] top-[40%] w-2 h-2 rounded-full bg-white/30 shadow-[0_0_15px_rgba(255,255,255,0.3)] hidden md:block pointer-events-none"
        />

        {/* Tagline Badge */}
        <motion.div variants={itemVariants} className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-full px-6 py-2 mb-8 inline-flex items-center gap-3 shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span className="text-[10px] sm:text-xs font-ui tracking-[0.25em] uppercase text-white/80 font-medium">Full-Stack Web Developer</span>
        </motion.div>

        {/* Cinematic Headline */}
        <motion.h1 variants={itemVariants} className="font-heading text-5xl sm:text-7xl md:text-[100px] lg:text-[120px] leading-[0.95] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/40 mb-12 max-w-5xl drop-shadow-2xl tracking-tighter">
          Aryan Vijay Nagdev
        </motion.h1>

        {/* Social Links */}
        <motion.div variants={itemVariants} className="flex gap-4 mb-14">
          {[
            { icon: <Github size={20} />, href: "https://github.com/Aryan-Nagdev" },
            { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/aryan-nagdev-99344437a/" }
          ].map((social, i) => (
            <a 
              key={i}
              href={social.href} 
              target="_blank" 
              rel="noreferrer" 
              className="relative group bg-white/[0.04] backdrop-blur-sm border border-white/10 p-3.5 rounded-2xl text-white/70 hover:text-black hover:bg-primary hover:border-primary transition-all duration-200 hover:-translate-y-1"
            >
              <span className="relative z-10">{social.icon}</span>
            </a>
          ))}
        </motion.div>

        {/* Action Buttons Area */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap justify-center gap-5 font-button w-full sm:w-auto px-4">
          <a 
            href="#projects" 
            className="group relative overflow-hidden bg-primary text-black font-bold text-base px-10 py-4 rounded-full transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(217,255,0,0.3)] text-center w-full sm:w-auto flex items-center justify-center gap-3"
          >
            <span className="relative z-10 tracking-wide">Explore Projects</span>
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1s_ease-in-out] bg-gradient-to-r from-transparent via-white/50 to-transparent z-0"></div>
          </a>

          <a 
            href="/ARYAN_RESUME.pdf" 
            download="Aryan_Nagdev_Resume.pdf"
            className="group relative overflow-hidden bg-white/[0.04] backdrop-blur-md border border-white/10 text-white font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:bg-white hover:text-black hover:scale-[1.02] active:scale-95 text-center w-full sm:w-auto flex items-center justify-center gap-2 tracking-wide"
          >
            <Download size={16} />
            <span className="relative z-10">Download Resume</span>
          </a>

          <a 
            href="#contact" 
            className="group bg-white/[0.04] backdrop-blur-md border border-white/10 text-white font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:bg-white hover:text-black hover:scale-[1.02] active:scale-95 text-center w-full sm:w-auto flex items-center justify-center tracking-wide"
          >
            Let's Talk
          </a>
        </motion.div>
      </motion.div>
      
      {/* Decorative Gradient Overlay at bottom for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black via-black/80 to-transparent z-20 pointer-events-none"></div>
    </section>
  );
};

export default Hero;
