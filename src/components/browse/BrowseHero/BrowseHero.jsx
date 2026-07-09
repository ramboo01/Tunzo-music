import React from 'react';
import './BrowseHero.css';

export default function BrowseHero() {
  return (
    <div className="browse-hero position-relative overflow-hidden rounded-4 mb-5 p-4 p-md-5">
      {/* Decorative gradient overlay */}
      <div className="browse-hero-gradient position-absolute top-0 start-0 w-100 h-100 z-0"></div>
      
      {/* Mesh glow blobs */}
      <div className="glow-blob glow-blob-1 position-absolute rounded-circle"></div>
      <div className="glow-blob glow-blob-2 position-absolute rounded-circle"></div>
      
      {/* Content */}
      <div className="position-relative z-1 max-w-md">
        <span className="badge bg-primary bg-opacity-25 text-primary border border-primary border-opacity-50 px-3 py-2 rounded-pill fw-semibold mb-3 tracking-wide text-uppercase x-small">
          Explore Music
        </span>
        <h1 className="display-4 text-white fw-black mb-3">Browse & Discover</h1>
        <p className="lead text-white-50 mb-0">
          Find your next favorite tracks, featured playlists, and the latest album releases curated just for you.
        </p>
      </div>
    </div>
  );
}
