import React from 'react';
import { Helmet } from 'react-helmet';
import SupportSection from '@/components/SupportSection';

const SupportPage = () => {
  return (
    <>
      <Helmet>
        <title>Support Creative Dreams - Talent Connect</title>
        <meta name="description" content="Your support transforms lives. Make a donation to empower artists and help them pursue their passion through Talent Connect." />
      </Helmet>
      <div className="pt-20">
        <SupportSection />
      </div>
    </>
  );
};

export default SupportPage;