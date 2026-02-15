
import React, { useState } from 'react';
// Added AnimatePresence to imports
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram, Send, MapPin, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const emailAddress = "saipatil878886@gmail.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
      setFormState('sent');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  const socialLinks = [
    { icon: <Github size={20} />, label: 'Github', href: 'https://github.com' },
    { icon: <Linkedin size={20} />, label: 'Linkedin', href: 'https://linkedin.com' },
    { icon: <Instagram size={20} />, label: 'Instagram', href: 'https://instagram.com' }
  ];

  return (
    <section id="contact" className="py-32 bg-slate-950/30 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-2/5"
            >
              <h2 className="text-5xl font-black text-white mb-6 tracking-tighter">Initialize <span className="text-emerald-400">Sync</span></h2>
              <p className="text-slate-400 text-lg mb-12 leading-relaxed">
                Ready to build something robust? Reach out for collaborations on backend architecture, full-stack projects, or deep-tech discussions.
              </p>

              <div className="space-y-10">
                <a 
                  href={`mailto:${emailAddress}`}
                  className="flex items-center gap-5 group cursor-pointer"
                >
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300 shadow-lg shadow-emerald-500/5 group-hover:shadow-emerald-500/20">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-[0.2em] font-black mb-1">Email Protocol</p>
                    <p className="text-white font-bold text-lg group-hover:text-emerald-400 transition-colors">{emailAddress}</p>
                  </div>
                </a>

                <div className="flex items-center gap-5 group">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shadow-lg shadow-indigo-500/5">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-[0.2em] font-black mb-1">Base Location</p>
                    <p className="text-white font-bold text-lg">Maharashtra, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-20">
                <p className="text-slate-500 font-black uppercase tracking-[0.2em] text-xs mb-8">Data Channels</p>
                <div className="flex gap-4">
                  {socialLinks.map((social, idx) => (
                    <a 
                      key={idx} 
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 transition-all duration-300 group hover:-translate-y-1"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-3/5"
            >
              <div className="glass p-8 md:p-12 rounded-[3rem] border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none"></div>
                
                <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-slate-300 text-sm font-bold ml-1 tracking-wide">Identifier Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full bg-slate-900/40 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all focus:bg-slate-900/60"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-slate-300 text-sm font-bold ml-1 tracking-wide">Email Origin</label>
                      <input 
                        required
                        type="email" 
                        placeholder="email@example.com" 
                        className="w-full bg-slate-900/40 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all focus:bg-slate-900/60"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-slate-300 text-sm font-bold ml-1 tracking-wide">Transmission Payload</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Input your message payload..." 
                      className="w-full bg-slate-900/40 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all resize-none focus:bg-slate-900/60"
                    ></textarea>
                  </div>
                  <button 
                    disabled={formState !== 'idle'}
                    className={`w-full py-6 text-white font-black text-xl rounded-2xl flex items-center justify-center gap-4 shadow-2xl transition-all duration-300 active:scale-95 group overflow-hidden relative ${
                      formState === 'sent' ? 'bg-emerald-500 shadow-emerald-500/20' : 'bg-gradient-to-r from-emerald-500 to-indigo-600 shadow-emerald-500/10 hover:shadow-emerald-500/30'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {formState === 'idle' && (
                        <motion.div 
                          key="idle"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center gap-3"
                        >
                          <span>Execute Transmission</span>
                          <Send size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </motion.div>
                      )}
                      {formState === 'sending' && (
                        <motion.div 
                          key="sending"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Sending Data...</span>
                        </motion.div>
                      )}
                      {formState === 'sent' && (
                        <motion.div 
                          key="sent"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle2 size={24} />
                          <span>Transmission Success</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
