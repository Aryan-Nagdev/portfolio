import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formState, setFormState] = useState('idle'); // 'idle', 'sending', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('sending');

    const formData = new FormData(e.target);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/aryannagdev8@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(formData))
      });

      if (response.ok) {
        setFormState('success');
      } else {
        setFormState('error');
      }
    } catch (error) {
      setFormState('error');
    }
  };

  return (
    <section id="contact" className="min-h-screen py-32 px-6 flex flex-col items-center justify-center relative z-20 bg-black overflow-hidden">
      {/* Background Glows */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[200px] pointer-events-none"></div>
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[200px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl w-full text-center mb-16 relative z-10"
      >
        <h2 className="font-heading text-6xl md:text-8xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/50 drop-shadow-2xl tracking-tight">Let's Connect</h2>
        <p className="text-white/60 text-xl font-body font-light">
          I'm currently based in Mumbai and open for new opportunities. Feel free to reach out via email at <span className="text-primary/90 font-medium drop-shadow-[0_0_8px_rgba(217,255,0,0.3)]">aryannagdev8@gmail.com</span> or fill out the form below.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="w-full max-w-xl bg-white/[0.02] border border-white/5 rounded-[32px] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-3xl relative z-10 group overflow-hidden min-h-[500px] flex flex-col justify-center"
      >
        {/* Subtle border glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none mix-blend-overlay"></div>

        <AnimatePresence mode="wait">
          {formState === 'success' ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-6 py-12"
            >
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d9ff00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3 className="text-3xl font-heading text-white">Message Received!</h3>
              <p className="text-white/60 font-body">Thanks for reaching out. I'll get back to you as soon as possible.</p>
              <button 
                onClick={() => setFormState('idle')}
                className="text-primary hover:text-white transition-colors duration-300 font-ui uppercase tracking-widest text-xs"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6 relative z-10"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_subject" value="New Portfolio Message!" />
              <input type="text" name="_honey" className="hidden" />

              <div className="flex flex-col gap-2 relative group/input">
                <label htmlFor="name" className="text-xs font-ui text-white/50 uppercase tracking-[0.2em] pl-2 group-focus-within/input:text-primary transition-colors duration-300">Name</label>
                <input 
                  type="text" 
                  name="name"
                  id="name" 
                  required
                  placeholder="Your Name"
                  className="bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white font-body focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all duration-300 shadow-inner placeholder:text-white/20 focus:shadow-[0_0_20px_rgba(217,255,0,0.1)]"
                />
              </div>

              <div className="flex flex-col gap-2 relative group/input">
                <label htmlFor="email" className="text-xs font-ui text-white/50 uppercase tracking-[0.2em] pl-2 group-focus-within/input:text-primary transition-colors duration-300">Email</label>
                <input 
                  type="email" 
                  name="email"
                  id="email" 
                  required
                  placeholder="you@example.com"
                  className="bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white font-body focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all duration-300 shadow-inner placeholder:text-white/20 focus:shadow-[0_0_20px_rgba(217,255,0,0.1)]"
                />
              </div>

              <div className="flex flex-col gap-2 relative group/input">
                <label htmlFor="message" className="text-xs font-ui text-white/50 uppercase tracking-[0.2em] pl-2 group-focus-within/input:text-primary transition-colors duration-300">Message</label>
                <textarea 
                  name="message"
                  id="message" 
                  rows="5"
                  required
                  placeholder="Your Message..."
                  className="bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white font-body focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all duration-300 resize-none shadow-inner placeholder:text-white/20 focus:shadow-[0_0_20px_rgba(217,255,0,0.1)]"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={formState === 'sending'}
                className="group/btn relative overflow-hidden w-full bg-primary text-black font-button font-bold text-lg px-8 py-5 rounded-2xl transition-all duration-500 hover:scale-[1.02] active:scale-95 mt-8 shadow-[0_0_20px_rgba(217,255,0,0.3)] hover:shadow-[0_0_50px_rgba(217,255,0,0.6)] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 tracking-wide">
                  {formState === 'sending' ? 'Sending...' : 'Send Message'}
                </span>
                {formState !== 'sending' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                )}
                <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shine_1s_ease-in-out] bg-gradient-to-r from-transparent via-white/50 to-transparent z-0"></div>
              </button>
              
              {formState === 'error' && (
                <p className="text-red-400 text-sm text-center mt-4">Something went wrong. Please try again later.</p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Contact;

