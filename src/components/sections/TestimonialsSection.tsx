import React, { useState, useEffect } from 'react';
import AnimatedSection from '../AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Praveen Mutalik',
    role: 'Director, Globe Trail Travels Pvt Ltd',
    image: 'glob.png',
    text: "From requirements gathering to final implementation, Madhwa Infotech was professional, prompt, and precise. Their attention to data security and compliance stood out, which is crucial in our industry. A dependable partner for any tech need"
  },
  {
    name: 'Adithya D',
    role: 'Marketing & PR Head at Zodiac Creations',
    image: 'D.png',
    text: 'Madhwa Infotech helped us automate our internal processes, saving countless hours of manual work. Their services are reliable, scalable, and tailored to our exact needs. Excellent service and post-deployment support!'
  }, {
    name: 'Deepinder',
    role: ' Agrotech',
    image: 'deep.png',
    text: 'Working with Madhwa Infotech has been a game-changer for our business operations. Their team quickly understood our requirements and delivered a solution that improved our efficiency significantly. The support and communication throughout the process were top-notch.'
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check if we're on mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // For desktop view (grid layout)
  const DesktopView = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonials.map((testimonial, index) => (
        <AnimatedSection
          key={index}
          delay={index * 0.2}
          className="p-6 rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 h-[400px] flex flex-col"
        >
          <div className="flex items-center mb-4">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="ml-4">
              <h3 className="text-white font-semibold">{testimonial.name}</h3>
              <p className="text-fuchsia-500 text-sm">{testimonial.role}</p>
            </div>
          </div>
          <p className="text-gray-300 italic flex-grow text-lg leading-relaxed">{testimonial.text}</p>
        </AnimatedSection>
      ))}
    </div>
  );

  // For mobile view (carousel)
  const MobileView = () => (
    <div className="relative">
      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="p-2 rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 mx-auto max-w-sm h-[300px] flex flex-col"
          >
            <div className="flex items-center mb-4">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="ml-4">
                <h3 className="text-white font-semibold">{testimonials[currentIndex].name}</h3>
                <p className="text-fuchsia-500 text-sm">{testimonials[currentIndex].role}</p>
              </div>
            </div>
            <p className="text-gray-300 italic flex-grow text-lg leading-relaxed">{testimonials[currentIndex].text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Navigation buttons */}
      <div className="flex justify-center mt-6 gap-4">
        <button
          onClick={handlePrev}
          className="h-10 w-10 rounded-full bg-purple-900/20 flex items-center justify-center hover:bg-purple-900/40 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-white" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={`h-2 w-2 rounded-full ${
                index === currentIndex ? "bg-fuchsia-500" : "bg-gray-600"
              }`}
            ></span>
          ))}
        </div>
        <button
          onClick={handleNext}
          className="h-10 w-10 rounded-full bg-purple-900/20 flex items-center justify-center hover:bg-purple-900/40 transition-colors"
        >
          <ArrowRight className="h-5 w-5 text-white" />
        </button>
      </div>
    </div>
  );

  return (
    <section className="py-6 md:py-20 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-4 md:mb-6">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Client <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Testimonials</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            What our clients say about our AI solutions
          </p>
        </AnimatedSection>

        {/* Conditionally render desktop or mobile view */}
        <div className="md:block hidden">
          <DesktopView />
        </div>
        <div className="block md:hidden">
          <MobileView />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;