import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import { cn } from '../../lib/utils';

const teamMembers = [
  {
    name: 'Trivikram Jagirdar',
    role: 'Founder & CEO',
    image: 'Tri.png',
    description: "Trivikram is a visionary entrepreneur leading Madhwa Infotech to revolutionize AI. He believes in AI's limitless potential to transform industries and empower businesses. His pursuit of excellence drives cutting-edge AI solutions that break barriers. With bold leadership he proves that AI turns challenges into opportunities. Under his guidance Madhwa Infotech is shaping the future where anything is possible."
  },
  {
    name: 'Keerti Jagirdar',
    role: 'Chief Operating Officer (COO)',
    image: 'keerti.png',
    description: 'With extensive experience in IT auditing, HR operations, and overall business processes, she drives efficiency and excellence at Madhwa Infotech. Her leadership strengthens internal systems and ensures seamless execution, playing a vital role in the company\'s growth and stability.'
  },
  {
    name: 'Purushottam Mutalik',
    role: 'Head - Legal Team',
    image: 'purush.png',
    description: 'Purushottam Mutalik manages to bring a fresh perspective and a strong understanding of legal concepts to provide effective legal advisory services. He is adept at legal research and analysis at Madhwa Infotech.'
  },
  {
    name: 'S B Shivadithya',
    role: 'Head - Strategic Growth',
    image: 'shiva.png',
    description: 'S B Shivadithya, founder of Vinidra Softech, SS Inphinite LLP, and Zodiac Creations, brings a wealth of experience in leading high-growth ventures. With a sharp vision and a result-driven mindset, he aligns business goals with impactful strategies. His entrepreneurial journey now helps shape and strengthen the strategic growth of Madhwa Infotech.'
  },
  {
    name: 'D Venkatesh',
    role: 'Business Analyst',
    image: 'venk.png',
    description: 'Venkatesh Shastri serves in a business advisory role, helping streamline operations and tackle complex challenges. His insights support clear and confident decision-making across organizations.'
  }
];

const TeamSection = () => {
  // Always start with CEO (Trivikram Jagirdar) at index 0
  const [active, setActive] = React.useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = React.useState(false);
  const [hasInitialized, setHasInitialized] = React.useState(false);
  const autoplayTimeoutRef = React.useRef(null);

  // Force reset to CEO's card when component mounts and ensure it stays there initially
  React.useEffect(() => {
    // Reset to CEO card every time component mounts
    setActive(0);
    setIsAutoplayPaused(false);
    setHasInitialized(true);
    
    // Clear any existing timeouts
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current);
    }
  }, []);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % teamMembers.length);
    resetAutoplayTimer();
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
    resetAutoplayTimer();
  };

  const resetAutoplayTimer = () => {
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current);
    }
    setIsAutoplayPaused(true);
    autoplayTimeoutRef.current = setTimeout(() => {
      setIsAutoplayPaused(false);
    }, 12000); // 12 seconds pause after user interaction
  };

  const isActive = (index) => {
    return index === active;
  };

  // Autoplay effect - only starts after initialization
  React.useEffect(() => {
    let interval;
    
    // Only start autoplay if component has initialized and autoplay is not paused
    if (hasInitialized && !isAutoplayPaused) {
      interval = setInterval(() => {
        setActive((prev) => (prev + 1) % teamMembers.length);
      }, 14000); // 14 seconds between transitions
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current);
      }
    };
  }, [isAutoplayPaused, hasInitialized]);

  const randomRotateY = () => {
    return Math.floor(Math.random() * 21) - 10;
  };

  return (
    <section className="py-0 md:py-0 bg-gradient-to-b from-black via-purple-900/20 to-black relative z-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-4 md:mb-8">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Team</span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-3xl mx-auto">
            Meet our team of AI experts and innovators
          </p>
        </AnimatedSection>

        <div className={cn("max-w-xs md:max-w-4xl mx-auto px-2 md:px-8 lg:px-12")}>
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20">
            <div>
              <div className="relative h-64 sm:h-80 md:h-96 w-full">
                <AnimatePresence mode="wait">
                  {teamMembers.map((member, index) => (
                    <motion.div
                      key={`${member.name}-${index}`}
                      initial={{
                        opacity: 0,
                        scale: 0.9,
                        z: -100,
                        rotate: randomRotateY(),
                      }}
                      animate={{
                        opacity: isActive(index) ? 1 : 0.7,
                        scale: isActive(index) ? 1 : 0.95,
                        z: isActive(index) ? 0 : -100,
                        rotate: isActive(index) ? 0 : randomRotateY(),
                        zIndex: isActive(index) ? 1 : 0,
                        y: isActive(index) ? [0, -40, 0] : 0,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        z: 100,
                        rotate: randomRotateY(),
                      }}
                      transition={{
                        duration: 0.4,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 origin-bottom"
                      style={{
                        display: isActive(index) ? 'block' : 'none'
                      }}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        draggable={false}
                        className="h-full w-full rounded-xl md:rounded-3xl object-cover object-center"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            <div className="flex justify-between flex-col py-2 md:py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${teamMembers[active].name}-${active}`}
                  initial={{
                    y: 20,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  exit={{
                    y: -20,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeInOut",
                  }}
                >
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {teamMembers[active].name}
                  </h3>
                  <p className="text-xs md:text-sm text-fuchsia-500 font-semibold">
                    {teamMembers[active].role}
                  </p>
                  <motion.p className="text-base md:text-lg text-gray-300 mt-4 md:mt-4">
                    {teamMembers[active].description.split(" ").map((word, index) => (
                      <motion.span
                        key={`${word}-${index}`}
                        initial={{
                          filter: "blur(10px)",
                          opacity: 0,
                          y: 5,
                        }}
                        animate={{
                          filter: "blur(0px)",
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.10,
                          ease: "easeInOut",
                          delay: 0.02 * index,
                        }}
                        className="inline-block"
                      >
                        {word}&nbsp;
                      </motion.span>
                    ))}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-3 md:gap-4 pt-6 md:pt-12">
                <button
                  onClick={handlePrev}
                  className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-purple-900/20 flex items-center justify-center group/button hover:bg-purple-900/40 transition-colors"
                  aria-label="Previous team member"
                >
                  <ArrowLeft className="h-4 w-4 md:h-6 md:w-6 text-white group-hover/button:rotate-12 transition-transform duration-300" />
                </button>
                <button
                  onClick={handleNext}
                  className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-purple-900/20 flex items-center justify-center group/button hover:bg-purple-900/40 transition-colors"
                  aria-label="Next team member"
                >
                  <ArrowRight className="h-4 w-4 md:h-6 md:w-6 text-white group-hover/button:-rotate-12 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;