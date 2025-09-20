import React from 'react';
import { Helmet } from 'react-helmet';
import BoardMembers from '@/components/BoardMembers';

const LeadershipPage = () => {
  return (
    <>
      <Helmet>
        <title>Leadership Team - Talent Connect</title>
        <meta name="description" content="Meet the visionary leaders, board members, and advisors driving the mission of Talent Connect forward." />
      </Helmet>
      <div className="pt-20">
        <BoardMembers />
      </div>
    </>
  );
};

export default LeadershipPage;