import React from 'react';
import HeroBanner from '../../components/music/HeroBanner/HeroBanner';
import TrendingSongs from '../../components/music/TrendingSongs/TrendingSongs';
import PopularArtists from '../../components/music/PopularArtists/PopularArtists';
import TopAlbums from '../../components/music/TopAlbums/TopAlbums';
import RecentlyPlayed from '../../components/music/RecentlyPlayed/RecentlyPlayed';

export default function Home() {
  return (
    <div className="home-container">
      <HeroBanner />
      <TrendingSongs />
      <PopularArtists />
      <TopAlbums />
      <RecentlyPlayed />
    </div>
  );
}
