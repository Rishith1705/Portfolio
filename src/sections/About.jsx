import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white/40 dark:bg-gray-950/40 backdrop-blur-3xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="A brief introduction to who I am and what I do." />
        
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-square rounded-full overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800 relative z-10 border-4 border-white dark:border-gray-800 group max-w-sm mx-auto">
               <img 
                 src="/profile.jpg" 
                 alt="Rishith Profile" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                 onError={(e) => {
                   e.target.onerror = null; 
                   e.target.src = "https://ui-avatars.com/api/?name=Rishith+Reddy&background=10b981&color=fff&size=512";
                 }}
               />
            </div>

            <div className="mt-6 text-center relative z-10 max-w-sm mx-auto">
               <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">{portfolioData.hero.name}</h3>
               <p className="text-emerald-600 dark:text-emerald-400 text-sm font-medium leading-relaxed">Ex-AI Developer Intern @ Swecha Telangana<br/>Ex-Web Developer Intern @ RGESIndia</p>
            </div>
            
            {/* Decoration */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-emerald-500/30 rounded-full z-0 max-w-sm left-4 md:left-auto"></div>
            <div className="absolute top-0 -left-4 w-24 h-24 bg-teal-100 dark:bg-teal-900/30 rounded-full z-0"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-7"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              I'm <span className="text-emerald-500">{portfolioData.hero.name}</span>, a professional tech enthusiast and web developer
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6 font-medium">
              Motivated and forward-thinking individual with hands-on experience in technology and problem-solving.
            </p>
            
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
              {portfolioData.about.description}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mt-4">
              <div className="border-l-2 border-emerald-500 pl-4 py-1 relative">
                <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="absolute top-0 right-0 text-emerald-500 hover:text-[#0A66C2] dark:hover:text-[#0A66C2] transition-colors" title="View Certifications on LinkedIn">
                   <Linkedin size={20} fill="currentColor" className="opacity-80 hover:opacity-100" />
                </a>
                <span className="block text-3xl font-bold text-gray-900 dark:text-white mb-1">10+</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Certifications</span>
              </div>
              <div className="border-l-2 border-teal-500 pl-4 py-1">
                <span className="block text-3xl font-bold text-gray-900 dark:text-white mb-1">4+</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Projects</span>
              </div>
              <div className="border-l-2 border-cyan-500 pl-4 py-1">
                <span className="block text-3xl font-bold text-gray-900 dark:text-white mb-1">2+</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Internships</span>
              </div>
              <div className="border-l-2 border-blue-500 pl-4 py-1">
                <span className="block text-3xl font-bold text-gray-900 dark:text-white mb-1">1+</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Publications</span>
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
