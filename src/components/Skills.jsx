import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { category: 'Programming Languages', items: ['Python', 'JavaScript', 'C', 'C++'] },
    { category: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript'] },
    { category: 'Backend Development', items: ['Flask', 'FastAPI', 'REST APIs'] },
    { category: 'Database & Data Management', items: ['MySQL', 'MongoDB', 'Supabase'] },
    { category: 'AI & Machine Learning', items: ['RAG', 'LLM Integration', 'Sentence Transformers', 'FAISS', 'Scikit-learn', 'PyTorch'] }
  ];

  return (
    <section id="skills" className="py-32 px-6 relative z-20 bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24"
        >
          <h2 className="font-heading text-6xl md:text-8xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/50 drop-shadow-2xl tracking-tight">Technical Arsenal</h2>
          <p className="text-white/50 text-xl max-w-2xl mx-auto font-body font-light">
            A comprehensive overview of the technologies, languages, and tools I use to build scalable digital solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillSet, idx) => (
            <motion.div 
              key={skillSet.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white/[0.02] backdrop-blur-2xl border border-white/5 rounded-[32px] p-10 hover:bg-white/[0.04] hover:border-primary/20 transition-all duration-700 hover:-translate-y-2 shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_20px_40px_rgba(217,255,0,0.1)] relative overflow-hidden flex flex-col"
            >
              {/* Subtle top border glow on hover */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-700 blur-[1px]"></div>
              
              <h3 className="font-ui text-2xl text-primary font-bold mb-8 tracking-[0.1em] drop-shadow-lg group-hover:drop-shadow-[0_0_10px_rgba(217,255,0,0.5)] transition-all duration-500">
                {skillSet.category}
              </h3>
              <div className="flex flex-wrap gap-3 mt-auto">
                {skillSet.items.map((item) => (
                  <span 
                    key={item} 
                    className="text-sm bg-white/[0.03] backdrop-blur-md border border-white/10 text-white/80 px-5 py-2.5 rounded-xl font-body transition-all duration-300 hover:bg-primary/10 hover:text-white hover:border-primary/50 hover:scale-105 cursor-default shadow-sm hover:shadow-[0_0_15px_rgba(217,255,0,0.2)] font-light"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Divider */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
};

export default Skills;
