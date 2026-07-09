import React from 'react';
import './SearchTabs.css';

export default function SearchTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'songs', label: 'Songs' },
    { id: 'artists', label: 'Artists' },
    { id: 'albums', label: 'Albums' },
    { id: 'playlists', label: 'Playlists' }
  ];

  return (
    <div className="search-tabs-container d-flex align-items-center gap-3 border-bottom border-secondary border-opacity-10 mb-4 px-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`search-tab-btn pb-3 fw-bold bg-transparent border-0 transition ${
            activeTab === tab.id 
              ? 'search-tab-btn-active text-white border-bottom border-primary' 
              : 'text-secondary hover-text-white'
          }`}
          onClick={() => setActiveTab(tab.id)}
          aria-selected={activeTab === tab.id}
          role="tab"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
