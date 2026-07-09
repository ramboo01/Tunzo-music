import React from 'react';
import { TbTrendingUp } from 'react-icons/tb';
import './TrendingSearches.css';

export default function TrendingSearches({ searches, onChipClick }) {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="trending-searches-container mb-5">
      <h6 className="text-secondary small fw-bold text-uppercase mb-3 tracking-wide">
        Trending Searches
      </h6>
      
      <div className="d-flex flex-wrap gap-2">
        {searches.map((term, index) => (
          <button
            key={index}
            type="button"
            className="search-chip trending-chip d-inline-flex align-items-center gap-2 px-3 py-1.5 rounded-pill text-white-50 border border-secondary border-opacity-20 transition"
            onClick={() => onChipClick(term)}
          >
            <TbTrendingUp className="chip-icon text-secondary" />
            <span className="small">{term}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
