
import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Rocket, Flame } from 'lucide-react';

const Achievements: React.FC = () => {
  const items = [
    {
      icon: <BookOpen className="text-cyan-400" />,
      title: "Computer Engineering Excellence",
      description: "Consistently applying theoretical foundations to solve practical engineering roadblocks."
    },
    {
      icon: <Award className="text-purple-400" />,
      title: "Self-Driven Learning Path",
      description: "Mastered full-stack architecture and advanced AI agents through intensive self-study."
    },
    {
      icon: <Rocket className="text-pink-400" />,
      title: "Project-First Philosophy",
      description: "Focused on building functional systems over passive consumption of tutorials."
    },
    {
      icon: <Flame className="text-orange-400" />,
      title: "Active Tech Contributor",
      description: "Passionate about tech communities and staying at the vanguard of innovation."
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="glass rounded-[3rem] p-12 md:p-20 relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[100px] -translate-y-1/2 translate-x-1/2 rounded-full"></div>
          
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Milestones & <span className="text-cyan-400">Values</span></h2>
            <p className="text-slate-500">The core principles that drive my development journey.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {items.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
