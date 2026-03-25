import React from 'react';
import { aboutData } from '../../data/aboutData';
import Button from '../common/Button';

const Hero = () => {
  const { title, tagline, intro, highlight, image } = aboutData.hero;

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary opacity-20 -skew-x-12 transform translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent rounded-full opacity-10 blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-white space-y-8 animate-fadeIn">
            <div className="inline-block px-4 py-1 bg-accent-1/20 border border-accent-1/30 rounded-full text-accent-1 text-sm font-bold tracking-wider uppercase">
              {highlight}
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              {title}
            </h1>
            
            <p className="text-xl md:text-2xl font-semibold text-accent-2/90 italic">
              {tagline}
            </p>
            
            <p className="text-lg md:text-xl opacity-90 leading-relaxed max-w-xl">
              {intro}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="accent" className="shadow-lg hover:shadow-accent/40">
                Our Programs
              </Button>
              <Button variant="outline" className="border-white/30 text-white">
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="relative group lg:block">
            <div className="absolute inset-0 bg-accent rounded-large rotate-3 group-hover:rotate-6 transition-transform duration-500 opacity-20"></div>
            <div className="absolute inset-0 bg-secondary rounded-large -rotate-3 group-hover:-rotate-6 transition-transform duration-500 opacity-20"></div>
            
            <div className="relative overflow-hidden rounded-large shadow-2xl border-4 border-white/10 group-hover:border-white/20 transition-all duration-500">
              <img 
                src={image} 
                alt="Spruce Academy Institute" 
                className="w-full h-auto object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
