import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Users, Trophy, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import ParticleBackground from '@/components/ParticleBackground';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const { toast } = useToast();

  const quotes = [
    "Art is the universal language of the soul",
    "Every artist was first an amateur",
    "Creativity takes courage to express",
    "Art enables us to find ourselves"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (section) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
          <img 
            className="w-full h-full object-cover opacity-30" 
            alt="Artists creating and performing in various mediums"
           src="https://images.unsplash.com/photo-1602349826279-003f43a93fd7" />
        </div>
        <div className="absolute inset-0 video-overlay"></div>
      </div>

      <ParticleBackground />

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 floating-animation"
        >
          <h1 className="font-display text-6xl md:text-8xl font-bold text-gradient mb-4">
            Talent Connect
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Primary Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-3xl md:text-5xl font-semibold mb-6 text-white"
        >
          Connecting Talent to the World
        </motion.h2>

        {/* Animated Quote */}
        <motion.div
          key={currentQuote}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-script text-xl md:text-2xl text-orange-300 italic">
            "{quotes[currentQuote]}"
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-12"
        >
          <Button asChild
            className="magnetic-hover ripple-effect bg-gradient-to-r from-orange-500 to-purple-500 hover:from-orange-600 hover:to-purple-600 text-white font-semibold px-8 py-4 text-lg rounded-full border-0"
          >
            <Link to="/artists">
              <Play className="w-5 h-5 mr-2" />
              Explore Now
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;