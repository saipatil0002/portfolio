
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', view: 'about' },
    { name: 'Skills', view: 'skills' },
    { name: 'Projects', view: 'projects' },
    { name: 'Certifications', view: 'certifications' },
    { name: 'Contact', view: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 bg-slate-950/80 backdrop-blur-xl border-b border-white/5' : 'py-8'}`}>
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
            <Terminal size={22} className="text-slate-950" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white">SAI<span className="text-emerald-400 uppercase">PATIL</span></span>
        </motion.div>

        <div className="hidden lg:flex items-center gap-1 p-1.5 glass rounded-2xl border border-white/10 shadow-2xl">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => onNavigate(link.view)}
              className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-xl relative ${
                currentView === link.view ? 'text-white' : 'text-slate-400 hover:text-emerald-400'
              }`}
            >
              {currentView === link.view && (
                <motion.div layoutId="nav-bg" className="absolute inset-0 bg-emerald-500/10 rounded-xl -z-10" />
              )}
              {link.name}
            </button>
          ))}
        </div>

        <button 
          onClick={() => onNavigate('contact')}
          className="hidden md:flex items-center gap-2 px-8 py-3 bg-white text-slate-950 font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-emerald-400 transition-all active:scale-95 shadow-xl shadow-white/5"
        >
          <span>Connect</span>
          <ArrowRight size={14} />
        </button>

        <button 
          className="lg:hidden glass text-emerald-400 p-3 rounded-xl border border-emerald-500/20"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-3xl border-b border-white/5 lg:hidden flex flex-col items-center gap-2 p-8 overflow-hidden"
          >
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => { onNavigate(link.view); setMobileOpen(false); }}
                className={`w-full py-4 text-sm font-black uppercase tracking-[0.3em] rounded-xl transition-all ${
                  currentView === link.view ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => { onNavigate('contact'); setMobileOpen(false); }}
              className="w-full mt-4 py-5 bg-emerald-500 text-slate-950 font-black uppercase tracking-widest text-xs rounded-xl"
            >
              Get in Touch
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
