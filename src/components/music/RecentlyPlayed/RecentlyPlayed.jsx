import React from 'react';
import TrackCard from '../TrackCard/TrackCard';
import { recentlyPlayedSongs } from '../../../data/recentlyPlayed';
import './RecentlyPlayed.css';

export default function RecentlyPlayed() {
  return (
    <section className="recently-played-section mt-5 mb-5">
      
      {/* Section Header Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Recently Played</h3>
          <p className="text-secondary small mb-0">Continue Listening</p>
        </div>
        <a href="#see-all" className="see-all-link text-primary text-decoration-none fw-semibold small">
          See All
        </a>
      </div>

      {/* Grid of Track Cards */}
      <div className="row g-4">
        {recentlyPlayedSongs.map((track) => (
          <div key={track.id} className="col-6 col-md-3 col-lg-2">
            <TrackCard track={track} />
          </div>
        ))}
      </div>
      
    </section>
  );
}
