import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Database } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const quotes = [
    "Talk is cheap. Show me the code.",
    "First, solve the problem. Then, write the code.",
    "Make it work, make it right, make it fast.",
    "Code is like humor. When you have to explain it, it’s bad."
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent">
      {/* Abstract background shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-300 dark:bg-emerald-900/30 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-teal-300 dark:bg-teal-900/30 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 dark:bg-blue-900/30 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 md:order-1 flex flex-col items-start text-left"
        >
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider text-sm uppercase mb-3">
            Welcome to my portfolio
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 flex flex-wrap">
            <span className="mr-3">Hi, I'm</span><br />
            <motion.span 
               className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400 inline-block w-full mt-2"
               animate={{ y: [0, -8, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              {portfolioData.hero.name}
            </motion.span>
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6">
            {portfolioData.hero.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed text-lg">
            {portfolioData.hero.tagline}
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#projects" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/30">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="px-6 py-3 border border-gray-300 dark:border-gray-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-gray-700 dark:text-gray-300 rounded-full font-medium transition-all">
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a href={portfolioData.contact.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 hover:text-emerald-600 dark:hover:bg-gray-700 dark:hover:text-emerald-400 transition-all">
              <Github size={22} />
            </a>
            <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-gray-700 dark:hover:text-blue-400 transition-all">
              <Linkedin size={22} />
            </a>
            <a href={`mailto:${portfolioData.contact.email}`} className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-red-100 hover:text-red-500 dark:hover:bg-gray-700 dark:hover:text-red-400 transition-all">
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="order-1 md:order-2 flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80 z-10 group mx-auto mt-8 md:mt-0">
            {/* The actual image placeholder - using quotes */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-10 flex items-center justify-center p-8 text-center backdrop-blur-sm">
              <AnimatePresence mode="wait">
                 <motion.div
                   key={quoteIndex}
                   initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                   animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                   exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                   transition={{ duration: 0.5 }}
                   className="text-white font-bold text-xl md:text-2xl leading-relaxed italic"
                 >
                   "{quotes[quoteIndex]}"
                 </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Decorative ring */}
            <div className="absolute -inset-4 border-2 border-emerald-500/30 rounded-full z-0 group-hover:scale-[1.02] transition-transform duration-500"></div>
            <div className="absolute -inset-8 border border-teal-500/20 rounded-full z-0 group-hover:scale-105 transition-transform duration-500 delay-75"></div>
            
            {/* Tech badges floating around ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute -inset-10 z-20 pointer-events-none rounded-full"
            >
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }} 
                className="absolute -top-4 left-1/2 -ml-12 bg-white dark:bg-gray-800 p-2.5 px-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 pointer-events-auto font-bold text-blue-500 w-24 text-center flex items-center justify-center shadow-blue-500/10"
              >
                 React
              </motion.div>
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }} 
                className="absolute -bottom-4 left-1/2 -ml-12 bg-white dark:bg-gray-800 p-2.5 px-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 pointer-events-auto font-bold text-emerald-500 w-24 text-center flex items-center justify-center shadow-emerald-500/10"
              >
                 Python
              </motion.div>
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }} 
                className="absolute top-1/2 -mt-5 -right-8 bg-white dark:bg-gray-800 p-2.5 px-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 pointer-events-auto font-bold text-orange-500 w-24 text-center flex items-center justify-center shadow-orange-500/10"
              >
                 Java
              </motion.div>
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }} 
                className="absolute top-1/2 -mt-5 -left-8 bg-white dark:bg-gray-800 p-2.5 px-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 pointer-events-auto font-bold text-indigo-500 w-24 text-center flex items-center gap-2 justify-center shadow-indigo-500/10"
              >
                 <Database size={16} /> DB
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
