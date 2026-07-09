import React from 'react';
import ArtistCard from '../../music/ArtistCard/ArtistCard';
import './RelatedArtists.css';

export default function RelatedArtists({ artists }) {
  // Display up to 6 related artists
  const topArtists = artists.slice(0, 6);

  return (
    <section className="related-artists-section my-5 pb-5">
      <div className="mb-4">
        <h3 className="section-title text-white fw-bold mb-1">Related Artists</h3>
        <p className="text-secondary small mb-0">Fans also listen to these artists</p>
      </div>

      <div className="row row-cols-2 row-cols-md-3 row-cols-lg-6 g-4">
        {topArtists.map((artist) => (
          <div key={artist.id} className="col">
            <ArtistCard artist={artist} />
          </div>
        ))}
      </div>
    </section>
  );
}
