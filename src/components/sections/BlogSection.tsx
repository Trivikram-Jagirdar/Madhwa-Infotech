import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../AnimatedSection';
import { blogs } from '../../data/blogs';

const BlogSection = () => {
  // Get the 5 latest blogs
  const latestBlogs = blogs.slice(0, 5);

  // Mobile swipe state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const isDragging = useRef(false);

  // Check if screen is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle touch start
  const handleTouchStart = (e) => {
    if (!isMobile) return;
    startX.current = e.touches[0].pageX;
    scrollLeft.current = containerRef.current.scrollLeft;
    isDragging.current = true;
  };

  // Handle touch move
  const handleTouchMove = (e) => {
    if (!isMobile || !isDragging.current) return;
    e.preventDefault();
    const x = e.touches[0].pageX;
    const walk = (x - startX.current) * 2;
    containerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // Handle touch end
  const handleTouchEnd = () => {
    if (!isMobile) return;
    isDragging.current = false;
    
    // Snap to nearest card
    const container = containerRef.current;
    const cardWidth = container.offsetWidth * 0.85; // Card width + gap
    const scrollPosition = container.scrollLeft;
    const newIndex = Math.round(scrollPosition / cardWidth);
    
    setCurrentIndex(Math.min(Math.max(newIndex, 0), latestBlogs.length - 1));
    
    // Smooth scroll to the snapped position
    container.scrollTo({
      left: newIndex * cardWidth,
      behavior: 'smooth'
    });
  };

  // Handle navigation buttons
  const goToSlide = (index) => {
    if (!isMobile) return;
    setCurrentIndex(index);
    const container = containerRef.current;
    const cardWidth = container.offsetWidth * 0.85;
    container.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
  };

  const goToPrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : latestBlogs.length - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentIndex < latestBlogs.length - 1 ? currentIndex + 1 : 0;
    goToSlide(newIndex);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Blogs</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Stay updated with the latest insights, trends, and innovations in AI technology
          </p>
        </AnimatedSection>

        {/* Desktop Grid Layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {latestBlogs.map((blog, index) => (
            <AnimatedSection
              key={blog.id}
              delay={index * 0.1}
              className="group"
            >
              <div className="bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 rounded-xl overflow-hidden hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
                <div className="relative overflow-hidden">
                  <img
                    src={blog.image}
                    alt={`${blog.title} - Madhwa Infotech AI Solutions`}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="h-4 w-4 text-fuchsia-500" />
                    <span className="text-sm text-gray-400">
                      {new Date(blog.publishDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                    <span className="text-sm text-fuchsia-500 bg-fuchsia-500/10 px-2 py-1 rounded-full">
                      {blog.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-fuchsia-500 transition-colors duration-300">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-4 line-clamp-3">
                    {blog.description}
                  </p>
                  
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-fuchsia-500 hover:text-fuchsia-400 font-medium transition-colors duration-300"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Mobile Swipe Layout */}
        <div className="md:hidden mb-12">
          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={goToPrev}
              className="p-2 bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/30 rounded-full text-white transition-all duration-200"
              aria-label="Previous blog"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex gap-2">
              {latestBlogs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentIndex 
                      ? 'bg-fuchsia-500 w-6' 
                      : 'bg-purple-500/50'
                  }`}
                  aria-label={`Go to blog ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-2 bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/30 rounded-full text-white transition-all duration-200"
              aria-label="Next blog"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Swipeable Container */}
          <div
            ref={containerRef}
            className="overflow-x-auto scrollbar-hide"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitScrollbar: { display: 'none' }
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="flex gap-4 pb-4" style={{ width: `${latestBlogs.length * 85}vw` }}>
              {latestBlogs.map((blog, index) => (
                <div
                  key={blog.id}
                  className="flex-shrink-0 w-[80vw] group"
                  style={{ minWidth: '80vw' }}
                >
                  <div className="bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 rounded-xl overflow-hidden hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
                    <div className="relative overflow-hidden">
                      <img
                        src={blog.image}
                        alt={`${blog.title} - Madhwa Infotech AI Solutions`}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="h-4 w-4 text-fuchsia-500" />
                        <span className="text-sm text-gray-400">
                          {new Date(blog.publishDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                        <span className="text-sm text-fuchsia-500 bg-fuchsia-500/10 px-2 py-1 rounded-full">
                          {blog.category}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-fuchsia-500 transition-colors duration-300">
                        {blog.title}
                      </h3>
                      
                      <p className="text-gray-300 mb-4 line-clamp-3">
                        {blog.description}
                      </p>
                      
                      <Link
                        to={`/blogs/${blog.slug}`}
                        className="inline-flex items-center gap-2 text-fuchsia-500 hover:text-fuchsia-400 font-medium transition-colors duration-300"
                      >
                        Read More
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AnimatedSection className="text-center">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            View All Blogs
            <ArrowRight className="h-5 w-5" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default BlogSection;