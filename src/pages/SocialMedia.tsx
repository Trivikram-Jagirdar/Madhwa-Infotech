import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const SocialMedia = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/madhwainfotech?igsh=djZ1NzE4Mzk4aWN0',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      hoverColor: 'hover:from-pink-600 hover:to-purple-600',
      caption: 'Follow us on Instagram',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/madhwasoftech',
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      caption: 'Follow us on Facebook',
    },
    {
      name: 'X (Twitter)',
      icon: Twitter,
      url: 'https://x.com/madhwainfotech?s=21',
      color: 'bg-black',
      hoverColor: 'hover:bg-gray-800',
      caption: 'Follow us on X',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/company/madhwa-infotech/',
      color: 'bg-blue-700',
      hoverColor: 'hover:bg-blue-800',
      caption: 'Follow us on LinkedIn',
    },
  ];

  return (
    <div className="min-h-screen bg-black pt-32 px-4">
      <AnimatedSection className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">
          Follow Us For More <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Updates</span>
        </h1>
        <p className="text-xl text-gray-300 mb-12">
          Stay connected with us on social media for the latest updates, news, and insights.
        </p>
        
        {/* Grid with 2 cards per row on mobile and 4 cards per row on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                flex flex-col items-center justify-center p-6 
                rounded-xl border border-purple-900/50 
                bg-black bg-opacity-50
                transition-all duration-300 transform hover:scale-105
              `}
            >
              <div className={`${social.color} p-4 rounded-full mb-4 bg-opacity-90`}>
                <social.icon className="w-8 h-8" />
              </div>
              <span className="text-base font-medium text-center text-white">{social.caption}</span>
            </a>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
};

export default SocialMedia;