import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Github = ({size=24}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg>;

const Projects = () => {
  const [loadIframes, setLoadIframes] = React.useState(false);
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setLoadIframes(true);
      }
    };

    // Check if user already scrolled or when scroll event fires
    if (window.scrollY > 300) {
      setLoadIframes(true);
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    { 
      id: 1, 
      title: 'TravelGlobe — Travel Intelligence Platform', 
      desc: 'Built a web application combining AI responses with live weather, location, routing, and geospatial data. Integrated RAG with ChromaDB, Copernicus Data Space APIs, OpenWeather, and SAR satellite data for flood and landslide monitoring.', 
      tech: ['React.js', 'FastAPI', 'Python', 'RAG', 'ChromaDB', 'Supabase'],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
      github: 'https://github.com/Aryan-Nagdev',
      live: 'https://github.com/Aryan-Nagdev'
    },
    { 
      id: 2, 
      title: 'Shop Assistant — AI Shopping Assistant', 
      desc: 'Built an AI shopping assistant with semantic product search and conversational responses using Sentence Transformers and FAISS for product retrieval and Groq API for LLM responses with React, Vite, and Tailwind CSS.', 
      tech: ['React.js', 'Flask', 'Python', 'FAISS', 'Sentence Transformers', 'Groq API'],
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1200',
      github: 'https://github.com/Aryan-Nagdev',
      live: 'https://shop-assistant-ruby.vercel.app/'
    },
    { 
      id: 3, 
      title: 'Dynamic Pricing System for Instant Delivery', 
      desc: 'Built a web application for calculating product delivery prices using machine learning. Developed Flask APIs and integrated trained Scikit-learn models for price and margin prediction with React and Axios.', 
      tech: ['Python', 'Flask', 'Scikit-learn', 'React.js', 'Pandas', 'NumPy'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
      github: 'https://github.com/Aryan-Nagdev',
      live: '#'
    },
    { 
      id: 4, 
      title: 'E-Commerce Web Application', 
      desc: 'Developed a full-stack MERN e-commerce platform with user authentication, product listing, shopping cart, checkout, and order confirmation. Integrated REST APIs for authentication, inventory, and cart management.', 
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
      image: '/ecommerce_preview.png',
      github: 'https://github.com/Aryan-Nagdev',
      live: 'https://ecommerce-frontend-five-zeta.vercel.app/'
    },
    { 
      id: 5, 
      title: 'Ryze AI Frontend', 
      desc: 'A modern AI-focused frontend built using React, TypeScript, Vite, and Tailwind CSS, featuring clean UI design, smooth animations, and reusable component architecture.', 
      tech: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS'],
      image: '/ryze_ai_preview.png',
      github: 'https://github.com/Aryan-Nagdev/Ryze-Ai-Frontend',
      live: 'https://ryze-ai-frontend-kappa.vercel.app/'
    },
    { 
      id: 6, 
      title: 'Politian Home', 
      desc: 'A Vite + React + Tailwind CSS web app showcasing a political campaign UI with hero sections, mission blocks, and team stats, fully responsive and deploy-ready.', 
      tech: ['React.js', 'Vite', 'Tailwind CSS', 'JavaScript'],
      image: '/politian_preview.png',
      github: 'https://github.com/Aryan-Nagdev/politian-home',
      live: 'https://politian-home.vercel.app/'
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="min-h-screen py-32 px-6 relative z-20 bg-black">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-heading text-6xl md:text-8xl mb-20 text-center text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 drop-shadow-xl"
        >
          Selected Works
        </motion.h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[32px] overflow-hidden hover:bg-white/[0.04] hover:border-primary/30 transition-all duration-700 shadow-xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(217,255,0,0.1)] flex flex-col"
            >
              {/* Animated Border Glow (Optimized) */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

              {/* Media Container: Live Vercel iframe embed if deployed & in view, otherwise high quality image */}
              <div className="w-full aspect-[16/9] overflow-hidden relative border-b border-white/5 bg-black">
                {project.live && project.live.includes('.vercel.app') ? (
                  loadIframes ? (
                    <iframe 
                      src={project.live} 
                      title={project.title}
                      tabIndex={-1}
                      inert=""
                      sandbox="allow-scripts allow-same-origin"
                      className="w-[150%] h-[150%] scale-[0.667] -translate-y-6 origin-top-left border-0 pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-black/60 flex items-center justify-center text-white/30 text-xs font-ui tracking-widest uppercase">
                      Preview Standby
                    </div>
                  )
                ) : (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-[1.03] filter grayscale-[20%] group-hover:grayscale-0"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"></div>
              </div>
              
              {/* Content */}
              <div className="p-8 relative z-10 flex-1 flex flex-col justify-between bg-gradient-to-t from-black/80 to-transparent">
                <div>
                  <div className="mb-3">
                    <h3 className="font-heading text-3xl font-bold text-white drop-shadow-lg mb-2 group-hover:text-primary transition-colors duration-500">{project.title}</h3>
                  </div>
                  
                  <p className="text-white/60 mb-6 font-body leading-relaxed text-base font-light">{project.desc}</p>
                  
                  <div className="flex gap-2 flex-wrap mb-8">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] bg-white/[0.05] backdrop-blur-md border border-white/10 text-white/80 px-3 py-1.5 rounded-full font-ui tracking-widest shadow-sm group-hover:border-primary/30 group-hover:text-white transition-colors duration-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-4 mt-auto">
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer"
                    className="group/btn relative overflow-hidden flex items-center gap-2 bg-primary text-black font-button font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-500 hover:scale-[1.05] active:scale-95 shadow-md hover:shadow-[0_0_30px_rgba(217,255,0,0.5)]"
                  >
                    <span className="relative z-10 tracking-wide">Live Demo</span>
                    <ExternalLink size={16} className="relative z-10" />
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shine_1s_ease-in-out] bg-gradient-to-r from-transparent via-white/50 to-transparent z-0"></div>
                  </a>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="group/btn relative overflow-hidden flex items-center gap-2 bg-white/[0.03] backdrop-blur-xl border border-white/20 text-white font-button font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-500 hover:bg-white hover:text-black hover:scale-[1.05] active:scale-95 shadow-lg"
                  >
                    <span className="relative z-10 tracking-wide">Source Code</span>
                    <Github size={16} className="relative z-10 group-hover/btn:text-black transition-colors duration-500" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Divider */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    </section>
  );
};

export default Projects;
