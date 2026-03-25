import React from 'react';
import { aboutData } from '../../data/aboutData';
import Section from '../common/Section';

const MissionVision = () => {
  const { mission, vision, values } = aboutData.missionVision;

  return (
    <Section id="mission-vision" bg="white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Mission Card */}
        <div className="relative group overflow-hidden bg-primary rounded-large p-10 text-white shadow-xl hover:-translate-y-2 transition-transform duration-500">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-6 border-b-2 border-accent-1 inline-block pb-2">{mission.title}</h3>
            <p className="text-xl leading-relaxed opacity-90">{mission.content}</p>
          </div>
        </div>

        {/* Vision Card */}
        <div className="relative group overflow-hidden bg-accent rounded-large p-10 text-white shadow-xl hover:-translate-y-2 transition-transform duration-500">
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-6 border-b-2 border-accent-3 inline-block pb-2">{vision.title}</h3>
            <p className="text-xl leading-relaxed opacity-90">{vision.content}</p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="mt-24">
        <h3 className="text-3xl font-bold text-center mb-12 text-primary">Our Core Values</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, idx) => (
            <div key={idx} className="p-8 bg-gray-50 rounded-medium border-t-4 border-accent-1 hover:bg-white hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-accent-1/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-1 transition-colors">
                <span className="text-accent-1 font-bold text-xl group-hover:text-white">{idx + 1}</span>
              </div>
              <h4 className="text-xl font-bold mb-4 text-primary">{value.title}</h4>
              <p className="text-extra-text/80 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default MissionVision;
