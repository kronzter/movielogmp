import React, { useRef } from 'react';
import './SearchBar.css';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  const inputRef = useRef(null);

  return (
    <div className="search-bar" role="search">
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        ref={inputRef}
        id="movie-search-input"
        type="search"
        className="search-bar__input"
        placeholder="Search any movie, e.g. Inception…"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        autoComplete="off"
        spellCheck="false"
        aria-label="Search for movies"
      />
      {searchTerm && (
        <button
          className="search-bar__clear"
          onClick={() => { setSearchTerm(''); inputRef.current?.focus(); }}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}