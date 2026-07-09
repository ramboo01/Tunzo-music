import React from 'react';
import { TbPlayerPlay, TbPlus } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './HeroBanner.css';

export default function HeroBanner() {
  return (
    <GlassCard 
      className="hero-banner-card overflow-hidden border border-secondary border-opacity-30 position-relative mb-4" 
      padding="p-4 p-md-5"
      rounded="rounded-4"
      shadow="shadow-lg"
      glass={true}
      hover={false}
    >
      {/* Decorative Floating Neon Orbs */}
      <div className="hero-glow-orb-1"></div>
      <div className="hero-glow-orb-2"></div>

      {/* Main Content Layout Wrapper */}
      <div className="position-relative z-1 d-flex flex-column align-items-start gap-3 w-100">
        
        {/* New Release Indicator Badge */}
        <span className="badge badge-purple text-uppercase fw-bold tracking-widest px-3 py-2 rounded-pill">
          New Release
        </span>

        {/* Banner Headers */}
        <div className="hero-content mt-2">
          <h1 className="hero-title display-4 fw-black text-white tracking-tight mb-2">
            Retro Synth Odyssey
          </h1>
          
          <p className="hero-subtitle text-white-50 fs-5 mb-4">
            By <span className="text-white fw-semibold">Hyperion Beats</span> • Album • 12 Tracks
          </p>
        </div>

        {/* Interactive Action Buttons utilizing reusable AppButton */}
        <div className="d-flex flex-column flex-sm-row gap-3 mt-2 w-100">
          <AppButton 
            variant="primary" 
            size="lg" 
            icon={TbPlayerPlay}
            className="w-100 w-sm-auto"
            onClick={() => console.log('Playing Retro Synth Odyssey...')}
          >
            Listen Now
          </AppButton>
          
          <AppButton 
            variant="secondary" 
            size="lg" 
            icon={TbPlus}
            className="w-100 w-sm-auto"
            onClick={() => console.log('Saved to library...')}
          >
            Save to Library
          </AppButton>
        </div>
        
      </div>
    </GlassCard>
  );
}
