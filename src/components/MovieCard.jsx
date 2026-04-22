
import React from 'react';

export default function MovieCard({ movie, toggleWatchlist, isWatchlisted }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', width: '200px' }}>
      <img 
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"} 
        alt={movie.Title} 
        style={{ width: '100%', height: '300px', objectFit: 'cover' }}
      />
      <h3>{movie.Title}</h3>
      <p>Year: {movie.Year}</p>
      <button 
        onClick={() => toggleWatchlist(movie)}
        style={{ 
          backgroundColor: isWatchlisted ? '#ff4d4d' : '#4CAF50', 
          color: 'white', 
          padding: '8px', 
          border: 'none', 
          cursor: 'pointer',
          width: '100%'
        }}
      >
        {isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
      </button>
    </div>
  );
}