import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Globe, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  const sectionRef = useRef(null);

  const stats = [
    { icon: Users, value: '10,000+', label: 'Artists Connected' },
    { icon: Award, value: '500+', label: 'Success Stories' },
    { icon: Globe, value: '50+', label: 'Countries Reached' },
    { icon: Heart, value: '$2M+', label: 'Support Raised' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-transparent to-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Mission Statement */}
          <div className="scroll-reveal">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient mb-6">
                Empowering Creative Minds
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                We believe every artist deserves a platform to shine. Our mission is to bridge the gap between 
                extraordinary talent and global opportunities, creating a vibrant ecosystem where creativity thrives 
                and dreams become reality.
              </p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="font-display text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <Button asChild
                className="magnetic-hover bg-gradient-to-r from-orange-500 to-purple-500 hover:from-orange-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full border-0"
              >
                <Link to="/artists">Join Our Community</Link>
              </Button>
            </motion.div>
          </div>

          {/* Right Side - Dynamic Image Collage */}
          <div className="scroll-reveal">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="card-hover glass-morphism rounded-2xl p-4 h-48">
                    <img 
                      class="w-full h-full object-cover rounded-xl" 
                      alt="Artist painting a vibrant mural" src="https://images.unsplash.com/photo-1594688304471-1999cd9a4f45" />
                  </div>
                  <div className="card-hover glass-morphism rounded-2xl p-4 h-32">
                    <img 
                      class="w-full h-full object-cover rounded-xl" 
                      alt="Musician performing on stage" src="https://images.unsplash.com/photo-1465746763812-ecfb339b8fcf" />
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="card-hover glass-morphism rounded-2xl p-4 h-32">
                    <img 
                      class="w-full h-full object-cover rounded-xl" 
                      alt="Dancer in motion" src="https://images.unsplash.com/photo-1647803892340-51a44ed16505" />
                  </div>
                  <div className="card-hover glass-morphism rounded-2xl p-4 h-48">
                    <img 
                      class="w-full h-full object-cover rounded-xl" 
                      alt="Digital artist working on tablet" src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea" />
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-80 floating-animation"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-80 floating-animation" style={{ animationDelay: '2s' }}></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;