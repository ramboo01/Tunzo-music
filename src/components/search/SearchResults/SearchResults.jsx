import React from 'react';
import { TbPlayerPlay } from 'react-icons/tb';
import TrackCard from '../../music/TrackCard/TrackCard';
import ArtistCard from '../../music/ArtistCard/ArtistCard';
import AlbumCard from '../../music/AlbumCard/AlbumCard';
import GlassCard from '../../ui/GlassCard/GlassCard';
import AppButton from '../../ui/AppButton/AppButton';
import './SearchResults.css';

export default function SearchResults({ results, activeTab }) {
  if (!results) return null;

  const renderGridContent = () => {
    switch (activeTab) {
      case 'songs':
        return (
          <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
            {results.songs && results.songs.map((track) => (
              <div key={track.id} className="col">
                <TrackCard track={track} />
              </div>
            ))}
          </div>
        );

      case 'artists':
        return (
          <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
            {results.artists && results.artists.map((artist) => (
              <div key={artist.id} className="col">
                <ArtistCard artist={artist} />
              </div>
            ))}
          </div>
        );

      case 'albums':
        return (
          <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
            {results.albums && results.albums.map((album) => (
              <div key={album.id} className="col">
                <AlbumCard album={album} />
              </div>
            ))}
          </div>
        );

      case 'playlists':
        return (
          <div className="row g-4 row-cols-2 row-cols-md-4 row-cols-lg-6">
            {results.playlists && results.playlists.map((playlist) => (
              <div key={playlist.id} className="col">
                <GlassCard
                  className="search-playlist-card h-100 d-flex flex-column"
                  padding="p-3"
                  rounded="rounded-3"
                  hover={true}
                  glass={true}
                >
                  {/* Playlist Cover Art with Play Overlay */}
                  <div className="search-playlist-cover-container position-relative overflow-hidden rounded-2 mb-3">
                    <img
                      src={playlist.coverUrl}
                      alt={`${playlist.name} Cover`}
                      className="search-playlist-cover w-100 h-100 object-fit-cover"
                    />
                    
                    {/* Hover Play Button */}
                    <div className="search-playlist-overlay d-flex align-items-center justify-content-center">
                      <AppButton
                        variant="primary"
                        size="md"
                        icon={TbPlayerPlay}
                        className="play-overlay-btn"
                        onClick={() => console.log(`Playing playlist: ${playlist.name}`)}
                        aria-label={`Play ${playlist.name}`}
                      />
                    </div>
                  </div>

                  {/* Info Details */}
                  <div className="flex-grow-1">
                    <h6 className="search-playlist-name text-truncate text-white mb-1" title={playlist.name}>
                      {playlist.name}
                    </h6>
                    <p className="search-playlist-count text-secondary x-small mb-0">
                      {playlist.songsCount} songs
                    </p>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="search-results-wrapper py-2">
      {renderGridContent()}
    </div>
  );
}
