
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, ChevronRight, Server, Globe } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  accent: string;
  type: 'backend' | 'fullstack';
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "Secure Data Vault Engine",
      description: "A robust backend platform using Python and Java for secure document indexing, with a MySQL architecture designed for multi-layered encryption.",
      tags: ["Python", "Java", "MySQL", "Security"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=800&auto=format&fit=crop",
      accent: "border-emerald-500/30",
      type: 'backend'
    },
    {
      title: "Omni-Shop E-Commerce",
      description: "A fully workable web platform with real-time inventory tracking, complex business logic in Java SpringBoot, and an optimized MySQL DB.",
      tags: ["SpringBoot", "React", "MySQL", "AWS"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
      accent: "border-cyan-500/30",
      type: 'fullstack'
    },
    {
      title: "Stream-Logic API",
      description: "High-performance C++ API designed for processing large-scale live data streams with minimal latency and high concurrency.",
      tags: ["C++", "Networking", "Concurrency", "Linux"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      accent: "border-indigo-500/30",
      type: 'backend'
    }
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
             <div className="text-emerald-400 font-bold uppercase tracking-[0.3em] text-sm">Case Studies</div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Workable <span className="text-emerald-400">Deployments</span></h2>
            <p className="text-slate-400 max-w-xl text-lg">Every project here is a functional system, focusing on backend integrity and seamless user interaction.</p>
          </div>
          <button 
            onClick={scrollToContact}
            className="flex items-center gap-3 text-emerald-400 font-black group px-6 py-3 glass rounded-2xl hover:bg-emerald-500/10 transition-all border-emerald-500/20"
          >
            <span>Discuss a Project</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`group glass rounded-[2.5rem] overflow-hidden flex flex-col h-full border ${project.accent} hover:border-white/20 transition-all duration-500 shadow-2xl hover:-translate-y-3`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-10">
                   <div className="glass px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                      {project.type === 'backend' ? <Server size={14} className="text-emerald-400" /> : <Globe size={14} className="text-cyan-400" />}
                      <span className="text-[10px] font-black uppercase tracking-widest text-white">{project.type}</span>
                   </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="p-4 bg-white text-slate-950 rounded-2xl hover:scale-110 transition-transform shadow-xl">
                    <Github size={24} />
                  </button>
                  <button className="p-4 bg-emerald-500 text-slate-950 rounded-2xl hover:scale-110 transition-transform shadow-xl">
                    <ExternalLink size={24} />
                  </button>
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-black tracking-widest px-3 py-1.5 glass border-white/10 rounded-lg text-emerald-400 group-hover:bg-emerald-500/10 transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-black text-white mb-4 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-base leading-relaxed mb-8 line-clamp-3 font-medium">
                  {project.description}
                </p>
                <div className="mt-auto">
                  <button className="flex items-center gap-2 text-white font-black text-sm hover:text-emerald-400 transition-all group/btn">
                    <span>View Blueprint</span>
                    <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
