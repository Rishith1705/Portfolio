import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-50/40 dark:bg-gray-900/40 backdrop-blur-3xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Education & Certifications" subtitle="My academic background and achievements." />
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education list */}
          <div>
            <h3 className="text-2xl font-bold flex items-center gap-3 text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
              <GraduationCap className="text-emerald-500" /> Formal Education
            </h3>
            
            <div className="space-y-8">
              {portfolioData.education.map((edu, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  key={edu.id} 
                  className="bg-white dark:bg-gray-950 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800"
                >
                  <div className="flex justify-between items-start mb-2">
                     <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                       {edu.degree}
                     </h4>
                     <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full text-xs font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap ml-4">
                       {edu.duration}
                     </span>
                  </div>
                  <p className="font-medium text-emerald-600 dark:text-emerald-400 mb-3">
                    {edu.institution}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Certifications list */}
          <div>
            <h3 className="text-2xl font-bold flex items-center gap-3 text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
              <Award className="text-teal-500" /> Certifications
            </h3>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-950 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800"
            >
              <ul className="space-y-4">
                {portfolioData.certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 hover:bg-emerald-50 dark:hover:bg-gray-900 rounded-lg transition-colors cursor-default">
                    <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0"></div>
                    <span className="text-gray-700 dark:text-gray-300 font-medium text-sm leading-relaxed">
                      {cert}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
