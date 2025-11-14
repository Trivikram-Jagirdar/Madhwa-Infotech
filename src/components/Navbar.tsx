import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuLink } from './ui/navigation-menu';
import { useNavigate, useLocation } from 'react-router-dom';

const navigationItems = [
  { title: 'Home', href: '#home' },
  { title: 'About Us', href: '#about' },
  { title: 'Our Services', href: '#services' },
  { title: 'Our Team', href: '#team' },
  { title: 'Testimonials', href: '#testimonials' },
  { title: 'Contact', href: '#contact', isContact: true },
  { 
    title: 'Follow Us', 
    href: '/social',
    isExternal: false,
    isFollow: true 
  }
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTabletMenuOpen, setIsTabletMenuOpen] = useState(false);

  const handleNavigation = (href: string, isExternal = false) => {
    setIsMenuOpen(false);
    setIsTabletMenuOpen(false);

    if (href.startsWith('/')) {
      navigate(href);
      window.scrollTo(0, 0); // Scroll to top for new pages
      return;
    }

    // If we're not on the home page and trying to navigate to a section
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const element = document.getElementById(href.replace('#', ''));
        if (element) {
          const navbarHeight = 80;
          const elementPosition = element.offsetTop - navbarHeight;
          window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
      return;
    }

    // If we're already on the home page
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  // Handle initial scroll to section if URL contains hash
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        const navbarHeight = 80;
        const elementPosition = element.offsetTop - navbarHeight;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [location]);

  // Close mobile and tablet menus when window resizes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && (isMenuOpen || isTabletMenuOpen)) {
        setIsMenuOpen(false);
        setIsTabletMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, isTabletMenuOpen]);

  return (
    <header className="w-full z-[100] fixed top-0 left-0 bg-black/50 backdrop-blur-lg border-b border-purple-900/50">
      <div className="container relative mx-auto md:min-h-20 min-h-16 flex items-center justify-between px-4 py-2 md:py-4">
        <button 
          onClick={handleLogoClick}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <img 
            src="logoo.png" // Replace with your actual hosted logo URL
            alt="Madhwa Infotech Logo"
            className="h-12 md:h-16 w-auto"
          />
        </button>
        
        {/* Desktop Navigation (Large screens only) */}
        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList className="gap-2">
            {navigationItems.map((item) => (
              <NavigationMenuItem key={item.title}>
                <NavigationMenuLink asChild>
                  <Button
                    variant={item.isContact || item.isFollow ? "default" : "ghost"}
                    size="lg"
                    onClick={() => handleNavigation(item.href, item.isExternal)}
                    className={
                      item.isContact 
                        ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-semibold"
                        : item.isFollow
                        ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white font-semibold"
                        : "text-white hover:text-fuchsia-500 hover:bg-purple-900/20 text-base"
                    }
                  >
                    {item.title}
                  </Button>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Navigation Button */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-lg border-b border-purple-900/50 pb-4">
          <div className="flex flex-col space-y-2 px-4">
            {navigationItems.map((item) => (
              <Button
                key={item.title}
                variant={item.isContact || item.isFollow ? "default" : "ghost"}
                size="lg"
                onClick={() => handleNavigation(item.href, item.isExternal)}
                className={
                  item.isContact 
                    ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-semibold w-full justify-start"
                    : item.isFollow
                    ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white font-semibold w-full justify-start"
                    : "text-white hover:text-fuchsia-500 hover:bg-purple-900/20 text-base w-full justify-start"
                }
              >
                {item.title}
              </Button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;