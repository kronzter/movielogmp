import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import { useDebounce } from './hooks/useDebounce';
import './App.css';

const API_KEY = 'a59d65cd'; 
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export default function App() {
  // --- State Hooks ---
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sortOrder, setSortOrder] = useState('default'); 
  
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('movieWatchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // --- Effect Hooks ---
  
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
        const response = await fetch(`${API_URL}&s=${debouncedSearchTerm}`);
        const data = await response.json();

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setError(data.Error);
          setMovies([]);
        }
      } catch (err) {
        setError('Failed to fetch movies. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedSearchTerm]);

  // --- Helper Functions ---

  const toggleWatchlist = (movie) => {
    const isWatchlisted = watchlist.some((item) => item.imdbID === movie.imdbID);
    if (isWatchlisted) {
      setWatchlist(watchlist.filter((item) => item.imdbID !== movie.imdbID));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  const displayedMovies = [...movies].sort((a, b) => {
    if (sortOrder === 'newest') return parseInt(b.Year) - parseInt(a.Year);
    if (sortOrder === 'oldest') return parseInt(a.Year) - parseInt(b.Year);
    return 0; 
  });

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      
      {/* --- Navigation Bar --- */}
      <nav style={{ 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '15px 30px', 
        backgroundColor: '#20232a',
        color: 'white',
        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
      }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>🍿 MovieLog</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* This directs the browser to the static file in your public folder */}
          <a 
            href="/index.html" 
            style={{ color: '#61dafb', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Home (Static)
          </a>
          <span style={{ cursor: 'default', opacity: 0.5 }}>Search App</span>
        </div>
      </nav>

      <div style={{ padding: '20px' }}>
        <h1>Search Movies</h1>
        
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Sorting Dropdown */}
        <div style={{ margin: '15px 0' }}>
          <label><b>Sort Results: </b></label>
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="default">Relevance (Default)</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {isLoading && <p>Loading movies...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {/* Search Results Section */}
        <h2>Search Results</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
          {displayedMovies.length > 0 ? (
            displayedMovies.map((movie) => (
              <MovieCard 
                key={movie.imdbID} 
                movie={movie} 
                toggleWatchlist={toggleWatchlist}
                isWatchlisted={watchlist.some((item) => item.imdbID === movie.imdbID)}
              />
            ))
          ) : (
            !isLoading && !error && <p>Type a movie name to start searching.</p>
          )}
        </div>

        <hr style={{ margin: '40px 0', border: '0', borderTop: '1px solid #eee' }} />

        {/* Watchlist Section */}
        <h2>My Watchlist ({watchlist.length})</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
          {watchlist.length > 0 ? (
            watchlist.map((movie) => (
              <MovieCard 
                key={`watchlist-${movie.imdbID}`} 
                movie={movie} 
                toggleWatchlist={toggleWatchlist}
                isWatchlisted={true}
              />
            ))
          ) : (
            <p>Your watchlist is empty. Add some movies!</p>
          )}
        </div>
      </div>
    </div>
  );
}