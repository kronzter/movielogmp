import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { useDebounce } from '../hooks/useDebounce';
import './SearchPage.css';

const API_KEY = 'a59d65cd';
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export default function SearchPage() {
  const [searchTerm, setSearchTerm]   = useState('');
  const [movies, setMovies]           = useState([]);
  const [isLoading, setIsLoading]     = useState(false);
  const [error, setError]             = useState(null);
  const [sortOrder, setSortOrder]     = useState('default');

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('movieWatchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    localStorage.setItem('movieWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    if (!debouncedSearchTerm) {
      setMovies([]);
      setError(null);
      return;
    }

    const fetchMovies = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res  = await fetch(`${API_URL}&s=${encodeURIComponent(debouncedSearchTerm)}`);
        const data = await res.json();
        if (data.Response === 'True') {
          setMovies(data.Search);
        } else {
          setError(data.Error);
          setMovies([]);
        }
      } catch {
        setError('Failed to fetch movies. Check your connection and try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedSearchTerm]);

  const toggleWatchlist = (movie) => {
    const inList = watchlist.some((m) => m.imdbID === movie.imdbID);
    setWatchlist(inList
      ? watchlist.filter((m) => m.imdbID !== movie.imdbID)
      : [...watchlist, movie]
    );
  };

  const displayedMovies = [...movies].sort((a, b) => {
    if (sortOrder === 'newest') return parseInt(b.Year) - parseInt(a.Year);
    if (sortOrder === 'oldest') return parseInt(a.Year) - parseInt(b.Year);
    return 0;
  });

  return (
    <main className="page-content search-page">
      <div className="container">

        {/* Page header */}
        <div className="search-page__header">
          <h1>Search Movies</h1>
          <p>Find any film from the OMDB database</p>
        </div>

        {/* Search bar + sort */}
        <div className="search-page__controls">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <div className="search-page__sort">
            <label htmlFor="sort-select" className="search-page__sort-label">Sort:</label>
            <select
              id="sort-select"
              className="search-page__sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Relevance</option>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        {/* Status */}
        {isLoading && <div className="spinner" role="status" aria-label="Loading movies" />}
        {error && (
          <div className="search-page__error" role="alert">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Results */}
        <section aria-labelledby="results-heading">
          <div className="section-title">
            <h2 id="results-heading">
              {debouncedSearchTerm
                ? `Results for "${debouncedSearchTerm}"`
                : 'Search Results'}
            </h2>
            {displayedMovies.length > 0 && (
              <span className="badge badge-accent">{displayedMovies.length} found</span>
            )}
          </div>

          {!isLoading && displayedMovies.length === 0 && !error && (
            <div className="empty-state">
              <span className="empty-icon">🎬</span>
              <p>{debouncedSearchTerm ? 'No results found.' : 'Type a movie name to start searching.'}</p>
            </div>
          )}

          <div className="movie-grid">
            {displayedMovies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                toggleWatchlist={toggleWatchlist}
                isWatchlisted={watchlist.some((m) => m.imdbID === movie.imdbID)}
              />
            ))}
          </div>
        </section>

        <hr className="divider" />

        {/* Watchlist */}
        <section aria-labelledby="watchlist-heading">
          <div className="section-title">
            <h2 id="watchlist-heading">My Watchlist</h2>
            <span className="badge badge-accent">{watchlist.length}</span>
          </div>

          {watchlist.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📋</span>
              <p>Your watchlist is empty. Add some movies above!</p>
            </div>
          ) : (
            <div className="movie-grid">
              {watchlist.map((movie) => (
                <MovieCard
                  key={`wl-${movie.imdbID}`}
                  movie={movie}
                  toggleWatchlist={toggleWatchlist}
                  isWatchlisted={true}
                />
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
