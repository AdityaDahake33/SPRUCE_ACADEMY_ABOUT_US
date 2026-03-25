import React from 'react';
import { aboutData } from '../../data/aboutData';
import Section from '../common/Section';
import Button from '../common/Button';

const CTA = () => {
  const { title, content, primaryBtn, secondaryBtn } = aboutData.cta;

  return (
    <Section id="cta" bg="primary" className="relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-accent opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary opacity-30 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto py-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight">
          {title}
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed">
          {content}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button 
            variant="accent" 
            className="text-lg px-10 py-4 shadow-2xl transform hover:scale-105 transition-all"
          >
            {primaryBtn}
          </Button>
          <Button 
            variant="outline" 
            className="text-lg px-10 py-4 border-white text-white transform hover:scale-105 transition-all"
          >
            {secondaryBtn}
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default CTA;
