import React from 'react';
import { TbSearch, TbX } from 'react-icons/tb';
import AppButton from '../../ui/AppButton/AppButton';
import './SearchHero.css';

export default function SearchHero({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-hero-container mb-5">
      {/* Title Header */}
      <div className="mb-4">
        <h1 className="display-5 text-white fw-bold mb-2">Search Music</h1>
        <p className="text-white-50 lead mb-0">Search songs, artists, albums and playlists.</p>
      </div>

      {/* Large Input Group Wrapper */}
      <div className="search-input-wrapper position-relative">
        <div className="search-icon-leading position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary fs-4 d-flex align-items-center">
          <TbSearch />
        </div>
        
        <input
          type="text"
          className="search-input w-100 py-3.5 pe-5 border-0 rounded-3 text-white placeholder-secondary"
          placeholder="Search songs, artists, albums..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search music"
        />

        {searchQuery && (
          <div className="search-icon-trailing position-absolute top-50 end-0 translate-middle-y me-3 d-flex align-items-center">
            <AppButton
              variant="icon"
              size="sm"
              icon={TbX}
              className="clear-search-btn text-secondary hover-text-white transition"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search input"
            />
          </div>
        )}
      </div>
    </div>
  );
}
