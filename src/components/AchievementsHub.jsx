import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Calendar, Play, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const AchievementsHub = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const { toast } = useToast();

  const filters = [
    { id: 'all', name: 'All Achievements' },
    { id: 'awards', name: 'Awards' },
    { id: 'exhibitions', name: 'Exhibitions' },
    { id: 'performances', name: 'Performances' },
    { id: 'collaborations', name: 'Collaborations' }
  ];

  const achievements = [
    {
      id: 1,
      type: 'awards',
      title: 'International Art Prize 2024',
      artist: 'Maya Chen',
      date: '2024-03-15',
      description: 'First place in contemporary painting category at the Global Arts Festival',
      image: 'Award ceremony with Maya Chen receiving golden trophy',
      category: 'Visual Arts',
      impact: 'Featured in 15+ international publications'
    },
    {
      id: 2,
      type: 'performances',
      title: 'Lincoln Center Debut',
      artist: 'Alex Rivera',
      date: '2024-02-28',
      description: 'Sold-out performance featuring original jazz fusion compositions',
      image: 'Alex Rivera performing on stage at Lincoln Center with full orchestra',
      category: 'Music',
      impact: '2,500+ audience members, standing ovation'
    },
    {
      id: 3,
      type: 'exhibitions',
      title: 'Tate Modern Solo Exhibition',
      artist: 'Isabella Santos',
      date: '2024-01-20',
      description: 'Three-month solo exhibition showcasing monumental sculptures',
      image: 'Gallery visitors admiring large bronze sculptures in modern museum space',
      category: 'Sculpture',
      impact: '50,000+ visitors in first month'
    },
    {
      id: 4,
      type: 'collaborations',
      title: 'Netflix Original Series',
      artist: 'David Kim',
      date: '2024-04-10',
      description: 'Lead animator for critically acclaimed animated series',
      image: 'Behind-the-scenes of animation studio with David Kim working on character designs',
      category: 'Digital Arts',
      impact: '#1 trending series globally'
    },
    {
      id: 5,
      type: 'performances',
      title: 'Royal Opera House',
      artist: 'Zara Okafor',
      date: '2024-03-05',
      description: 'Principal dancer in world premiere contemporary ballet',
      image: 'Zara Okafor in elegant dance pose on illuminated stage',
      category: 'Dance',
      impact: 'Critic\'s choice, 5-star reviews'
    },
    {
      id: 6,
      type: 'awards',
      title: 'Grammy Nomination',
      artist: 'Marcus Johnson',
      date: '2024-02-15',
      description: 'Nominated for Best Rap Album production',
      image: 'Marcus Johnson in professional recording studio with mixing equipment',
      category: 'Music Production',
      impact: 'Album reached #3 on Billboard'
    }
  ];

  const filteredAchievements = selectedFilter === 'all' 
    ? achievements 
    : achievements.filter(achievement => achievement.type === selectedFilter);

  const handleAchievementClick = (title) => {
    toast({
      title: `🏆 ${title} details coming soon!`,
      description: "Individual achievement pages are a great next step. You can request this feature in your next prompt! 🚀"
    });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-slate-900/50">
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
            Achievements & Success Stories
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Celebrating the remarkable accomplishments of our talented community. 
            Every achievement represents dedication, creativity, and the pursuit of excellence.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <Button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              variant={selectedFilter === filter.id ? "default" : "outline"}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                selectedFilter === filter.id
                  ? 'bg-gradient-to-r from-orange-500 to-purple-500 text-white border-0'
                  : 'glass-morphism text-white hover:bg-white/20'
              }`}
            >
              {filter.name}
            </Button>
          ))}
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full timeline-line rounded-full hidden lg:block"></div>

          {/* Achievement Cards */}
          <div className="space-y-12">
            {filteredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex-col lg:gap-12 gap-6`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 timeline-dot rounded-full z-10 hidden lg:block"></div>

                {/* Achievement Card */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div 
                    className="card-hover glass-morphism rounded-2xl overflow-hidden cursor-pointer group"
                    onClick={() => handleAchievementClick(achievement.title)}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        alt={achievement.image} src="https://images.unsplash.com/photo-1697865706223-bda7538d2556" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-purple-500 rounded-full px-3 py-1">
                        <span className="text-white text-sm font-semibold">{achievement.category}</span>
                      </div>

                      {/* Play/View Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <ExternalLink className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Trophy className="w-5 h-5 text-yellow-400" />
                          <span className="text-sm text-gray-400 flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(achievement.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-white mb-2">
                        {achievement.title}
                      </h3>
                      
                      <p className="text-orange-300 font-medium mb-3">{achievement.artist}</p>
                      
                      <p className="text-gray-300 text-sm mb-4">{achievement.description}</p>

                      {/* Impact Metric */}
                      <div className="achievement-badge bg-gradient-to-r from-purple-500/20 to-orange-500/20 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center space-x-2">
                          <Star className="w-4 h-4 text-yellow-400" />
                          <span className="text-sm text-gray-300">{achievement.impact}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer for timeline */}
                <div className="w-full lg:w-5/12 hidden lg:block"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button asChild
            className="magnetic-hover bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-8 py-3 rounded-full border-0"
          >
            <Link to="/achievements">View All Achievements</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsHub;