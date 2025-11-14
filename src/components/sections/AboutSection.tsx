import React, { useState, useEffect } from 'react';
import AnimatedSection from '../AnimatedSection';

const AboutSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if the screen is mobile-sized
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkMobile();
    
    // Add event listener for window resize
    window.addEventListener('resize', checkMobile);
    
    // Clean up event listener
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <section className="py-6 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-2">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Madhwa Infotech</span>
          </h2>
          <div className="text-gray-300 max-w-3xl mx-auto leading-relaxed md:px-0">
  <p className="text-justify">
    At <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text font-semibold">Madhwa Infotech</span>, we believe in the power of AI to revolutionize businesses. In a world driven by automation and intelligence, we stand at the forefront, bringing the next wave of digital transformation. Our AI-driven solutions empower businesses to operate smarter, scale faster, and enhance customer interactions effortlessly.
  </p>
  <p className="text-justify mt-4">
    From streamlining operations to creating seamless customer experiences ,  
    <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text font-semibold">
       AI is no longer a luxury—it's a necessity
    </span>. With intelligent automation, businesses can reduce manual effort, increase efficiency, and focus on what truly matters: growth and innovation. AI-driven interactions not only improve response times but also ensure personalized engagement, making every customer feel valued.
  </p>
            
            {/* Conditionally render the rest based on mobile and expanded state */}
            {(!isMobile || (isMobile && isExpanded)) && (
              <>
                <p className="text-justify mt-4">
                  At <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text font-semibold">Madhwa Infotech</span>, we envision a future where businesses thrive with minimal effort and maximum intelligence. By integrating AI into daily operations, companies can unlock new opportunities, reduce costs, and stay ahead of the competition. AI isn't just a tool—it's the foundation of the future, and we are here to help you build it.
                </p>
                <p className="text-justify mt-4">
                  With our expertise in AI-driven automation, we transform businesses into self-sustaining ecosystems, capable of adapting, learning, and evolving. The future is AI, and at <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text font-semibold">Madhwa Infotech</span>, we make it accessible, efficient, and impactful.
                </p>
              </>
            )}
            
            {/* See More / See Less buttons for mobile only */}
            {isMobile && (
              <div className="mt-4 text-center">
                <button 
                  onClick={toggleExpand}
                  className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-md text-white font-medium hover:opacity-90 transition-opacity"
                >
                  {isExpanded ? 'See Less' : 'See More'}
                </button>
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutSection;