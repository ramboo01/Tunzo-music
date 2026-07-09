import React from 'react';
import TrackCard from '../TrackCard/TrackCard';
import './TrendingSongs.css';

// Mock trending track entries (incorporating high-fidelity Unsplash images)
const trendingTracks = [
  {
    id: 1,
    title: 'Neon Horizon',
    artist: 'Stellar Pulse',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&q=80',
    duration: '3:45'
  },
  {
    id: 2,
    title: 'Midnight Escape',
    artist: 'Luna Eclipse',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&q=80',
    duration: '4:12'
  },
  {
    id: 3,
    title: 'Cyber City Nights',
    artist: 'Grid Runner',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&q=80',
    duration: '3:28'
  },
  {
    id: 4,
    title: 'Lofi Reflections',
    artist: 'Cloud Walker',
    coverUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&q=80',
    duration: '2:54'
  },
  {
    id: 5,
    title: 'Retro Wave Drive',
    artist: 'Pixel Synth',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80',
    duration: '3:50'
  },
  {
    id: 6,
    title: 'Echoes of Light',
    artist: 'Solar Wind',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&q=80',
    duration: '4:05'
  }
];

export default function TrendingSongs() {
  return (
    <section className="trending-songs-section mt-5 mb-4">
      
      {/* SectionHeader Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Trending Songs</h3>
          <p className="text-secondary small mb-0">Most played tracks this week globally</p>
        </div>
        <a href="#see-all" className="see-all-link text-primary text-decoration-none fw-semibold small">
          See All
        </a>
      </div>

      {/* Responsive Bootstrap Grid: 2 columns on mobile, 3 on tablet, 6 on desktop */}
      <div className="row g-4">
        {trendingTracks.map((track) => (
          <div key={track.id} className="col-6 col-md-3 col-lg-2">
            <TrackCard track={track} />
          </div>
        ))}
      </div>
      
    </section>
  );
}
