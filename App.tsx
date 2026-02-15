
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import BackgroundEffect from './components/BackgroundEffect';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (view: string) => {
    if (view === currentView) return;
    setLoading(true);
    setTimeout(() => {
      setCurrentView(view);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 600);
  };

  return (
    <div className="relative min-h-screen selection:bg-emerald-500/30 selection:text-emerald-200 bg-slate-950 text-slate-200 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="relative flex flex-col items-center">
              <div className="w-20 h-20 border-2 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin"></div>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 text-[10px] font-black tracking-[0.5em] text-emerald-400 uppercase"
              >
                Initializing Nexus
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen">
        <BackgroundEffect />
        <CustomCursor />
        <Navbar onNavigate={handleNavigate} currentView={currentView} />
        
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            {currentView === 'home' && (
              <motion.div 
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <Hero onNavigate={handleNavigate} />
                <div className="space-y-0">
                  <About />
                  <Skills />
                  <Certifications />
                  <Projects />
                  <Achievements />
                  <Contact />
                </div>
              </motion.div>
            )}

            {currentView === 'about' && (
              <motion.div key="about-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-20">
                <About />
                <Achievements />
              </motion.div>
            )}

            {currentView === 'skills' && (
              <motion.div key="skills-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-20">
                <Skills />
              </motion.div>
            )}

            {currentView === 'projects' && (
              <motion.div key="projects-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-20">
                <Projects />
              </motion.div>
            )}

            {currentView === 'certifications' && (
              <motion.div key="certs-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-20">
                <Certifications />
              </motion.div>
            )}

            {currentView === 'contact' && (
              <motion.div key="contact-view" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-20">
                <Contact />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
};

export default App;
