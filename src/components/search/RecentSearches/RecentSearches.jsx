import React from 'react';
import { TbHistory } from 'react-icons/tb';
import './RecentSearches.css';

export default function RecentSearches({ searches, onChipClick }) {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="recent-searches-container mb-4">
      <h6 className="text-secondary small fw-bold text-uppercase mb-3 tracking-wide">
        Recent Searches
      </h6>
      
      <div className="d-flex flex-wrap gap-2">
        {searches.map((term, index) => (
          <button
            key={index}
            type="button"
            className="search-chip recent-chip d-inline-flex align-items-center gap-2 px-3 py-1.5 rounded-pill text-white-50 border border-secondary border-opacity-20 transition"
            onClick={() => onChipClick(term)}
          >
            <TbHistory className="chip-icon text-secondary" />
            <span className="small">{term}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
