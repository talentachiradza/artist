import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Play, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const ArtistProfiles = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toast } = useToast();

  const categories = [
    { id: 'all', name: 'All Artists' },
    { id: 'visual', name: 'Visual Arts' },
    { id: 'music', name: 'Music' },
    { id: 'dance', name: 'Dance' },
    { id: 'digital', name: 'Digital Arts' }
  ];

  const artists = [
    {
      id: 1,
      name: 'Maya Chen',
      category: 'visual',
      specialty: 'Contemporary Painting',
      location: 'San Francisco, CA',
      rating: 4.9,
      followers: '12.5K',
      bio: 'Exploring the intersection of traditional techniques and modern themes',
      tags: ['Abstract', 'Acrylic', 'Large Scale'],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 2,
      name: 'Alex Rivera',
      category: 'music',
      specialty: 'Jazz Fusion',
      location: 'New York, NY',
      rating: 4.8,
      followers: '8.2K',
      bio: 'Blending traditional jazz with electronic elements',
      tags: ['Jazz', 'Electronic', 'Composition'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 3,
      name: 'Zara Okafor',
      category: 'dance',
      specialty: 'Contemporary Dance',
      location: 'London, UK',
      rating: 4.9,
      followers: '15.3K',
      bio: 'Storytelling through movement and expression',
      tags: ['Contemporary', 'Choreography', 'Performance'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 4,
      name: 'David Kim',
      category: 'digital',
      specialty: '3D Animation',
      location: 'Seoul, South Korea',
      rating: 4.7,
      followers: '22.1K',
      bio: 'Creating immersive digital worlds and characters',
      tags: ['3D', 'Animation', 'VFX'],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      id: 5,
      name: 'Isabella Santos',
      category: 'visual',
      specialty: 'Sculpture',
      location: 'Barcelona, Spain',
      rating: 4.8,
      followers: '9.7K',
      bio: 'Transforming raw materials into emotional experiences',
      tags: ['Sculpture', 'Bronze', 'Public Art'],
      color: 'from-emerald-500 to-teal-500'
    },
    {
      id: 6,
      name: 'Marcus Johnson',
      category: 'music',
      specialty: 'Hip-Hop Producer',
      location: 'Atlanta, GA',
      rating: 4.9,
      followers: '18.9K',
      bio: 'Crafting beats that move hearts and minds',
      tags: ['Hip-Hop', 'Production', 'Beats'],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const filteredArtists = selectedCategory === 'all' 
    ? artists 
    : artists.filter(artist => artist.category === selectedCategory);

  const handleArtistClick = (artistName) => {
    toast({
      title: `🎨 ${artistName}'s full profile coming soon!`,
      description: "Individual artist pages are a great next step. You can request this feature in your next prompt! 🚀"
    });
  };

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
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
            Featured Artists
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Discover extraordinary talent from around the world. Each artist brings their unique vision 
            and passion to create something truly remarkable.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-purple-500 text-white border-0'
                  : 'glass-morphism text-white hover:bg-white/20'
              }`}
            >
              {category.name}
            </Button>
          ))}
        </motion.div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArtists.map((artist, index) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="profile-card glass-morphism rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => handleArtistClick(artist.name)}
            >
              {/* Artist Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  alt={`${artist.name} - ${artist.specialty} artist`} src="https://images.unsplash.com/photo-1621338935769-446f37933637" />
                <div className={`absolute inset-0 bg-gradient-to-t ${artist.color} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-white text-sm font-semibold">{artist.rating}</span>
                </div>
              </div>

              {/* Artist Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white mb-1">{artist.name}</h3>
                    <p className="text-orange-300 font-medium">{artist.specialty}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                </div>

                <div className="flex items-center text-gray-400 text-sm mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  {artist.location}
                </div>

                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{artist.bio}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {artist.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-400">
                    <span className="font-semibold text-white">{artist.followers}</span> followers
                  </div>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-orange-500 to-purple-500 hover:from-orange-600 hover:to-purple-600 text-white border-0 rounded-full px-4"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleArtistClick(artist.name);
                    }}
                  >
                    View Profile
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button asChild
            className="magnetic-hover bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-8 py-3 rounded-full border-0"
          >
            <Link to="/artists">Discover More Artists</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ArtistProfiles;