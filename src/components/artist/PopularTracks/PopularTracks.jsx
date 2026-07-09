import React from 'react';
import TrackCard from '../../music/TrackCard/TrackCard';
import './PopularTracks.css';

export default function PopularTracks({ tracks }) {
  // We display the top 5 songs
  const topTracks = tracks.slice(0, 5);

  return (
    <section className="popular-tracks-section my-5">
      <div className="mb-4">
        <h3 className="section-title text-white fw-bold mb-1">Popular Tracks</h3>
        <p className="text-secondary small mb-0">Most popular tracks this week</p>
      </div>

      <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4">
        {topTracks.map((track) => (
          <div key={track.id} className="col">
            <TrackCard track={track} />
          </div>
        ))}
      </div>
    </section>
  );
}
