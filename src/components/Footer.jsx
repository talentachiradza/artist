import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
  const { toast } = useToast();

  const footerLinks = {
    'About': [
      { name: 'Our Mission', path: '/about' },
      { name: 'Leadership Team', path: '/leadership' },
      { name: 'Success Stories', path: '/achievements' },
    ],
    'For Artists': [
      { name: 'Apply for Support', path: '/support' },
      { name: 'Artist Resources', path: '/artists' },
      { name: 'Community Guidelines', path: '/about' },
    ],
    'Support': [
      { name: 'Make a Donation', path: '/support' },
      { name: 'Monthly Giving', path: '/support' },
      { name: 'Corporate Partnerships', path: '/contact' },
    ],
    'Connect': [
      { name: 'Contact Us', path: '/contact' },
      { name: 'Artist Spotlights', path: '/artists' },
    ]
  };

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', color: 'hover:text-blue-400' },
    { icon: Twitter, name: 'Twitter', color: 'hover:text-sky-400' },
    { icon: Instagram, name: 'Instagram', color: 'hover:text-pink-400' },
    { icon: Youtube, name: 'YouTube', color: 'hover:text-red-400' }
  ];

  const handleSocialClick = (platform) => {
    toast({
      title: `📱 ${platform} page coming soon!`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  
  const handleLinkClick = (linkName) => {
    toast({
      title: `🔗 ${linkName} coming soon!`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900/50 to-slate-900 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <Link to="/" className="font-display text-3xl font-bold text-gradient">
                  Talent Connect
                </Link>
                <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-purple-500 mt-2 rounded-full"></div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Empowering creative minds and connecting talent to opportunities worldwide. 
                Together, we're building a vibrant ecosystem where art thrives and dreams become reality.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:hello@talentconnect.org" className="text-sm hover:text-orange-300">hello@talentconnect.org</a>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+15551234567" className="text-sm hover:text-orange-300">+1 (555) 123-4567</a>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">New York, NY 10001</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="font-semibold text-white mb-4 block">{category}</span>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-orange-300 transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-morphism rounded-2xl p-8 mb-12"
        >
          <div className="text-center mb-6">
            <span className="font-display text-2xl font-semibold text-white mb-2 block">
              Stay Connected
            </span>
            <p className="text-gray-300">
              Get the latest updates on artist achievements, upcoming events, and inspiring stories.
            </p>
          </div>
          
          <form onSubmit={(e) => { e.preventDefault(); handleLinkClick('Newsletter Signup'); }} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors duration-300"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-purple-500 hover:from-orange-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>© 2025 Talent Connect. Made with</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>for artists worldwide.</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <button
                  key={index}
                  onClick={() => handleSocialClick(social.name)}
                  className={`w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 text-gray-400 ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </button>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-gray-400 text-sm">
              <button
                onClick={() => handleLinkClick('Privacy Policy')}
                className="hover:text-orange-300 transition-colors duration-300"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleLinkClick('Terms of Service')}
                className="hover:text-orange-300 transition-colors duration-300"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;