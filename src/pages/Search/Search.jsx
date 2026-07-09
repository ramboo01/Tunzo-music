import React, { useState } from 'react';
import SearchHero from '../../components/search/SearchHero/SearchHero';
import RecentSearches from '../../components/search/RecentSearches/RecentSearches';
import TrendingSearches from '../../components/search/TrendingSearches/TrendingSearches';
import SearchTabs from '../../components/search/SearchTabs/SearchTabs';
import SearchResults from '../../components/search/SearchResults/SearchResults';
import EmptySearch from '../../components/search/EmptySearch/EmptySearch';

// Import mock data
import { recentSearches } from '../../data/recentSearches';
import { trendingSearches } from '../../data/trendingSearches';
import { searchResults } from '../../data/searchResults';

import './Search.css';

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('songs');

  // Interactive Chip click callback
  const handleChipClick = (term) => {
    setSearchQuery(term);
  };

  // Perform client-side filter to mock searching behavior
  const getFilteredResults = () => {
    if (!searchQuery) return null;

    const query = searchQuery.toLowerCase().trim();

    return {
      songs: searchResults.songs.filter(
        (song) =>
          song.title.toLowerCase().includes(query) ||
          song.artist.toLowerCase().includes(query)
      ),
      artists: searchResults.artists.filter((artist) =>
        artist.name.toLowerCase().includes(query)
      ),
      albums: searchResults.albums.filter(
        (album) =>
          album.name.toLowerCase().includes(query) ||
          album.artist.toLowerCase().includes(query)
      ),
      playlists: searchResults.playlists.filter((playlist) =>
        playlist.name.toLowerCase().includes(query)
      )
    };
  };

  const filteredResults = getFilteredResults();
  
  // Check if active tab list is empty
  const isTabEmpty = filteredResults && filteredResults[activeTab]?.length === 0;

  return (
    <div className="search-page-container container-fluid py-4 px-3 px-md-4">
      {/* Search Hero banner & input */}
      <SearchHero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {!searchQuery ? (
        /* Default Search State (no query entered) */
        <div className="search-landing-view animate-fade-in">
          <RecentSearches searches={recentSearches} onChipClick={handleChipClick} />
          <TrendingSearches searches={trendingSearches} onChipClick={handleChipClick} />
        </div>
      ) : (
        /* Results Search State (query entered) */
        <div className="search-results-view animate-fade-in">
          {/* Tabs selector */}
          <SearchTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Conditional results grid or empty state */}
          {isTabEmpty ? (
            <EmptySearch />
          ) : (
            <SearchResults results={filteredResults} activeTab={activeTab} />
          )}
        </div>
      )}
    </div>
  );
}
