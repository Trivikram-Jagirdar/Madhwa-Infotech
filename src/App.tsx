import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { Footerdemo } from './components/ui/footer-section';
import Hero from './components/Hero';
import AboutSection from './components/sections/AboutSection';
import MissionVisionSection from './components/sections/MissionVisionSection';
import ServicesSection from './components/sections/ServicesSection';
import WhyChooseUsSection from './components/sections/WhyChooseUsSection';
import ConsultantsSection from './components/sections/ConsultantsSection';
import TeamSection from './components/sections/TeamSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import { Connect } from './components/sections/Connect';
import Contact from './components/sections/Contact';
import BlogSection from './components/sections/BlogSection';
import ChatbotService from './pages/services/ChatbotService';
import VoiceAssistantService from './pages/services/VoiceAssistantService';
import AutomationService from './pages/services/AutomationService';
import SocialMedia from './pages/SocialMedia';
import LegalPage from './pages/LegalPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';

function App() {
  const [showSanskrit, setShowSanskrit] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Only show Sanskrit text when at the top of the page (with a small threshold)
      const shouldShow = window.scrollY < 100;
      setShowSanskrit(shouldShow);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        {/* Sanskrit Text Banner */}
        <div 
          className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${
            showSanskrit ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 py-1.5">
            <div className="flex justify-center gap-20">
              <span className="text-[10px] text-fuchsia-700 font-semibold">॥ श्रीमन्मूलरामो विजयते ॥</span>
              <span className="text-[10px] text-fuchsia-700 font-semibold">॥ श्रीगुरुराजो विजयते ॥</span>
            </div>
          </div>
        </div>
        
        <Navbar />

        <Routes>
          <Route path="/" element={
            <main className="pt-20">
              <div id="home" className="bg-black">
                <Hero />
                <div id="about">
                  <AboutSection />
                  <MissionVisionSection />
                </div>
                <div id="services">
                  <ServicesSection />
                </div>
                <WhyChooseUsSection />
                <ConsultantsSection />
                <div id="team">
                  <TeamSection />
                </div>
                <div id="testimonials">
                  <TestimonialsSection />
                </div>
                <BlogSection />
                <Connect />
              </div>
              <Contact />
            </main>
          } />
          <Route path="/aichatbotdevelopment" element={<ChatbotService />} />
          <Route path="/aivoiceassistant" element={<VoiceAssistantService />} />
          <Route path="/businessautomation" element={<AutomationService />} />
          <Route path="/social" element={<SocialMedia />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        </Routes>
        <Footerdemo />
      </div>
    </Router>
  );
}

export default App;