import React from 'react';
import AlbumCard from '../../music/AlbumCard/AlbumCard';

export default function FeaturedAlbums({ albums }) {
  return (
    <section className="featured-albums-section mb-5">
      {/* Section Header Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Featured Albums</h3>
          <p className="text-secondary small mb-0">Handpicked album releases you might love</p>
        </div>
        <a href="#see-all-albums" className="see-all-link text-primary text-decoration-none fw-semibold small">
          See All
        </a>
      </div>

      {/* Grid: 6 columns on desktop, 4 on tablet, 2 on mobile */}
      <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
        {albums && albums.slice(0, 6).map((album) => (
          <div key={album.id} className="col">
            <AlbumCard album={album} />
          </div>
        ))}
      </div>
    </section>
  );
}
