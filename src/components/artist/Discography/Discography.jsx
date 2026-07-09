import React from 'react';
import AlbumCard from '../../music/AlbumCard/AlbumCard';
import './Discography.css';

export default function Discography({ albums }) {
  return (
    <section className="discography-section my-5">
      <div className="mb-4">
        <h3 className="section-title text-white fw-bold mb-1">Discography</h3>
        <p className="text-secondary small mb-0">Albums, EPs and Singles</p>
      </div>

      <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
        {albums.map((album) => (
          <div key={album.id} className="col">
            <AlbumCard album={album} />
          </div>
        ))}
      </div>
    </section>
  );
}
