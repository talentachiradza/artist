import React from 'react';
import { Helmet } from 'react-helmet';
import AboutSection from '@/components/AboutSection';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Talent Connect</title>
        <meta name="description" content="Learn about Talent Connect's mission to empower creative minds and bridge the gap between extraordinary talent and global opportunities." />
      </Helmet>
      <div className="pt-20">
        <AboutSection />
      </div>
    </>
  );
};

export default AboutPage;