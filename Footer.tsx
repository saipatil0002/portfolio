
import React from 'react';
import { Terminal, Mail, Github, Linkedin, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="pt-24 pb-12 border-t border-white/5 relative bg-slate-950 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2 space-y-8">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                 <Terminal size={22} className="text-slate-950" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">SAI<span className="text-emerald-400">PATIL</span></span>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-md">
              Engineering the resilient infrastructure and intelligent backend logic that powers next-generation digital experiences.
            </p>
            <div className="flex gap-4">
              {[Github, Linkedin, Instagram].map((Icon, idx) => (
                <button key={idx} className="w-12 h-12 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Navigation Protocol</h4>
            <div className="flex flex-col gap-4">
              {['About', 'Skills', 'Projects', 'Certifications'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => onNavigate(item.toLowerCase())}
                  className="text-slate-400 hover:text-emerald-400 transition-colors text-left text-xs font-black uppercase tracking-widest"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Direct sync</h4>
            <div className="space-y-4">
               <a 
                href="mailto:saipatil878886@gmail.com" 
                className="flex items-center gap-4 p-4 glass rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all group"
              >
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                  <Mail size={18} />
                </div>
                <span className="text-[10px] font-black text-white uppercase tracking-widest overflow-hidden text-ellipsis">saipatil878886@gmail.com</span>
              </a>
              <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest px-4">Based in Maharashtra, India</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-white/5">
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.5em]">&copy; 2024 SAI PATIL ENGINEER LABS</p>
          <div className="flex gap-10">
            <span className="text-slate-700 text-[9px] font-black uppercase tracking-widest">Security: Verified</span>
            <span className="text-slate-700 text-[9px] font-black uppercase tracking-widest">Network: 10Gbps</span>
            <span className="text-slate-700 text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Core Active
            </span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
