import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Research = () => {
  return (
    <section id="publications" className="py-20 bg-gray-50/40 dark:bg-gray-900/40 backdrop-blur-3xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Publications" subtitle="Academic studies and deeper scientific inquiries." />
        
        <div className="space-y-8">
          {portfolioData.research.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={item.id} 
              className="bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-lg transition-shadow relative overflow-hidden group border-l-4 border-l-emerald-500"
            >
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Icon Column */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center">
                    <BookOpen size={28} />
                  </div>
                </div>
                
                {/* Content Column */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300 leading-tight mb-2">
                        {item.title.replace(/-/g, ' ')}
                      </h3>
                      <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Topic: {item.topic}
                      </p>
                    </div>
                  </div>
                  
                  <div className="prose prose-emerald dark:prose-invert max-w-none mb-6">
                    <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed text-justify">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
                    {item.tags.map((tag, idx) => (
                       <span key={idx} className="px-3 py-1 text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-emerald-700 dark:text-emerald-400 rounded-md border border-gray-200 dark:border-gray-700">
                         {tag}
                       </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
