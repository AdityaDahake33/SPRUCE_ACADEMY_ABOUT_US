import React, { useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Hero from '../components/about/hero';
import Journey from '../components/about/Jonery';
import MissionVision from '../components/about/MissionVision';
import WhyChooseUs from '../components/about/WhyChooseUs';
import CTA from '../components/about/CTA';

const About = () => {
  // Smooth scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="min-h-screen font-open-sans overflow-x-hidden">
      <Navbar />
      
      {/* Page Content */}
      <Hero />
      <Journey />
      <MissionVision />
      <WhyChooseUs />
      <CTA />

      {/* Footer Placeholder */}
      <footer className="bg-extra-text py-12 text-white border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <p className="opacity-60">
            &copy; {new Date().getFullYear()} Spruce Academy. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default About;
