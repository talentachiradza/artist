import React from 'react';
import { Helmet } from 'react-helmet';
import ArtistProfiles from '@/components/ArtistProfiles';

const ArtistsPage = () => {
  return (
    <>
      <Helmet>
        <title>Discover Artists - Talent Connect</title>
        <meta name="description" content="Explore a diverse community of talented artists from around the world. Discover visual artists, musicians, dancers, and more on Talent Connect." />
      </Helmet>
      <div className="pt-20">
        <ArtistProfiles />
      </div>
    </>
  );
};

export default ArtistsPage;