import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, ArrowRight, Search, Brain } from 'lucide-react';

interface LandingPageProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonIcon?: React.ReactNode;
  brandColor?: string;
  accentColor?: string;
  showMockups?: boolean;
  logoComponent?: React.ReactNode;
}

export function HeroSection({
  title = "Your Successful AI Strategy!",
  description = "At Madhwa Infotech, we empower businesses to evolve intelligently with custom AI-driven solutions. By deeply analyzing workflows, we identify opportunities that enhance efficiency and spark innovation.",
  primaryButtonText = "Get Started",
  primaryButtonIcon = <Brain size={20} />,
  brandColor = "purple",
  accentColor = "fuchsia",
  showMockups = true,
  logoComponent
}: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black p-4 md:p-6 lg:p-8 flex flex-col-reverse lg:flex-row gap-20 place-items-center">
      

      {/* Right Side - Product Mockups */}
      {showMockups && (
        <div className="relative max-w-md mx-auto mt-8 group">
          {/* Desktop Application Window */}
          <div className="max-sm:hidden relative bg-gray-900 rounded-2xl shadow-2xl border border-purple-900/50 overflow-hidden transform rotate-2 group-hover:rotate-1 transition-all duration-500">
            {/* Application Header */}
            <div className="bg-purple-900/50 px-6 py-4 border-b border-purple-900/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none">
                      <path d="M10 19l-7-7m0 0l7-7m-7 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none">
                      <path d="m14 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 max-w-md mx-6">
                  <div className="bg-gray-800 rounded-full px-4 py-2 text-sm text-gray-400 border border-purple-900/30">
                    <Search size={14} className="inline" /> AI Chat Assistant
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-900/50 rounded-lg flex items-center justify-center">
                    <span className="text-fuchsia-400 font-bold text-xs">🤖</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Content */}
            <div className="p-8 bg-gray-900 min-h-[320px]">
              <div className="flex items-center space-x-4 mb-8">
                {logoComponent || (
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">
                      M
                    </span>
                  </div>
                )}
                <span className="font-semibold text-white text-lg">Madhwa AI</span>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-gray-400 font-medium">AI Services</h3>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 w-3/4 rounded-full"></div>
                  </div>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-6 gap-4">
                  {[
                    { name: 'Chatbots', color: 'bg-blue-500', icon: '💬' },
                    { name: 'Voice AI', color: 'bg-green-500', icon: '🎤' },
                    { name: 'Analytics', color: 'bg-purple-500', icon: '📊' },
                    { name: 'Automation', color: 'bg-orange-500', icon: '⚡' },
                    { name: 'Data AI', color: 'bg-red-500', icon: '🧠' },
                    { name: 'More', color: 'bg-gray-600', icon: '+' }
                  ].map((item, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2 group/item cursor-pointer">
                      <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center shadow-md group-hover/item:scale-110 transition-transform duration-200`}>
                        <span className="text-white font-bold text-sm">{item.icon}</span>
                      </div>
                      <span className="text-xs text-gray-400 text-center font-medium">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stacked Windows Behind */}
          <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl shadow-xl transform rotate-6 group-hover:rotate-3 transition-all duration-500 -z-10"></div>
          <div className="absolute -top-8 -left-8 w-full h-full bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl shadow-xl transform rotate-12 group-hover:rotate-6 transition-all duration-500 -z-20"></div>

          {/* Mobile App Mockup - Enhanced hover effects */}
          <div className="absolute -bottom-4 -right-24 md:-bottom-12 md:-right-12 w-56 h-[28rem] md:w-44 md:h-80 bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl transform -rotate-12 group-hover:-rotate-6 group-hover:translate-x-8 group-hover:translate-y-4 group-hover:scale-105 transition-all duration-500 ease-out">
            <div className="w-full h-full bg-gray-900 rounded-[2rem] overflow-hidden border border-purple-900/30">
              {/* Phone Header */}
              <div className="bg-purple-900/30 px-6 py-3 flex justify-between items-center text-xs border-b border-purple-900/30">
                <span className="font-semibold text-white">9:41</span>
                <div className="flex items-center space-x-1">
                  <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                  <span className="text-gray-400 font-medium">100%</span>
                </div>
              </div>

              {/* Phone Content */}
              <div className="p-4 space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-xl shadow-md"></div>
                  <span className="text-sm font-semibold text-white">Madhwa AI</span>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="aspect-square bg-purple-900/20 rounded-xl hover:bg-purple-900/40 transition-colors cursor-pointer border border-purple-900/30"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Optional: Add floating elements for extra visual appeal */}
          <div className="absolute -top-12 -right-8 w-6 h-6 bg-fuchsia-500/30 rounded-full group-hover:scale-150 group-hover:bg-fuchsia-500/50 transition-all duration-700 delay-100"></div>
          <div className="absolute -bottom-8 -left-12 w-4 h-4 bg-purple-500/30 rounded-full group-hover:scale-125 group-hover:bg-purple-500/50 transition-all duration-700 delay-200"></div>
          <div className="absolute top-1/2 -left-16 w-3 h-3 bg-blue-500/30 rounded-full group-hover:scale-200 group-hover:bg-blue-500/50 transition-all duration-700 delay-300"></div>
        </div>
      )}
    </div>
  );
}