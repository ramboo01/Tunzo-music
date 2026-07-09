import React, { useState } from 'react';
import { TbPlayerPlay, TbHeart, TbHeartFilled, TbDotsVertical } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './TrackCard.css';

export default function TrackCard({ track }) {
  const [liked, setLiked] = useState(false);

  return (
    <GlassCard 
      className="track-card h-100 d-flex flex-column" 
      padding="p-3" 
      rounded="rounded-3" 
      hover={true}
      glass={true}
    >
      {/* Cover Art Image Container with overlay play button */}
      <div className="track-cover-container position-relative overflow-hidden rounded-2 mb-3">
        <img 
          src={track.coverUrl} 
          alt={`${track.title} Cover`} 
          className="track-cover w-100 h-100 object-fit-cover"
        />
        
        {/* Play Button Overlay (Visible on hover) */}
        <div className="track-overlay d-flex align-items-center justify-content-center">
          <AppButton 
            variant="primary" 
            size="md" 
            icon={TbPlayerPlay}
            className="play-overlay-btn"
            onClick={() => console.log(`Playing track: ${track.title}`)}
            aria-label={`Play ${track.title}`}
          />
        </div>
      </div>

      {/* Track info Details */}
      <div className="track-info flex-grow-1 mb-2">
        <h6 className="track-title text-truncate text-white mb-1" title={track.title}>
          {track.title}
        </h6>
        <p className="track-artist text-truncate text-white-50 small mb-0" title={track.artist}>
          {track.artist}
        </p>
      </div>

      {/* Footer controls: duration, heart like toggle, and context actions */}
      <div className="track-footer d-flex align-items-center justify-content-between pt-2 border-top border-secondary border-opacity-20 mt-auto">
        <span className="track-duration text-secondary small">{track.duration}</span>
        
        <div className="d-flex align-items-center gap-1">
          {/* Heart toggle like indicator */}
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={liked ? TbHeartFilled : TbHeart}
            className={liked ? 'text-danger' : 'text-secondary'}
            onClick={() => setLiked(!liked)}
            aria-label={liked ? 'Unlike' : 'Like'}
          />
          
          {/* More options button */}
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={TbDotsVertical}
            className="text-secondary"
            onClick={() => console.log(`Opening actions for track: ${track.title}`)}
            aria-label="More options"
          />
        </div>
      </div>
    </GlassCard>
  );
}
