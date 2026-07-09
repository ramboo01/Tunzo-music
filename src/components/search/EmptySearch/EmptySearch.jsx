import React from 'react';
import { TbSearch } from 'react-icons/tb';
import GlassCard from '../../ui/GlassCard/GlassCard';
import './EmptySearch.css';

export default function EmptySearch() {
  return (
    <div className="empty-search-container d-flex align-items-center justify-content-center py-5">
      <GlassCard
        className="empty-search-card text-center p-5 d-flex flex-column align-items-center"
        padding="p-5"
        rounded="rounded-4"
        hover={false}
        glass={true}
      >
        {/* Dynamic Glassmorphic Illustration Placeholder */}
        <div className="illustration-wrapper mb-4 d-flex align-items-center justify-content-center position-relative">
          <div className="illustration-glow position-absolute rounded-circle"></div>
          <TbSearch className="illustration-icon text-primary position-relative z-1" />
        </div>
        
        <h4 className="text-white fw-bold mb-2">No results found</h4>
        <p className="text-secondary small max-w-sm mb-0">
          Please make sure your words are spelled correctly, or use different keywords.
        </p>
      </GlassCard>
    </div>
  );
}
