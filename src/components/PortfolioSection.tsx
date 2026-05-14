import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Project {
  id?: number;
  title: string;
  category: string;
  img: string;
}

export const PortfolioSection = () => {
  const [projects, setProjects] = useState<Project[]>([
    { title: 'Fintech Dashboard', category: 'Web App', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000' },
    { title: 'E-commerce App', category: 'Mobile App', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000' },
    { title: 'Health & Wellness Site', category: 'Website', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        if(data && Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching projects:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div id="portfolio" className="py-24 bg-[#05070A] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="text-indigo-400 font-semibold tracking-widest text-xs uppercase mb-3">Portfolio</div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Recent Work</h2>
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white font-medium hover:bg-white/10 transition-colors text-sm">
            View All Projects
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[4/3] bg-[#111] border border-white/5">
                <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
                <img src={project.img} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">{project.category}</div>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
