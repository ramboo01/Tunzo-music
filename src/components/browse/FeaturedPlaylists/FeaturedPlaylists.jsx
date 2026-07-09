import React from 'react';
import { TbPlayerPlay } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './FeaturedPlaylists.css';

export default function FeaturedPlaylists({ playlists }) {
  return (
    <section className="featured-playlists-section mb-5">
      {/* Section Header Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Featured Playlists</h3>
          <p className="text-secondary small mb-0">Curated playlists for every vibe and occasion</p>
        </div>
        <a href="#see-all-playlists" className="see-all-link text-primary text-decoration-none fw-semibold small">
          See All
        </a>
      </div>

      {/* Grid: 6 columns on desktop, 4 on tablet, 2 on mobile */}
      <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
        {playlists && playlists.slice(0, 6).map((playlist) => (
          <div key={playlist.id} className="col">
            <GlassCard
              className="playlist-card h-100 d-flex flex-column"
              padding="p-3"
              rounded="rounded-3"
              hover={true}
              glass={true}
            >
              {/* Playlist Cover Container with hover overlay */}
              <div className="playlist-cover-container position-relative overflow-hidden rounded-2 mb-3">
                <img 
                  src={playlist.coverUrl} 
                  alt={`${playlist.name} Cover`} 
                  className="playlist-cover w-100 h-100 object-fit-cover"
                />
                
                {/* Play Button Overlay (Visible on hover) */}
                <div className="playlist-overlay d-flex align-items-center justify-content-center">
                  <AppButton 
                    variant="primary" 
                    size="md" 
                    icon={TbPlayerPlay}
                    className="play-overlay-btn"
                    onClick={() => console.log(`Playing playlist: ${playlist.name}`)}
                    aria-label={`Play ${playlist.name}`}
                  />
                </div>
              </div>

              {/* Playlist Info */}
              <div className="playlist-info flex-grow-1">
                <h6 className="playlist-name text-truncate text-white mb-1" title={playlist.name}>
                  {playlist.name}
                </h6>
                <p className="playlist-songs text-secondary x-small mb-0">
                  {playlist.songsCount} songs
                </p>
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}
