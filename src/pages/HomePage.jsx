import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ArtistProfiles from '@/components/ArtistProfiles';
import AchievementsHub from '@/components/AchievementsHub';
import BoardMembers from '@/components/BoardMembers';
import SupportSection from '@/components/SupportSection';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Talent Connect - Connecting Talent to the World</title>
        <meta name="description" content="A premium platform celebrating artistic expression and connecting creative talent with opportunities worldwide. Discover, support, and engage with extraordinary artists." />
      </Helmet>
      <HeroSection />
      <AboutSection />
      <ArtistProfiles />
      <AchievementsHub />
      <BoardMembers />
      <SupportSection />
    </>
  );
};

export default HomePage;