import React, { useState } from 'react';
import { TbPlayerPlay, TbPlayerPause, TbRosetteDiscountCheckFilled, TbShare2, TbPlus, TbCheck } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './ArtistHero.css';

export default function ArtistHero({ artist }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(!isPlaying);
    console.log(`${isPlaying ? 'Paused' : 'Playing'} tracks by ${artist.name}`);
  };

  const handleFollowClick = () => {
    setIsFollowing(!isFollowing);
    console.log(`${isFollowing ? 'Unfollowed' : 'Followed'} ${artist.name}`);
  };

  const handleShareClick = () => {
    console.log(`Shared artist: ${artist.name}`);
    if (navigator.share) {
      navigator.share({
        title: artist.name,
        text: `Check out ${artist.name} on Tunzo!`,
        url: window.location.href,
      }).catch(err => console.log(err));
    } else {
      alert(`Artist link copied to clipboard!`);
    }
  };

  return (
    <GlassCard 
      className="artist-hero-card position-relative overflow-hidden mb-4 border border-secondary border-opacity-20"
      padding="p-0"
      rounded="rounded-4"
      shadow="shadow-lg"
      glass={true}
      hover={false}
    >
      {/* Background Banner with image and dark overlay */}
      <div 
        className="artist-cover-banner"
        style={{ backgroundImage: `url(${artist.coverUrl})` }}
      >
        <div className="banner-overlay d-flex align-items-end p-4 p-md-5">
          <div className="d-flex flex-column flex-md-row align-items-center align-items-md-end gap-4 w-100 position-relative z-1 text-center text-md-start">
            
            {/* Circular Artist Profile Image */}
            <div className="artist-profile-img-container shadow-lg flex-shrink-0">
              <img 
                src={artist.imageUrl} 
                alt={artist.name} 
                className="artist-profile-img rounded-circle object-fit-cover"
              />
            </div>

            {/* Artist Metadata Details */}
            <div className="artist-meta-details flex-grow-1 mt-3 mt-md-0">
              {artist.verified && (
                <div className="d-inline-flex align-items-center gap-1 badge bg-primary bg-opacity-25 text-primary border border-primary border-opacity-50 px-3 py-2 rounded-pill mb-3">
                  <TbRosetteDiscountCheckFilled className="fs-5" />
                  <span className="text-uppercase fw-bold tracking-wider small-text">Verified Artist</span>
                </div>
              )}
              
              <h1 className="artist-display-name display-3 fw-black text-white mb-2 text-shadow">
                {artist.name}
              </h1>

              {/* Genres Badge Pills */}
              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-2 mb-3">
                {artist.genres.map((genre, index) => (
                  <span key={index} className="badge genre-badge px-3 py-2 rounded-pill text-white bg-secondary bg-opacity-25 border border-secondary border-opacity-20">
                    {genre}
                  </span>
                ))}
              </div>

              {/* Monthly Listeners Count */}
              <p className="artist-listener-count text-white-50 fs-5 mb-0 text-shadow-sm">
                <span className="text-white fw-bold">{artist.listeners}</span> monthly listeners
              </p>
            </div>

            {/* Action Buttons Column / Row */}
            <div className="d-flex flex-column flex-sm-row gap-3 mt-4 mt-md-0 w-100 w-md-auto align-self-md-end justify-content-center">
              <AppButton 
                variant="primary" 
                size="lg" 
                icon={isPlaying ? TbPlayerPause : TbPlayerPlay}
                className="action-btn px-4"
                onClick={handlePlayClick}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </AppButton>

              <AppButton 
                variant={isFollowing ? 'secondary' : 'secondary'} 
                size="lg" 
                icon={isFollowing ? TbCheck : TbPlus}
                className={`action-btn px-4 ${isFollowing ? 'btn-following' : ''}`}
                onClick={handleFollowClick}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </AppButton>

              <AppButton 
                variant="icon" 
                size="lg" 
                icon={TbShare2}
                className="action-btn-icon"
                onClick={handleShareClick}
                aria-label="Share Artist"
              />
            </div>

          </div>
        </div>
      </div>
    </GlassCard>
  );
}
