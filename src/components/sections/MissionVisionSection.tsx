import React, { useState, useEffect, useRef } from 'react';
import { Rocket, Eye, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';

const MissionVisionSection = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const cardsRef = useRef(null);
  const timerRef = useRef(null);
  const cards = [
    {
      title: "Mission",
      icon: <Rocket className="h-6 w-6 text-white" />,
      color: "from-orange-500 to-red-600",
      content: "At Madhwa Infotech, our mission is to revolutionize industries with AI-driven automation and software solutions. We aim to empower businesses with cutting-edge technology, enhancing efficiency, scalability, and customer engagement. Our goal is to simplify complex workflows through intelligent systems, making AI accessible to everyone."
    },
    {
      title: "Vision",
      icon: <Eye className="h-6 w-6 text-white" />,
      color: "from-emerald-500 to-teal-600",
      content: "Our vision is to become a global leader in AI-powered automation, transforming the way businesses operate. We aim to bridge the gap between technology and real-world applications by delivering intuitive, scalable, and high-performance innovations that drive digital transformation."
    },
    {
      title: "Technology",
      icon: <Cpu className="h-6 w-6 text-white" />,
      color: "from-purple-500 to-fuchsia-600",
      content: "At Madhwa Infotech, we embrace the latest advancements in AI, automation, and software development. Our team continuously explores new technologies and methodologies to ensure we deliver cutting-edge, high-performance solutions tailored to modern business needs."
    }
  ];

  // Check if viewport is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Set up auto swipe with reset functionality
  useEffect(() => {
    const startTimer = () => {
      // Clear any existing timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      // Set new timer only if on mobile
      if (isMobile) {
        timerRef.current = setInterval(() => {
          setCurrentCard((prev) => (prev + 1) % cards.length);
        }, 16000); // Swipe every 16 seconds
      }
    };

    // Initial timer setup
    startTimer();
    
    // Clean up on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isMobile, currentCard, cards.length]);

  // Handle swipe navigation with timer reset
  const handleSwipe = (direction) => {
    // Clear the existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    // Update current card
    if (direction === 'next') {
      setCurrentCard((prev) => (prev + 1) % cards.length);
    } else {
      setCurrentCard((prev) => (prev - 1 + cards.length) % cards.length);
    }
    
    // Restart the timer
    if (isMobile) {
      timerRef.current = setInterval(() => {
        setCurrentCard((prev) => (prev + 1) % cards.length);
      }, 16000);
    }
  };

  // Handle direct card selection
  const handleCardSelection = (index) => {
    // Clear the existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    // Set to selected card
    setCurrentCard(index);
    
    // Restart the timer
    if (isMobile) {
      timerRef.current = setInterval(() => {
        setCurrentCard((prev) => (prev + 1) % cards.length);
      }, 16000);
    }
  };

  // Touch event handlers
  const touchStartX = useRef(null);
  
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  
  const handleTouchEnd = (e) => {
    if (!touchStartX.current) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    
    // Swipe threshold of 50px
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left, go next
        handleSwipe('next');
      } else {
        // Swipe right, go previous
        handleSwipe('prev');
      }
    }
    
    touchStartX.current = null;
  };

  return (
    <section className="py-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-6">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 md:mb-12">
            Our <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Mission & Vision</span>
          </h2>
        </AnimatedSection>
        
        {/* Desktop View - Normal grid layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <AnimatedSection key={card.title} delay={0.1 * (index + 1)} className="relative">
              <div className="p-6 rounded-xl border border-purple-900/50 h-full">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                    {card.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mt-8 mb-4 text-center">{card.title}</h3>
                <p className="text-gray-300 text-center">{card.content}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        
        {/* Mobile View - Swipeable cards with fixed icon positioning */}
        <div 
          className="block md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          ref={cardsRef}
        >
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-300 ease-in-out" 
              style={{ transform: `translateX(-${currentCard * 100}%)` }}
            >
              {cards.map((card, index) => (
                <div key={card.title} className="w-full flex-shrink-0 px-2">
                  <div className="pt-8 relative"> {/* Added padding-top to make space for icon */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-10">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                        {card.icon}
                      </div>
                    </div>
                    <div className="p-6 pt-8 rounded-xl border border-purple-900/50">
                      <h3 className="text-2xl font-bold text-white mb-4 text-center">{card.title}</h3>
                      <p className="text-gray-300 text-center">{card.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Swipe Navigation Buttons (Mobile Only) */}
          <div className="flex justify-center items-center mt-6 space-x-4">
            <button 
              onClick={() => handleSwipe('prev')}
              className="p-2 rounded-full bg-purple-900/50 hover:bg-purple-900/70 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {cards.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    currentCard === index ? 'bg-purple-500' : 'bg-gray-600'
                  }`}
                  onClick={() => handleCardSelection(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={() => handleSwipe('next')}
              className="p-2 rounded-full bg-purple-900/50 hover:bg-purple-900/70 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;