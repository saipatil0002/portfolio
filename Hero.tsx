
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Cloud, ArrowRight, Terminal } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Backend Architect", "IT Engineer", "Cloud Enthusiast", "System Developer"];
  
  useEffect(() => {
    let currentText = '';
    let isDeleting = false;
    let charIndex = 0;
    let timer: any;

    const type = () => {
      const fullText = roles[roleIndex];
      if (isDeleting) {
        currentText = fullText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentText = fullText.substring(0, charIndex + 1);
        charIndex++;
      }
      setDisplayText(currentText);
      let speed = isDeleting ? 40 : 80;
      if (!isDeleting && charIndex === fullText.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        setRoleIndex((prev) => (prev + 1) % roles.length);
        speed = 500;
      }
      timer = setTimeout(type, speed);
    };
    timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, [roleIndex]);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden border-b border-white/5">
      <div className="container mx-auto px-6 text-center z-10">
        
        {/* Stylized Brand Identity Icon (Replaces Photo) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative w-28 h-28 md:w-32 md:h-32 mx-auto mb-10 group"
        >
          <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-2xl group-hover:bg-emerald-500/40 transition-all duration-500"></div>
          <div className="relative w-full h-full rounded-full border-2 border-emerald-500/30 p-1.5 glass shadow-2xl flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-500">
               <Terminal size={48} className="text-emerald-400 group-hover:text-slate-950 transition-colors duration-500" />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 border-slate-950 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-emerald-500/20 shadow-lg shadow-emerald-500/5"
        >
          <Cloud size={12} className="animate-pulse" />
          <span>Information Technology Engineering</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-9xl font-black text-white mb-6 tracking-tighter leading-none"
        >
          SAI <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">PATIL</span>
        </motion.h1>

        <div className="text-xl md:text-4xl font-black text-slate-500 mb-10 h-12 tracking-wider uppercase">
          {displayText}<span className="animate-pulse inline-block w-1 h-10 bg-emerald-400 ml-1 translate-y-2"></span>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-3xl mx-auto text-lg md:text-xl text-slate-400 mb-14 leading-relaxed font-medium"
        >
          Specializing in <span className="text-white">Backend Systems Architecture</span> and robust <span className="text-white">Cloud Infrastructure</span>. 
          Bridging complex logic with elegant functional experiences.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="w-full sm:w-auto px-12 py-5 bg-emerald-500 text-slate-950 font-black uppercase tracking-widest text-xs rounded-2xl shadow-2xl shadow-emerald-500/20 hover:bg-emerald-400 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group">
            <span>Download Core CV</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto px-12 py-5 glass text-white font-black uppercase tracking-widest text-xs rounded-2xl border border-white/10 hover:bg-white/5 active:scale-95 transition-all"
          >
            Direct Contact
          </button>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase font-black tracking-widest">Protocol Scroll</span>
        <ChevronDown size={20} />
      </motion.div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.05)_0%,transparent_70%)] pointer-events-none -z-10"></div>
    </section>
  );
};

export default Hero;
