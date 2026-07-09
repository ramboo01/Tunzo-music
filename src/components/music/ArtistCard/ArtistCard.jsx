import React, { useState } from 'react';
import { TbRosetteDiscountCheckFilled } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './ArtistCard.css';

export default function ArtistCard({ artist }) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <GlassCard 
      className="artist-card text-center h-100 d-flex flex-column align-items-center" 
      padding="p-4" 
      rounded="rounded-3" 
      hover={true}
      glass={true}
    >
      {/* Circular profile image with hover overlay */}
      <div className="artist-image-container position-relative overflow-hidden rounded-circle mb-3">
        <img 
          src={artist.imageUrl} 
          alt={artist.name} 
          className="artist-image w-100 h-100 object-fit-cover"
        />
        {/* Subtle overlay accent */}
        <div className="artist-image-overlay d-flex align-items-center justify-content-center"></div>
      </div>

      {/* Name and verified indicators */}
      <div className="d-flex align-items-center justify-content-center gap-1 mb-1">
        <h6 className="artist-name text-white text-truncate mb-0 fw-bold" title={artist.name}>
          {artist.name}
        </h6>
        {artist.verified && (
          <TbRosetteDiscountCheckFilled className="text-primary verified-badge fs-5 flex-shrink-0" title="Verified Artist" />
        )}
      </div>

      {/* Monthly listener counts */}
      <p className="artist-listeners text-secondary small mb-3">
        {artist.listeners} listeners
      </p>

      {/* Action button toggling follows */}
      <div className="mt-auto w-100">
        <AppButton 
          variant={isFollowing ? 'secondary' : 'primary'} 
          size="sm" 
          className="w-100 follow-btn"
          onClick={() => setIsFollowing(!isFollowing)}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </AppButton>
      </div>
    </GlassCard>
  );
}
