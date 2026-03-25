import React from 'react';

const Section = ({ 
  children, 
  id, 
  className = '', 
  containerClassName = '', 
  title, 
  subtitle, 
  bg = 'white' 
}) => {
  const backgrounds = {
    white: 'bg-white text-extra-text',
    primary: 'bg-primary text-white',
    light: 'bg-gray-50 text-extra-text',
    accent: 'bg-accent text-white',
    dark: 'bg-extra-text text-white'
  };

  return (
    <section id={id} className={`py-20 md:py-28 overflow-hidden ${backgrounds[bg]} ${className}`}>
      <div className={`container mx-auto px-6 lg:px-12 ${containerClassName}`}>
        {title && (
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90 leading-relaxed">
                {subtitle}
              </p>
            )}
            <div className="w-24 h-1.5 bg-accent-1 mx-auto mt-8 rounded-full shadow-sm"></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
