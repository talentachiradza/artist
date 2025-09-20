import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = ({ isHomePage }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    scrolled || !isHomePage
      ? 'bg-slate-900/80 backdrop-blur-lg shadow-lg'
      : 'bg-transparent'
  }`;

  return (
    <header className={headerClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="font-display text-2xl font-bold text-gradient">
              Talent Connect
            </Link>
          </div>

          {/* Donate Button */}
          <div className="flex items-center">
            <Button asChild className="magnetic-hover bg-gradient-to-r from-orange-500 to-purple-500 hover:from-orange-600 hover:to-purple-600 text-white font-semibold px-4 sm:px-6 py-2 rounded-full border-0">
              <Link to="/support">
                <Heart className="w-4 h-4 md:mr-2" />
                <span className="hidden md:inline">Donate</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;