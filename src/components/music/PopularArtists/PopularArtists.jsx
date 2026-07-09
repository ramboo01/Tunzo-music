import React from 'react';
import ArtistCard from '../ArtistCard/ArtistCard';
import './PopularArtists.css';

// Mock popular artist details (utilizing real photo portraits)
const dummyArtists = [
  {
    id: 1,
    name: 'Aria Vance',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80',
    listeners: '12.4M',
    verified: true
  },
  {
    id: 2,
    name: 'Marcus Cole',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    listeners: '9.8M',
    verified: true
  },
  {
    id: 3,
    name: 'Elena Rostova',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80',
    listeners: '15.2M',
    verified: true
  },
  {
    id: 4,
    name: 'Dorian Gray',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80',
    listeners: '6.5M',
    verified: false
  },
  {
    id: 5,
    name: 'Keiko Tanaka',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
    listeners: '21.1M',
    verified: true
  },
  {
    id: 6,
    name: 'Leo Mercer',
    imageUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&q=80',
    listeners: '8.3M',
    verified: false
  }
];

export default function PopularArtists() {
  return (
    <section className="popular-artists-section mt-5 mb-5">
      
      {/* Section Header Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Popular Artists</h3>
          <p className="text-secondary small mb-0">Trending creators this week</p>
        </div>
        <a href="#see-all" className="see-all-link text-primary text-decoration-none fw-semibold small">
          See All
        </a>
      </div>

      {/* Grid of Artist Cards */}
      <div className="row g-4">
        {dummyArtists.map((artist) => (
          <div key={artist.id} className="col-6 col-md-3 col-lg-2">
            <ArtistCard artist={artist} />
          </div>
        ))}
      </div>
      
    </section>
  );
}
