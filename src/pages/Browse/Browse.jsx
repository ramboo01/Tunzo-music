import React, { useState } from 'react';
import BrowseHero from '../../components/browse/BrowseHero/BrowseHero';
import GenreChip from '../../components/browse/GenreChip/GenreChip';
import FeaturedAlbums from '../../components/browse/FeaturedAlbums/FeaturedAlbums';
import FeaturedPlaylists from '../../components/browse/FeaturedPlaylists/FeaturedPlaylists';
import BrowseGrid from '../../components/browse/BrowseGrid/BrowseGrid';

// Import dummy data
import { genres } from '../../data/genres';
import { featuredAlbums } from '../../data/featuredAlbums';
import { featuredPlaylists } from '../../data/featuredPlaylists';
import { browseAlbums } from '../../data/browseAlbums';

import './Browse.css';

export default function Browse() {
  const [activeGenre, setActiveGenre] = useState('trending');

  // Filter or shuffle browse albums based on the selected genre to simulate dynamic data fetching
  const getFilteredAlbums = () => {
    if (activeGenre === 'trending') {
      return browseAlbums;
    }
    // Dynamic simulation: Filter albums. We can map some albums to certain genres or shuffle them
    // to give a responsive, high-fidelity experience.
    const genreMappings = {
      pop: [301, 304, 306, 308, 311],
      rock: [302, 308, 310],
      'hip-hop': [304, 307, 311],
      jazz: [303, 307, 309, 312],
      classical: [305, 309],
      edm: [302, 306, 311],
      workout: [301, 306, 310, 311],
      chill: [303, 305, 309, 312],
      focus: [305, 309]
    };

    const targetIds = genreMappings[activeGenre] || [301, 302, 303];
    return browseAlbums.filter(album => targetIds.includes(album.id));
  };

  const filteredAlbums = getFilteredAlbums();

  return (
    <div className="browse-page-container container-fluid py-4 px-3 px-md-4">
      {/* Browse Hero Banner */}
      <BrowseHero />

      {/* Genre Section */}
      <section className="genre-section mb-5">
        <h4 className="text-white fw-bold mb-3 px-1">Genres & Moods</h4>
        <div className="d-flex flex-wrap gap-2 gap-md-3 px-1 py-1">
          {genres.map((genre) => (
            <GenreChip
              key={genre.id}
              label={genre.label}
              active={activeGenre === genre.id}
              icon={genre.icon}
              onClick={() => setActiveGenre(genre.id)}
            />
          ))}
        </div>
      </section>

      {/* Featured Albums Section */}
      <FeaturedAlbums albums={featuredAlbums} />

      {/* Featured Playlists Section */}
      <FeaturedPlaylists playlists={featuredPlaylists} />

      {/* Browse Grid Section (shuffles/filters based on selected GenreChip) */}
      <BrowseGrid albums={filteredAlbums} />
    </div>
  );
}
