import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Trophy, Calendar, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-white/40 dark:bg-gray-950/40 backdrop-blur-3xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Achievements" subtitle="Milestones and recognitions." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.achievements.map((achievement, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={achievement.id} 
              className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1 block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                  <Trophy size={28} />
                </div>
                {achievement.date && (
                   <span className="flex items-center gap-1 text-sm font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-100 dark:border-gray-700">
                     <Calendar size={14} />
                     {achievement.date}
                   </span>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                {achievement.title}
              </h3>
              
              <div className="flex items-center gap-2 mb-4 justify-between">
                 <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-sm">
                   {achievement.organization}
                 </span>
                 {achievement.link && (
                    <a href={achievement.link} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#0A66C2] dark:hover:text-[#0A66C2] transition-colors" title="View on LinkedIn">
                      <Linkedin size={18} fill="currentColor" className="text-[#0A66C2] dark:text-[#0A66C2] opacity-80 hover:opacity-100" />
                    </a>
                 )}
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
