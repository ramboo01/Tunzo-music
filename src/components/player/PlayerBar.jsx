import React, { useState } from 'react';
import { 
  TbPlayerPlay, 
  TbPlayerPause, 
  TbPlayerSkipBack, 
  TbPlayerSkipForward, 
  TbArrowsShuffle, 
  TbRepeat, 
  TbVolume, 
  TbVolumeOff,
  TbHeart,
  TbHeartFilled,
  TbPlaylist
} from 'react-icons/tb';
import AppButton from '../ui/AppButton/AppButton';
import './PlayerBar.css';

export default function PlayerBar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(70);
  const [progress, setProgress] = useState(30);

  // Calculate percentages for range background color gradients
  const progressPercent = progress;
  const volumePercent = isMuted ? 0 : volume;

  const progressStyle = {
    background: `linear-gradient(to right, var(--slider-active-color, #ffffff) ${progressPercent}%, rgba(255, 255, 255, 0.2) ${progressPercent}%)`
  };

  const volumeStyle = {
    background: `linear-gradient(to right, var(--slider-active-color, #ffffff) ${volumePercent}%, rgba(255, 255, 255, 0.2) ${volumePercent}%)`
  };

  return (
    <div className="player-bar d-flex align-items-center justify-content-between px-3 px-md-4 bg-black border-top border-dark z-3">
      
      {/* Left Section: Album Cover (56x56), Song Name, Artist Name, Favorite Button */}
      <div className="d-flex align-items-center gap-3 player-left-col">
        <img 
          src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=100&q=80" 
          alt="Current Track Cover" 
          className="player-cover rounded object-fit-cover flex-shrink-0"
          style={{ width: '56px', height: '56px' }}
        />
        <div className="player-details text-truncate me-1">
          <h6 className="player-title text-white text-truncate mb-0 small fw-bold">Neon Horizon</h6>
          <p className="player-artist text-secondary text-truncate mb-0 x-small d-none d-md-block">Stellar Pulse</p>
        </div>
        <div className="d-none d-md-block">
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={isLiked ? TbHeartFilled : TbHeart}
            className={isLiked ? 'text-danger player-like-btn active' : 'text-secondary player-like-btn'}
            onClick={() => setIsLiked(!isLiked)}
            aria-label="Like"
          />
        </div>
      </div>

      {/* Center Section: Media controls perfectly aligned and timeline progress */}
      <div className="d-none d-md-flex flex-column align-items-center justify-content-center player-center-col">
        <div className="d-flex align-items-center gap-3 gap-md-4 mb-2">
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={TbArrowsShuffle} 
            className="player-control-btn text-secondary" 
            aria-label="Shuffle" 
          />
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={TbPlayerSkipBack} 
            className="player-control-btn text-white-50" 
            aria-label="Previous" 
          />
          <AppButton 
            variant="primary" 
            size="md" 
            icon={isPlaying ? TbPlayerPause : TbPlayerPlay} 
            className="player-play-btn shadow-sm"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause' : 'Play'} 
          />
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={TbPlayerSkipForward} 
            className="player-control-btn text-white-50" 
            aria-label="Next" 
          />
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={TbRepeat} 
            className="player-control-btn text-secondary" 
            aria-label="Repeat" 
          />
        </div>
        
        {/* Playback timeline slider progress */}
        <div className="d-flex align-items-center gap-2 w-100">
          <span className="player-time text-secondary x-small">1:12</span>
          <div className="player-progress-bar flex-grow-1 d-flex align-items-center">
            <input 
              type="range" 
              className="player-slider w-100" 
              min="0" 
              max="100" 
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
              style={progressStyle}
              aria-label="Progress"
            />
          </div>
          <span className="player-time text-secondary x-small">3:45</span>
        </div>
      </div>

      {/* Right Section: Queue, Volume Icon, Volume Slider */}
      <div className="d-none d-md-flex align-items-center justify-content-end gap-3 player-right-col">
        <AppButton 
          variant="icon" 
          size="sm" 
          icon={TbPlaylist} 
          className="player-control-btn text-secondary" 
          aria-label="Queue" 
        />
        <div className="player-volume-container d-flex align-items-center gap-2">
          <AppButton 
            variant="icon" 
            size="sm" 
            icon={isMuted ? TbVolumeOff : TbVolume} 
            className="player-control-btn text-secondary"
            onClick={() => setIsMuted(!isMuted)}
            aria-label="Mute"
          />
          <input 
            type="range" 
            className="player-slider volume-slider" 
            min="0" 
            max="100" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(e.target.value);
              setIsMuted(false);
            }}
            style={volumeStyle}
            aria-label="Volume"
          />
        </div>
      </div>

      {/* Mobile Play Button: Visible on mobile only (< 768px) */}
      <div className="d-flex d-md-none align-items-center justify-content-end flex-shrink-0 ms-2">
        <AppButton 
          variant="primary" 
          size="md" 
          icon={isPlaying ? TbPlayerPause : TbPlayerPlay} 
          className="player-play-btn shadow-sm"
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? 'Pause' : 'Play'} 
        />
      </div>
      
    </div>
  );
}
