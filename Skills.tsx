
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Terminal, Cpu, Layers, Cloud } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  color: string;
  icon: React.ReactNode;
}

const Skills: React.FC = () => {
  const programming: Skill[] = [
    { name: 'Python', level: 92, color: 'from-emerald-500 to-teal-400', icon: <Terminal size={14} /> },
    { name: 'C++', level: 85, color: 'from-blue-500 to-indigo-400', icon: <Cpu size={14} /> },
    { name: 'Java', level: 88, color: 'from-orange-500 to-amber-400', icon: <Layers size={14} /> },
    { name: 'JavaScript', level: 80, color: 'from-yellow-400 to-amber-500', icon: <Code2 size={14} /> },
  ];

  const technologies: Skill[] = [
    { name: 'MySQL / Database', level: 90, color: 'from-cyan-500 to-blue-400', icon: <Database size={14} /> },
    { name: 'Cloud Computing (AWS/Azure)', level: 85, color: 'from-sky-400 to-indigo-500', icon: <Cloud size={14} /> },
    { name: 'Backend Architecture', level: 85, color: 'from-indigo-500 to-purple-400', icon: <Server size={14} /> },
    { name: 'Full Workable Apps', level: 88, color: 'from-emerald-400 to-green-500', icon: <Code2 size={14} /> },
  ];

  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <div className="text-emerald-400 font-black uppercase tracking-[0.4em] text-[10px] mb-4">Skill Matrix</div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Technical <span className="text-emerald-400">Inventory</span></h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-10">
            <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-widest flex items-center gap-3">
              <span className="w-8 h-[2px] bg-emerald-500"></span>
              Languages
            </h3>
            {programming.map((skill) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-300 font-bold group-hover:text-white transition-colors flex items-center gap-2">
                    {skill.icon} {skill.name}
                  </span>
                  <span className={`bg-gradient-to-r ${skill.color} bg-clip-text text-transparent font-black text-sm`}>{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-10">
            <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-widest flex items-center gap-3">
              <span className="w-8 h-[2px] bg-cyan-500"></span>
              Infrastructure
            </h3>
            {technologies.map((skill) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-300 font-bold group-hover:text-white transition-colors flex items-center gap-2">
                    {skill.icon} {skill.name}
                  </span>
                  <span className={`bg-gradient-to-r ${skill.color} bg-clip-text text-transparent font-black text-sm`}>{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
