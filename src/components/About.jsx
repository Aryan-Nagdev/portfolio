import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 flex items-center relative z-20 bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full aspect-[4/5] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] flex items-center justify-center overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)] group p-2"
        >
          <div className="w-full h-full rounded-[24px] overflow-hidden relative">
            <img 
              src="/Aryan_pic.jpeg" 
              alt="Aryan Vijay Nagdev" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500"></div>
          </div>
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-6xl md:text-8xl mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/50 drop-shadow-lg">About Me</h2>
          
          <div className="space-y-6 text-white/70 text-lg font-body leading-relaxed">
            <p>
              I am a B.Tech Artificial Intelligence & Data Science student building <span className="text-primary/90 font-medium">AI-driven software systems</span> that combine intelligent reasoning with real-world data.
            </p>
            <div className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[24px] shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/50 group-hover:bg-primary transition-colors duration-300"></div>
              <p>
                Experienced in developing end-to-end applications across <span className="text-primary/90 font-medium">Python, FastAPI, React, and TypeScript</span>, including RAG-based pipelines, API-driven data processing, geospatial systems, and AI recommendations.
              </p>
            </div>
            <p>
              Developed <span className="text-white font-medium">TravelGlobe</span>, a full-stack travel intelligence platform integrating LLMs, retrieval, live weather, maps, and geospatial data to transform user queries into personalized travel insights.
            </p>
          </div>
          
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <a 
              href="/ARYAN_RESUME.pdf" 
              target="_blank" 
              rel="noreferrer" 
              className="group relative px-8 py-4 bg-primary/10 backdrop-blur-md border border-primary/30 text-primary font-ui uppercase tracking-[0.2em] text-sm rounded-full overflow-hidden hover:border-primary transition-all duration-500 shadow-[0_0_20px_rgba(217,255,0,0.1)] hover:shadow-[0_0_30px_rgba(217,255,0,0.3)] hover:-translate-y-1"
            >
              <span className="relative z-10 transition-colors duration-300 font-bold">View Resume</span>
              <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
            </a>
            
            <a 
              href="/ARYAN_RESUME.pdf" 
              download="Aryan_Nagdev_Resume.pdf"
              className="group relative px-8 py-4 bg-white/[0.03] backdrop-blur-md border border-white/20 text-white font-ui uppercase tracking-[0.2em] text-sm rounded-full overflow-hidden hover:bg-white hover:text-black transition-all duration-500 shadow-lg hover:shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:-translate-y-1"
            >
              <span className="relative z-10 transition-colors duration-300 font-bold flex items-center gap-2">
                Download PDF
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:animate-bounce"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              </span>
            </a>
          </div>
        </motion.div>

      </div>
      
      {/* Decorative Divider */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    </section>
  );
};

export default About;
