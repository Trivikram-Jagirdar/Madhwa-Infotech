import React from 'react';
import AnimatedSection from '../AnimatedSection';

const ConsultantsSection = () => {
  return (
    <section className="pt-8 pb-0 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-6xl font-bold text-white mb-4">
            Our Trusted <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Consultants</span>
          </h2>
          
          <div className="flex justify-center mb-4">
  <a 
    href="https://www.ssinphinite.com" 
    target="_blank" 
    rel="noopener noreferrer"
    className="transition-transform duration-300 hover:scale-105"
  >
    <img 
      src="sswhitelogo.png"
      alt="SS Inphinite LLP"
      className="w-100 sm:w-100 h-auto sm:h-40"
    />
  </a>
</div>


          <div className="max-w-3xl mx-auto">
            <p className="text-gray-300 text-lg leading-relaxed">
              We are proud to be guided by SS Inphinite LLP, our trusted consultants. 
              Their continued support, strategic insight, and cross-sector expertise play 
              an integral role in shaping our operations and steering our growth.
              Their professional approach and alignment with our vision consistently add 
              meaningful value to our journey.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ConsultantsSection;