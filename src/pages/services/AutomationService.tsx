import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedSection from '../../components/AnimatedSection';
import { ArrowLeft, Clock, Users, Zap, BarChart, ChevronLeft, ChevronRight } from 'lucide-react';

const BusinessAutomationService = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);
  const autoplayRef = useRef(null);

  // Check if the screen is mobile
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

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Autoplay functionality for mobile
  useEffect(() => {
    if (isMobile) {
      autoplayRef.current = setInterval(() => {
        nextSlide();
      }, 7000);
    }
    
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [isMobile, currentSlide]);

  const handleBackClick = () => {
    navigate('/#services');
  };

  const goToSlide = (index) => {
    if (!carouselRef.current || !isMobile) return;
    setCurrentSlide(index);
    
    // Reset autoplay timer when manually changing slides
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = setInterval(() => {
        nextSlide();
      }, 7000);
    }
  };

  const nextSlide = () => {
    if (!isMobile) return;
    setCurrentSlide((prev) => (prev === 3 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    if (!isMobile) return;
    setCurrentSlide((prev) => (prev === 0 ? 3 : prev - 1));
  };

  // Card data for the carousel
  const cards = [
    {
      icon: <Clock className="h-6 w-6 text-purple-400" />,
      title: "Increased Efficiency & Productivity",
      description: "AI automation streamlines repetitive tasks, enabling businesses to focus on strategic growth rather than manual processes."
    },
    {
      icon: <Users className="h-6 w-6 text-purple-400" />,
      title: "Cost Savings & Resource Optimization",
      description: "Automation reduces operational costs by minimizing manual labor, optimizing resource allocation, and improving ROI."
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-400" />,
      title: "Improved Accuracy & Decision-Making",
      description: "AI-driven automation ensures high accuracy, reduces human errors, and provides real-time insights for better decision-making."
    },
    {
      icon: <BarChart className="h-6 w-6 text-purple-400" />,
      title: "Scalability & Growth",
      description: "AI automation allows businesses to scale seamlessly, handling increased workloads while maintaining efficiency."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={handleBackClick}
          className="flex items-center gap-2 text-gray-400 hover:text-fuchsia-500 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Services
        </button>

        <AnimatedSection className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            AI <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Business Automation</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your business with intelligent automation solutions.
          </p>
        </AnimatedSection>

        {/* Why Businesses Are Adopting AI Business Automation */}
        <AnimatedSection className="mb-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Businesses Are Adopting <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">AI Automation</span>
          </h2>
          
          {/* Desktop View - Grid Layout */}
          <div className={`${isMobile ? 'hidden' : 'grid'} md:grid-cols-2 gap-6`}>
            {cards.map((card, index) => (
              <div key={index} className="bg-purple-900/20 border border-purple-900/50 rounded-xl p-6">
                <div className="bg-purple-900/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-gray-300 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
          
          {/* Mobile View - Carousel */}
          <div className={`${isMobile ? 'block' : 'hidden'} relative`}>
            <div 
              ref={carouselRef}
              className="overflow-hidden"
            >
              <div 
                className="flex transition-transform duration-300 ease-out" 
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {cards.map((card, index) => (
                  <div 
                    key={index} 
                    className="min-w-full bg-purple-900/20 border border-purple-900/50 rounded-xl p-6"
                  >
                    <div className="bg-purple-900/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                      {card.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                    <p className="text-gray-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation Controls - Exact Match to Reference */}
            <div className="flex justify-center items-center mt-8 gap-6">
              <button 
                onClick={prevSlide}
                className="bg-purple-900/90 rounded-full w-12 h-12 flex items-center justify-center text-white shadow-md"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              {/* Dots Indicator */}
              <div className="flex justify-center gap-3">
                {cards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 w-2 rounded-full transition-all ${
                      currentSlide === index ? 'bg-fuchsia-500' : 'bg-gray-500'
                    }`}
                  />
                ))}
              </div>
              
              <button 
                onClick={nextSlide}
                className="bg-purple-900/90 rounded-full w-12 h-12 flex items-center justify-center text-white shadow-md"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Service Image Section */}
        <AnimatedSection className="mb-20">
          <div className="relative h-[400px] w-full rounded-xl overflow-hidden">
            <img 
              src="auto.png"
              alt="Business Automation Service"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Intelligent Business Automation</h3>
              <p className="text-gray-200">Streamlining operations with AI-powered workflow automation</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Madhwa Infotech Introduction Section - Now left-aligned on mobile */}
        <AnimatedSection className="mb-20 p-8 rounded-xl bg-gradient-to-b from-purple-900/30 to-transparent border border-purple-900/50">
          <h2 className="text-3xl font-bold text-center mb-8">
            The Future of <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Business Automation</span>
          </h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            At <strong>Madhwa Infotech</strong>, we specialize in AI-powered automation solutions that optimize workflows, reduce costs, and enhance business efficiency. Whether it's streamlining operations, automating customer interactions, or enhancing decision-making, our solutions help businesses work smarter and scale faster.
          </p>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            Our intelligent automation tools are designed for businesses of all sizes, ensuring seamless integration and long-term efficiency. By leveraging AI, we help organizations eliminate inefficiencies, improve accuracy, and unlock new growth opportunities.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            The future of business is automation, and at <strong>Madhwa Infotech</strong>, we're committed to helping you stay ahead in this evolving landscape. <strong>Let's transform your business with AI automation!</strong>
          </p>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default BusinessAutomationService;