import React from 'react';
import { Brain } from 'lucide-react';
import Button from './Button';
import { motion } from 'framer-motion';
import MatrixRain from './ui/matrix-rain';
import { TextRotate } from './ui/text-rotate';
import { HeroSection } from './ui/hero-with-product-mockup';

const Hero = () => {
  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    if (contact) {
      const navbarHeight = 64;
      const elementPosition = contact.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToServices = () => {
    const services = document.getElementById('services');
    if (services) {
      const navbarHeight = 64;
      const elementPosition = services.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-purple-900/20 to-black">
      {/* Matrix Rain Background */}
      <div className="absolute inset-0">
        <MatrixRain 
          fontSize={16}
          color="#B388FF"
          characters="Madhwa Infotech"
          fadeOpacity={0.08}
          speed={0.8}
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-6 lg:pt-8 w-full z-10">
        {/* Mobile Layout */}
        <div className="flex flex-col items-center text-center space-y-4 sm:hidden">
          {/* Logo for Mobile Only */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            <img 
              src="mlogo.png" // Replace with your actual logo path
              alt="Madhwa Infotech Logo"
              className="w-24 h-auto"
            />
          </motion.div>

          <h1 className="text-6xl font-extrabold tracking-tight">
            <motion.span
              className="block text-white mb-2"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.1,
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
            >
              Your
            </motion.span>
            
            <motion.div
              className="flex justify-center mb-2"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.2,
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
            >
              <TextRotate
                texts={[
                  "Successful",
                  "Innovative",
                  "Analytical",
                  "Thoughtful"
                ]}
                mainClassName="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text font-black"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={3000}
              />
            </motion.div>

            <motion.span
              className="block text-white"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
            >
              AI Strategy!
            </motion.span>
          </h1>

          <motion.p 
            className="text-base text-gray-300 max-w-md"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            At Madhwa Infotech, we empower businesses to evolve intelligently with custom AI-driven solutions. By deeply analyzing workflows, we identify opportunities that enhance efficiency and spark innovation. Our focus goes beyond technology — we create seamless experiences that drive real growth.
          </motion.p>

          <motion.div 
            className="flex flex-col space-y-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Button onClick={scrollToContact} variant="primary">
              Get Started
              <Brain className="ml-2 h-5 w-5" />
            </Button>
            <Button onClick={scrollToServices} variant="secondary">
              Explore Our Services
            </Button>
          </motion.div>
        </div>

        {/* Desktop and Tablet Layout */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6 md:space-y-8">
            <h1 className="text-5xl md:text-5xl lg:text-7xl font-extrabold tracking-tight">
              <motion.span
                className="block text-white mb-4"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.1,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
              >
                Your
              </motion.span>
              
              <motion.div
                className="flex items-center mb-4"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
              >
                <TextRotate
                  texts={[
                    "Successful",
                    "Innovative",
                    "Analytical",
                    "Thoughtful"
                  ]}
                  mainClassName="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text font-black"
                  staggerFrom="last"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={3000}
                />
              </motion.div>

              <motion.span
                className="block text-white"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.3,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
              >
                AI Strategy!
              </motion.span>
            </h1>

            <motion.p 
              className="text-lg text-gray-300 max-w-lg"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              At Madhwa Infotech, we don't just build AI products — we empower businesses to evolve intelligently. Our approach dives deep into your workflows, identifies transformative opportunities, and delivers tailored AI-driven solutions that redefine efficiency and innovation.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <Button onClick={scrollToContact} variant="primary">
                Get Started
                <Brain className="ml-2 h-5 w-5" />
              </Button>
              <Button onClick={scrollToServices} variant="secondary">
                Explore Our Services
              </Button>
            </motion.div>
          </div>

          {/* Right Column - New HeroSection Component */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="w-full h-auto"
          >
            <HeroSection />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-900 to-transparent"></div>
    </div>
  );
};

export default Hero;