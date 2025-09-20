import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, DollarSign, Users, Target, CreditCard, Shield, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const SupportSection = () => {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const { toast } = useToast();

  const donationAmounts = [25, 50, 100, 250, 500];
  const currentGoal = 150000;
  const currentRaised = 87500;
  const progressPercentage = (currentRaised / currentGoal) * 100;

  const impactStats = [
    { icon: Users, value: '2,500+', label: 'Artists Supported' },
    { icon: Target, value: '85%', label: 'Success Rate' },
    { icon: DollarSign, value: '$2.1M', label: 'Total Raised' },
    { icon: Heart, value: '15K+', label: 'Supporters' }
  ];

  const successStories = [
    {
      name: 'Elena Rodriguez',
      story: 'Launched her first gallery exhibition',
      amount: '$5,000',
      image: 'Elena Rodriguez standing proudly next to her paintings in a modern gallery'
    },
    {
      name: 'Marcus Williams',
      story: 'Recorded debut album in professional studio',
      amount: '$8,500',
      image: 'Marcus Williams in recording studio with professional equipment and instruments'
    },
    {
      name: 'Yuki Tanaka',
      story: 'Opened community art center in Tokyo',
      amount: '$12,000',
      image: 'Yuki Tanaka teaching children art in bright, colorful community center'
    }
  ];

  const recentSupporters = [
    'Anonymous Supporter', 'Sarah M.', 'David K.', 'Maria G.', 'Alex R.'
  ];

  const handleDonationClick = () => {
    const amount = customAmount || selectedAmount;
    toast({
      title: `💝 Thank you for your $${amount} donation!`,
      description: "We're integrating Stripe for payments. You can request this feature next to complete the process! 🚀"
    });
  };

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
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
            Support Creative Dreams
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Your support transforms lives and empowers artists to pursue their passion. 
            Every contribution, no matter the size, makes a meaningful difference in someone's creative journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Donation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-morphism rounded-2xl p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-white mb-6 text-center">
              Make a Donation
            </h3>

            {/* Current Campaign Progress */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 text-sm">Current Campaign</span>
                <span className="text-white font-semibold">${currentRaised.toLocaleString()} / ${currentGoal.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="donation-progress h-full"
                ></motion.div>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                {Math.round(progressPercentage)}% funded • {Math.ceil((currentGoal - currentRaised) / 100)} supporters needed
              </p>
            </div>

            {/* Donation Amount Selection */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-3">Select Amount</label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {donationAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleAmountSelect(amount)}
                    className={`p-3 rounded-lg border transition-all duration-300 ${
                      selectedAmount === amount && !customAmount
                        ? 'bg-gradient-to-r from-orange-500 to-purple-500 border-transparent text-white'
                        : 'border-gray-600 text-gray-300 hover:border-gray-500 hover:bg-white/5'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors duration-300"
                />
              </div>
            </div>

            {/* Payment Method Icons */}
            <div className="mb-6">
              <p className="text-gray-400 text-sm mb-3 flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Secure payment powered by Stripe
              </p>
              <div className="flex space-x-4">
                <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-gray-400" />
                </div>
                <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-xs text-gray-400 font-bold">
                  VISA
                </div>
                <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-xs text-gray-400 font-bold">
                  MC
                </div>
                <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-xs text-gray-400 font-bold">
                  AMEX
                </div>
              </div>
            </div>

            {/* Donate Button */}
            <Button
              onClick={handleDonationClick}
              className="w-full magnetic-hover ripple-effect bg-gradient-to-r from-orange-500 to-purple-500 hover:from-orange-600 hover:to-purple-600 text-white font-semibold py-4 text-lg rounded-full border-0"
            >
              <Heart className="w-5 h-5 mr-2" />
              Donate ${customAmount || selectedAmount}
            </Button>

            <p className="text-gray-400 text-xs text-center mt-4">
              Your donation is tax-deductible. You'll receive a receipt via email.
            </p>
          </motion.div>

          {/* Right Side - Impact & Stories */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Impact Stats */}
            <div className="glass-morphism rounded-2xl p-6">
              <h3 className="font-display text-xl font-semibold text-white mb-6 text-center">
                Your Impact
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {impactStats.map((stat, index) => (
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
                    <div className="font-display text-xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Success Stories */}
            <div className="glass-morphism rounded-2xl p-6">
              <h3 className="font-display text-xl font-semibold text-white mb-6">
                Recent Success Stories
              </h3>
              <div className="space-y-4">
                {successStories.map((story, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg"
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <img 
                        class="w-full h-full object-cover" 
                        alt={story.image} src="https://images.unsplash.com/photo-1626447857058-2ba6a8868cb5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white text-sm">{story.name}</h4>
                      <p className="text-gray-300 text-xs">{story.story}</p>
                      <p className="text-orange-300 text-xs font-medium">Raised {story.amount}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Supporters */}
            <div className="glass-morphism rounded-2xl p-6">
              <h3 className="font-display text-xl font-semibold text-white mb-4">
                Recent Supporters
              </h3>
              <div className="space-y-2">
                {recentSupporters.map((supporter, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3 text-sm"
                  >
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-gray-300">{supporter}</span>
                    <span className="text-gray-500">just donated</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="font-display text-2xl font-semibold text-white mb-4">
            Every Contribution Matters
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you donate $5 or $500, you're investing in the future of creativity. 
            Join thousands of supporters who believe in the power of art to change the world.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild
              variant="outline"
              className="glass-morphism text-white hover:bg-white/20 border-white/20 rounded-full px-6"
            >
              <Link to="/about">Learn More About Our Mission</Link>
            </Button>
            <Button asChild
              className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white rounded-full px-6 border-0"
            >
              <Link to="/support">Become a Monthly Supporter</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SupportSection;