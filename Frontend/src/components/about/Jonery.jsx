import React from 'react';
import { aboutData } from '../../data/aboutData';
import Section from '../common/Section';

const Journey = () => {
  const { title, origin, milestones, affiliations } = aboutData.journey;

  return (
    <Section id="journey" title={title} bg="light">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Origin Story */}
        <div className="bg-white p-10 rounded-large shadow-sm border border-gray-100 leading-relaxed text-lg italic">
          "{origin}"
        </div>

        {/* Timeline */}
        <div className="relative pt-10">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-accent/20 hidden md:block"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 md:text-right w-full">
                  <div className={`p-6 bg-white rounded-medium shadow-md border-l-4 border-primary ${index % 2 === 0 ? 'md:border-l-0 md:border-r-4 md:text-right' : 'md:text-left'}`}>
                    <span className="text-primary font-bold text-2xl block mb-2">{milestone.year}</span>
                    <p className="text-extra-text font-medium">{milestone.event}</p>
                  </div>
                </div>
                
                <div className="relative z-10 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                </div>
                
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Affiliations */}
        <div className="pt-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">Key Affiliations & Recognitions</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {affiliations.map((item, idx) => (
              <div key={idx} className="px-6 py-3 bg-white border border-accent-1/20 rounded-full shadow-sm text-accent font-semibold flex items-center gap-3">
                <div className="w-2 h-2 bg-accent-1 rounded-full"></div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Journey;
