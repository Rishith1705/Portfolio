import React, { useEffect, useRef } from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SkillCategory = ({ title, skills, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm w-full h-full flex flex-col"
  >
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-800 pb-2">
      {title}
    </h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => (
        <span 
          key={index}
          className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shadow-sm cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-white/40 dark:bg-gray-950/40 backdrop-blur-3xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Technical Skills" subtitle="Technologies, tools and methodologies I've worked with." />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCategory title="Programming Languages" skills={portfolioData.skills.languages} delay={0.1} />
          <SkillCategory title="Frontend" skills={portfolioData.skills.frontend} delay={0.2} />
          <SkillCategory title="Backend & DB" skills={portfolioData.skills.backend} delay={0.3} />
          <SkillCategory title="Tools & Platforms" skills={portfolioData.skills.tools} delay={0.4} />
          <SkillCategory title="Soft Skills" skills={portfolioData.skills.softSkills} delay={0.5} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
