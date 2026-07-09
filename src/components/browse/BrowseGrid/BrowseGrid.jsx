import React from 'react';
import AlbumCard from '../../music/AlbumCard/AlbumCard';

export default function BrowseGrid({ albums }) {
  return (
    <section className="browse-grid-section mb-5">
      {/* Section Header Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Discover All Albums</h3>
          <p className="text-secondary small mb-0">Browse through our complete collection of tracks and albums</p>
        </div>
      </div>

      {/* Grid: 6 columns on desktop, 4 on tablet, 2 on mobile */}
      <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
        {albums && albums.map((album) => (
          <div key={album.id} className="col">
            <AlbumCard album={album} />
          </div>
        ))}
      </div>
    </section>
  );
}
