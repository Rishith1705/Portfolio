import React from 'react';

const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="mb-12 md:mb-16">
      <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-400 inline-block mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg font-medium">{subtitle}</p>
      )}
      <div className="h-1 w-20 bg-emerald-500 rounded mt-4"></div>
    </div>
  );
};

export default SectionHeading;
