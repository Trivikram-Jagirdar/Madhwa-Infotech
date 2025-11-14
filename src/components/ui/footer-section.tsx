"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Facebook, Instagram, Linkedin, Send, Twitter } from "lucide-react"
import { useNavigate } from "react-router-dom"

function Footerdemo() {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1));
      if (element) {
        const navbarHeight = 64;
        const elementPosition = element.offsetTop - navbarHeight;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="relative border-t border-purple-900 bg-black text-white">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        {/* Desktop view for larger screens */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-6 text-gray-400">
              Join our newsletter for the latest updates and exclusive offers.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 bg-purple-900/20 border-purple-900 text-white placeholder:text-gray-400"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-fuchsia-500 text-white transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              <button onClick={() => handleNavigation('#home')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Home
              </button>
              <button onClick={() => handleNavigation('#about')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                About Us
              </button>
              <button onClick={() => handleNavigation('#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Services
              </button>
              <button onClick={() => handleNavigation('#team')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Our Team
              </button>
              <button onClick={() => handleNavigation('#contact')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Contact
              </button>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">What We Offer</h3>
            <nav className="space-y-2 text-sm">
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI Driven Development Solutions
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI Data Analytics & Insights
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI Business Automation
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI for Marketing & Sales
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Video & Creative Solutions
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Conversational AI Solutions
              </button>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://facebook.com/madhwasoftech" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                        <Facebook className="h-4 w-4" />
                        <span className="sr-only">Facebook</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Facebook</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://x.com/madhwainfotech?s=21" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                        <Twitter className="h-4 w-4" />
                        <span className="sr-only">Twitter</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Twitter</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://www.instagram.com/madhwainfotech?igsh=djZ1NzE4Mzk4aWN0" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                        <Instagram className="h-4 w-4" />
                        <span className="sr-only">Instagram</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://www.linkedin.com/company/madhwa-infotech/" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                        <Linkedin className="h-4 w-4" />
                        <span className="sr-only">LinkedIn</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect with us on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>

        {/* Mobile view */}
        <div className="md:hidden space-y-8">
          {/* Stay Connected section */}
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-4 text-gray-400">
              Join our newsletter for the latest updates and exclusive offers.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 bg-purple-900/20 border-purple-900 text-white placeholder:text-gray-400"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-fuchsia-500 text-white transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
          </div>
          
          {/* Quick Links and What We Offer in two boxes */}
          <div className="flex justify-between">
            {/* Quick Links box */}
            <div className="w-1/2 pr-2">
              <h3 className="mb-3 text-lg font-semibold">Quick Links</h3>
              <nav className="space-y-2 text-sm">
                <button onClick={() => handleNavigation('#home')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                  Home
                </button>
                <button onClick={() => handleNavigation('#about')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                  About Us
                </button>
                <button onClick={() => handleNavigation('#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                  Services
                </button>
                <button onClick={() => handleNavigation('#team')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                  Our Team
                </button>
                <button onClick={() => handleNavigation('#contact')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                  Contact
                </button>
              </nav>
            </div>
            
            {/* What We Offer box */}
            <div className="w-1/2 pl-2 text-right">
              <h3 className="mb-3 text-lg font-semibold">What We Offer</h3>
              <nav className="space-y-2 text-sm">
                <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI Driven Development
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI Data Analytics & Insights
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI Business Automation
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                AI for Marketing & Sales
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Video & Creative Solutions
              </button>
              <button onClick={() => handleNavigation('/#services')} className="block text-gray-400 transition-colors hover:text-fuchsia-500">
                Conversational AI Solutions
              </button>
              </nav>
            </div>
          </div>
          
          {/* Follow Us - Center aligned with larger icons */}
          <div className="pt-0">
            <h3 className="mb-5 text-lg font-semibold text-center">Follow Us</h3>
            <div className="flex justify-center space-x-6">
              <a href="https://facebook.com/madhwasoftech" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                  <Facebook className="h-6 w-6" />
                  <span className="sr-only">Facebook</span>
                </Button>
              </a>
              <a href="https://x.com/madhwainfotech?s=21" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                  <Twitter className="h-6 w-6" />
                  <span className="sr-only">Twitter</span>
                </Button>
              </a>
              <a href="https://www.instagram.com/madhwainfotech?igsh=djZ1NzE4Mzk4aWN0" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                  <Instagram className="h-6 w-6" />
                  <span className="sr-only">Instagram</span>
                </Button>
              </a>
              <a href="https://www.linkedin.com/company/madhwa-infotech/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-purple-900 bg-purple-900/20 text-white hover:text-fuchsia-500">
                  <Linkedin className="h-6 w-6" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </a>
            </div>
          </div>

          {/* Divider line */}
          <div className="border-t border-purple-900 pt-0"></div>
        </div>

        {/* Footer bottom section - same for both mobile and desktop */}
        <div className="mt-0 md:mt-12 flex flex-col items-center justify-between gap-4 pt-2 text-center md:flex-row">
          <div className="flex flex-col gap-2 md:text-left">
            <p className="text-sm text-gray-400">
              <span className="font-semibold">GST No:</span> 29CDKPT1338K1ZY
            </p>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Madhwa Infotech. All rights reserved.
            </p>
          </div>
          <nav className="flex gap-4 text-sm">
            <button onClick={() => handleNavigation('/legal?section=privacy')} className="text-gray-400 transition-colors hover:text-fuchsia-500">
              Privacy Policy
            </button>
            <button onClick={() => handleNavigation('/legal?section=terms')} className="text-gray-400 transition-colors hover:text-fuchsia-500">
              Terms of Service
            </button>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export { Footerdemo }