import React from 'react';
import './GenreChip.css';

export default function GenreChip({ label, active = false, icon: Icon = null, onClick }) {
  return (
    <button
      type="button"
      className={`genre-chip d-inline-flex align-items-center gap-2 px-4 py-2.5 rounded-pill border fw-semibold transition ${
        active 
          ? 'genre-chip-active text-white border-primary bg-primary shadow-sm' 
          : 'genre-chip-inactive text-white-50 border-secondary bg-transparent'
      }`}
      onClick={onClick}
      aria-pressed={active}
    >
      {Icon && <Icon className="genre-chip-icon fs-5" />}
      <span className="genre-chip-label small">{label}</span>
    </button>
  );
}
