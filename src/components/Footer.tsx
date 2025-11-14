import React from 'react';
import { Brain, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 64;
      const elementPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLegalClick = (section: string) => {
    navigate(`/legal?section=${section}`);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-black border-t border-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-fuchsia-500" />
              <span className="text-white font-bold text-xl">Madhwa Infotech</span>
            </Link>
            <p className="text-gray-400">
              Empowering businesses with AI-driven automation and innovative solutions.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/madhwainfotech/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://facebook.com/madhwasoftech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://twitter.com/madhwasoftech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com/company/madhwasoftech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-fuchsia-500 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-fuchsia-500 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-fuchsia-500 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('team')}
                  className="text-gray-400 hover:text-fuchsia-500 transition-colors"
                >
                  Our Team
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services/chatbot" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                  AI Chatbot Development
                </Link>
              </li>
              <li>
                <Link to="/services/voice-assistant" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                  AI Voice Assistant
                </Link>
              </li>
              <li>
                <Link to="/services/automation" className="text-gray-400 hover:text-fuchsia-500 transition-colors">
                  Business Automation
                </Link>
              </li>
            </ul>
          </div>

        <div className="mt-8 pt-8 border-t border-purple-900">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 sm:mb-0">
              © {new Date().getFullYear()} Madhwa Infotech Limited. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => handleLegalClick('privacy')}
                className="text-gray-400 hover:text-fuchsia-500 transition-colors"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleLegalClick('terms')}
                className="text-gray-400 hover:text-fuchsia-500 transition-colors"
              >
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;