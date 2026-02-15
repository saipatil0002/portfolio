
import React from 'react';
import { motion } from 'framer-motion';
import { User, Server, Globe, Terminal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-40 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 w-full aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden glass p-3 group border border-white/10 shadow-2xl bg-slate-900/50">
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop" 
                alt="Digital Architecture" 
                className="w-full h-full object-cover rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              
              <div className="absolute bottom-10 left-10 right-10 p-6 glass border-white/10 rounded-2xl shadow-xl">
                <div className="text-emerald-400 font-black text-xs uppercase tracking-widest mb-1">Current Status</div>
                <div className="text-white font-black text-xl uppercase tracking-tighter">System Architect in Training</div>
              </div>
            </div>
            {/* Background Decor */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-emerald-600/10 blur-[100px] rounded-full"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="flex items-center gap-3 text-emerald-400 font-black uppercase tracking-[0.4em] text-[10px] mb-6">
              <Terminal size={14} />
              <span>Identity Profile</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white mb-10 leading-[1.1] tracking-tighter uppercase">
              Information <span className="text-emerald-400">Engineer</span> <br className="hidden md:block" /> & Digital Strategist
            </h2>
            
            <div className="space-y-8 text-slate-400 text-lg md:text-xl leading-relaxed">
              <p>
                As an <span className="text-white font-bold uppercase tracking-wide">Information Technology student</span>, my mission is to build software that is as resilient as it is functional. I focus on the "Invisible Architecture"—the backend logic that ensures systems never fail under load.
              </p>
              <p>
                Mastery in <span className="text-emerald-400 font-black">C++, Python, and Java</span> allows me to craft performance-critical applications. By integrating <span className="text-cyan-400 font-black">MySQL</span> at the core, I ensure that data is not just stored, but intelligently leveraged.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
              <div className="p-8 glass rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all group">
                <Server className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h4 className="text-white font-black text-xl mb-2 uppercase tracking-tight">Core Backend</h4>
                <p className="text-slate-500 text-sm font-medium">Developing high-load system architectures with industry-standard languages.</p>
              </div>
              <div className="p-8 glass rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-all group">
                <Globe className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h4 className="text-white font-black text-xl mb-2 uppercase tracking-tight">Fully Workable</h4>
                <p className="text-slate-500 text-sm font-medium">Delivering complete, end-to-end web modules ready for production deployment.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
