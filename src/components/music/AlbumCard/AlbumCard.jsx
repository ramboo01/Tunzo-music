import React, { useState } from 'react';
import { TbPlayerPlay, TbHeart, TbHeartFilled } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './AlbumCard.css';

export default function AlbumCard({ album }) {
  const [liked, setLiked] = useState(false);

  return (
    <GlassCard 
      className="album-card h-100 d-flex flex-column" 
      padding="p-3" 
      rounded="rounded-3" 
      hover={true}
      glass={true}
    >
      {/* Album Cover Container with hover overlay */}
      <div className="album-cover-container position-relative overflow-hidden rounded-2 mb-3">
        <img 
          src={album.coverUrl} 
          alt={`${album.name} Cover`} 
          className="album-cover w-100 h-100 object-fit-cover"
        />
        
        {/* Play Button Overlay (Visible on hover) */}
        <div className="album-overlay d-flex align-items-center justify-content-center">
          <AppButton 
            variant="primary" 
            size="md" 
            icon={TbPlayerPlay}
            className="play-overlay-btn"
            onClick={() => console.log(`Playing album: ${album.name}`)}
            aria-label={`Play ${album.name}`}
          />
        </div>
      </div>

      {/* Album Name & Artist details */}
      <div className="album-info flex-grow-1 mb-2">
        <h6 className="album-name text-truncate text-white mb-1" title={album.name}>
          {album.name}
        </h6>
        <p className="album-artist text-truncate text-white-50 small mb-0" title={album.artist}>
          {album.artist}
        </p>
      </div>

      {/* Footer: release year and heart like toggle */}
      <div className="album-footer d-flex align-items-center justify-content-between pt-2 border-top border-secondary border-opacity-20 mt-auto">
        <span className="album-year text-secondary small">{album.year}</span>
        
        <AppButton 
          variant="icon" 
          size="sm" 
          icon={liked ? TbHeartFilled : TbHeart}
          className={liked ? 'text-danger' : 'text-secondary'}
          onClick={() => setLiked(!liked)}
          aria-label={liked ? 'Unlike' : 'Like'}
        />
      </div>
    </GlassCard>
  );
}
