import React from 'react';
import { useParams } from 'react-router-dom';
import ArtistHero from '../../components/artist/ArtistHero/ArtistHero';
import PopularTracks from '../../components/artist/PopularTracks/PopularTracks';
import Discography from '../../components/artist/Discography/Discography';
import RelatedArtists from '../../components/artist/RelatedArtists/RelatedArtists';

// Import Mock Data
import { artistData } from '../../data/artist';
import { artistTracks } from '../../data/artistTracks';
import { artistAlbums } from '../../data/artistAlbums';
import { relatedArtists } from '../../data/relatedArtists';

import './Artist.css';

export default function Artist() {
  const { id } = useParams();

  // Note: We are using static mock data as per user instructions.
  // In a real application, we would fetch the artist details using 'id'.
  // However, for this static UI demonstration, we will bind to Stellar Pulse's mock data.

  return (
    <div className="artist-page-container container-fluid px-2 px-md-4 py-3">
      {/* 1. Artist Hero Banner */}
      <ArtistHero artist={artistData} />

      <div className="artist-content-body">
        {/* 2. Popular Tracks Section */}
        <PopularTracks tracks={artistTracks} />

        {/* 3. Discography Section */}
        <Discography albums={artistAlbums} />

        {/* 4. Related Artists Section */}
        <RelatedArtists artists={relatedArtists} />
      </div>
    </div>
  );
}
