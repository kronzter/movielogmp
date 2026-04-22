import React from 'react';
import './MovieCard.css';

const PLACEHOLDER = 'https://placehold.co/200x300/161b22/5a6377?text=No+Poster';

export default function MovieCard({ movie, toggleWatchlist, isWatchlisted }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER;

  return (
    <article className="movie-card card" id={`movie-${movie.imdbID}`}>
      <div className="movie-card__poster-wrap">
        <img
          className="movie-card__poster"
          src={poster}
          alt={`${movie.Title} poster`}
          loading="lazy"
        />
        <div className="movie-card__overlay">
          <span className="badge badge-accent">{movie.Type || 'movie'}</span>
        </div>
      </div>

      <div className="movie-card__body">
        <h3 className="movie-card__title" title={movie.Title}>
          {movie.Title}
        </h3>
        <p className="movie-card__year">{movie.Year}</p>

        <button
          id={`watchlist-btn-${movie.imdbID}`}
          className={`btn movie-card__btn ${isWatchlisted ? 'btn-danger' : 'btn-primary'}`}
          onClick={() => toggleWatchlist(movie)}
          aria-label={isWatchlisted ? `Remove ${movie.Title} from watchlist` : `Add ${movie.Title} to watchlist`}
        >
          {isWatchlisted ? '✕ Remove' : '＋ Watchlist'}
        </button>
      </div>
    </article>
  );
}