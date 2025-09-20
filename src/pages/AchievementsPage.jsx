import React from 'react';
import { Helmet } from 'react-helmet';
import AchievementsHub from '@/components/AchievementsHub';

const AchievementsPage = () => {
  return (
    <>
      <Helmet>
        <title>Achievements & Success Stories - Talent Connect</title>
        <meta name="description" content="Celebrate the remarkable accomplishments and success stories of the artists in the Talent Connect community." />
      </Helmet>
      <div className="pt-20">
        <AchievementsHub />
      </div>
    </>
  );
};

export default AchievementsPage;