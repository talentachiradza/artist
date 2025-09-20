import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const BoardMembers = () => {
  const { toast } = useToast();

  const boardMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Mitchell',
      role: 'Chairperson',
      expertise: 'Arts Education & Policy',
      bio: 'Former Director of the National Arts Council with 20+ years in arts advocacy',
      achievements: ['PhD in Arts Administration', 'UNESCO Arts Ambassador', 'Published Author'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      name: 'James Rodriguez',
      role: 'Vice Chair',
      expertise: 'Technology & Innovation',
      bio: 'Tech entrepreneur and angel investor focused on creative technology platforms',
      achievements: ['Founded 3 successful startups', 'Forbes 40 Under 40', 'MIT Alumni'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 3,
      name: 'Maria Gonzalez',
      role: 'Treasurer',
      expertise: 'Financial Management',
      bio: 'Former CFO of major entertainment companies with expertise in creative financing',
      achievements: ['CPA Certified', '15+ years in entertainment finance', 'Board of 5 nonprofits'],
      color: 'from-emerald-500 to-teal-500'
    },
    {
      id: 4,
      name: 'Prof. David Chen',
      role: 'Secretary',
      expertise: 'Cultural Studies',
      bio: 'Renowned academic and curator specializing in contemporary global art movements',
      achievements: ['Harvard Professor', 'Guggenheim Fellow', 'Published 12 books'],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      name: 'Aisha Patel',
      role: 'Marketing Director',
      expertise: 'Digital Strategy',
      bio: 'Award-winning marketing strategist with focus on artist brand development',
      achievements: ['Cannes Lions Winner', 'TEDx Speaker', 'Marketing Week Top 100'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 6,
      name: 'Robert Thompson',
      role: 'Legal Advisor',
      expertise: 'Entertainment Law',
      bio: 'Entertainment lawyer representing high-profile artists and creative organizations',
      achievements: ['Harvard Law JD', '25+ years experience', 'Top 100 Entertainment Lawyers'],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const handleMemberClick = (memberName) => {
    toast({
      title: `👤 ${memberName}'s full profile coming soon!`,
      description: "Individual leadership pages are a great next step. You can request this feature in your next prompt! 🚀"
    });
  };

  const handleSocialClick = (platform, memberName) => {
    toast({
      title: `🔗 ${platform} connection for ${memberName} coming soon!`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-900/50 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient mb-6">
            Leadership Team
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Meet the visionary leaders driving our mission forward. Our diverse board brings together 
            expertise from arts, technology, business, and academia to support creative talent worldwide.
          </p>
        </motion.div>

        {/* Board Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boardMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-hover glass-morphism rounded-2xl overflow-hidden group cursor-pointer"
              onClick={() => handleMemberClick(member.name)}
            >
              {/* Profile Image with Hexagonal Clip */}
              <div className="relative p-8 pb-4">
                <div className="relative mx-auto w-32 h-32 mb-4">
                  <div className={`hexagon w-full h-full bg-gradient-to-br ${member.color} p-1`}>
                    <div className="hexagon w-full h-full bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img 
                        class="w-full h-full object-cover" 
                        alt={`${member.name} - ${member.role}`} src="https://images.unsplash.com/photo-1640337526868-25a76e905024" />
                    </div>
                  </div>
                  
                  {/* Role Badge */}
                  <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r ${member.color} rounded-full px-4 py-1`}>
                    <span className="text-white text-xs font-semibold">{member.role}</span>
                  </div>
                </div>
              </div>

              {/* Member Info */}
              <div className="px-6 pb-6">
                <h3 className="font-display text-xl font-semibold text-white text-center mb-2">
                  {member.name}
                </h3>
                
                <p className="text-orange-300 font-medium text-center mb-3">{member.expertise}</p>
                
                <p className="text-gray-300 text-sm text-center mb-4 line-clamp-3">{member.bio}</p>

                {/* Achievements */}
                <div className="space-y-2 mb-6">
                  {member.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-center space-x-2">
                      <div className={`w-2 h-2 bg-gradient-to-r ${member.color} rounded-full`}></div>
                      <span className="text-gray-400 text-xs">{achievement}</span>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSocialClick('LinkedIn', member.name);
                    }}
                    className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <Linkedin className="w-4 h-4 text-gray-400 hover:text-white" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSocialClick('Twitter', member.name);
                    }}
                    className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <Twitter className="w-4 h-4 text-gray-400 hover:text-white" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSocialClick('Email', member.name);
                    }}
                    className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <Mail className="w-4 h-4 text-gray-400 hover:text-white" />
                  </button>
                </div>

                {/* View Profile Button */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="sm"
                    className={`w-full bg-gradient-to-r ${member.color} hover:opacity-90 text-white border-0 rounded-full`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMemberClick(member.name);
                    }}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Full Profile
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Advisory Board Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="font-display text-2xl font-semibold text-white mb-4">
            Advisory Board
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Our advisory board includes industry leaders, successful artists, and cultural ambassadors 
            who provide strategic guidance and mentorship to our community.
          </p>
          
          <Button asChild
            className="magnetic-hover bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-8 py-3 rounded-full border-0"
          >
            <Link to="/leadership">Meet Our Advisors</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BoardMembers;