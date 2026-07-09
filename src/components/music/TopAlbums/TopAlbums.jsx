import React from 'react';
import AlbumCard from '../AlbumCard/AlbumCard';
import './TopAlbums.css';

// Mock popular album data (with high-quality stage and art photography)
const dummyAlbums = [
  {
    id: 1,
    name: 'Concert Lights',
    artist: 'Marcus Cole',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&q=80',
    year: '2025'
  },
  {
    id: 2,
    name: 'Electric Stage',
    artist: 'Elena Rostova',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&q=80',
    year: '2024'
  },
  {
    id: 3,
    name: 'Psychedelic Rock',
    artist: 'Aria Vance',
    coverUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&q=80',
    year: '2025'
  },
  {
    id: 4,
    name: 'Vaporwave Sunrise',
    artist: 'Keiko Tanaka',
    coverUrl: 'https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=300&q=80',
    year: '2023'
  },
  {
    id: 5,
    name: 'Acoustic Singer',
    artist: 'Dorian Gray',
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300&q=80',
    year: '2024'
  },
  {
    id: 6,
    name: 'Classic Vinyl',
    artist: 'Leo Mercer',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&q=80',
    year: '2025'
  }
];

export default function TopAlbums() {
  return (
    <section className="top-albums-section mt-5 mb-5">
      
      {/* Section Header Layout */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h3 className="section-title text-white fw-bold mb-1">Top Albums</h3>
          <p className="text-secondary small mb-0">Highest rated albums this month</p>
        </div>
        <a href="#see-all" className="see-all-link text-primary text-decoration-none fw-semibold small">
          See All
        </a>
      </div>

      {/* Grid of Album Cards */}
      <div className="row g-4">
        {dummyAlbums.map((album) => (
          <div key={album.id} className="col-6 col-md-3 col-lg-2">
            <AlbumCard album={album} />
          </div>
        ))}
      </div>
      
    </section>
  );
}
