import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50/40 dark:bg-gray-900/40 backdrop-blur-3xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Experience" subtitle="My professional journey and roles." />
        
        <div className="relative border-l-2 border-emerald-200 dark:border-emerald-900 ml-4 md:ml-12 space-y-12">
          {portfolioData.experience.map((exp, index) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={exp.id} 
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[11px] top-1 bg-white dark:bg-gray-800 border-4 border-emerald-500 h-5 w-5 rounded-full z-10 shadow"></div>
              
              <div className="bg-white dark:bg-gray-950 p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                      {exp.link && (
                        <a href={exp.link} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#0A66C2] dark:hover:text-[#0A66C2] ml-2 transition-colors" title="View on LinkedIn">
                          <Linkedin size={18} fill="currentColor" className="text-[#0A66C2] dark:text-[#0A66C2] opacity-80 hover:opacity-100" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 md:mt-0 flex flex-col items-start md:items-end text-sm text-gray-500 dark:text-gray-400 font-medium">
                    <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full mb-1">
                      {exp.duration}
                    </span>
                    <span>{exp.location}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base pt-4 border-t border-gray-100 dark:border-gray-800">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
