
import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldOff } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <div className="text-emerald-400 font-black uppercase tracking-[0.4em] text-[10px] mb-4">Credentials</div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Professional <span className="text-emerald-400">Sync</span></h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-[3rem] p-20 flex flex-col items-center text-center border border-white/5 relative overflow-hidden"
        >
          <div className="w-20 h-20 glass rounded-2xl flex items-center justify-center mb-8 border border-white/10 text-slate-600">
            <Award size={40} className="opacity-20" />
          </div>
          <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Vault Empty</h3>
          <p className="text-slate-500 uppercase tracking-widest text-sm font-bold max-w-md mx-auto leading-relaxed">
            Certifications and official credentials are currently pending synchronization. 
            Verification modules will appear here once earned.
          </p>
          <div className="mt-10 flex items-center gap-4 px-6 py-4 glass rounded-2xl text-slate-500 border border-white/5">
            <ShieldOff size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">No Active Certificates Detected</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
