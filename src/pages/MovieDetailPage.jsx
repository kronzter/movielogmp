import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import './MovieDetailPage.css';

export const MOVIES_DATA = {
  'fallen-angels': {
    title:    'Fallen Angels',
    year:     '1995',
    director: 'Wong Kar-wai',
    tagline:  "The night's full of weirdos.",
    synopsis: `An assassin goes through obstacles as he attempts to escape his violent lifestyle
      despite the opposition of his partner, who is secretly attracted to him. Set in a
      neon-drenched Hong Kong, the film explores loneliness, obsession, and fleeting human connection.`,
    avgRating: '4.2',
    fans:      '42k',
    cast:      ['Leon Lai Ming', 'Michelle Reis', 'Takeshi Kaneshiro', 'Charlie Yeung', 'Karen Mok'],
    poster:    'https://a.ltrbxd.com/resized/film-poster/4/5/4/8/9/45489-fallen-angels-0-1000-0-1500-crop.jpg',
    backdrop:  'https://a.ltrbxd.com/resized/sm/upload/mr/p7/cy/5h/fallen-angels-1920-1920-1080-1080-crop-000000.jpg?v=b79bc8eb91',
    youtubeId: 'uxaT19BlH0M',
    genres:    ['Crime', 'Romance', 'Drama'],
  },
  'chungking-express': {
    title:    'Chungking Express',
    year:     '1994',
    director: 'Wong Kar-wai',
    tagline:  'What a difference a day makes.',
    synopsis: `Two melancholy Hong Kong policemen fall in love: one with a mysterious underworld
      woman, the other with a waitress who secretly enters his apartment. A vibrant portrait of
      longing and urban loneliness.`,
    avgRating: '4.3',
    fans:      '60k',
    cast:      ['Takeshi Kaneshiro', 'Brigitte Lin', 'Tony Leung', 'Faye Wong'],
    poster:    'https://a.ltrbxd.com/resized/film-poster/4/5/6/0/2/45602-chungking-express-0-1000-0-1500-crop.jpg?v=9475abb05b',
    backdrop:  'https://a.ltrbxd.com/resized/film-backdrop/5/1/2/0/3/51203-chungking-express-1200-1200-675-crop.jpg',
    youtubeId: 'OPCug9jyG9k',
    genres:    ['Drama', 'Romance'],
  },
  'in-the-mood-for-love': {
    title:    'In the Mood for Love',
    year:     '2000',
    director: 'Wong Kar-wai',
    tagline:  'Feelings remain, memories linger.',
    synopsis: `Two neighbours form a deep bond after discovering their spouses are having an affair.
      Their restrained romance unfolds through glances, silence, and aching desire.`,
    avgRating: '4.6',
    fans:      '75k',
    cast:      ['Tony Leung', 'Maggie Cheung'],
    poster:    'https://a.ltrbxd.com/resized/sm/upload/g1/7l/2j/qk/tSRdvZY1waXrTeMqeLBmq9IRs08-0-1000-0-1500-crop.jpg?v=938633fc19',
    backdrop:  'https://a.ltrbxd.com/resized/film-backdrop/5/1/3/6/6/51366-in-the-mood-for-love-1200-1200-675-crop.jpg',
    youtubeId: 'm8GuedsQnWQ',
    genres:    ['Drama', 'Romance'],
  },
};

export default function MovieDetailPage() {
  const { slug } = useParams();
  const movie = MOVIES_DATA[slug];

  if (!movie) return <Navigate to="/" replace />;

  return (
    <main className="page-content movie-detail-page" id={`movie-detail-${slug}`}>

      {/* ── Hero banner ── */}
      <div
        className="movie-detail__hero"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
        aria-label={`${movie.title} backdrop`}
      >
        <div className="movie-detail__hero-overlay" />
        <div className="container movie-detail__hero-content">
          <Link to="/" className="movie-detail__back">← Back to Home</Link>
          <h1 className="movie-detail__hero-title">
            {movie.title}
            <span className="movie-detail__hero-meta">
              {movie.year} &nbsp;·&nbsp; Directed by {movie.director}
            </span>
          </h1>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="container movie-detail__body">

        {/* Sidebar */}
        <aside className="movie-detail__sidebar">
          <img
            className="movie-detail__poster"
            src={movie.poster}
            alt={`${movie.title} poster`}
          />
          <div className="movie-detail__watch-box card">
            <p><strong>Where to watch</strong></p>
            <p className="movie-detail__watch-note">Log in to see streaming options</p>
            <Link to="/login" className="btn btn-primary movie-detail__watch-btn" id={`watch-btn-${slug}`}>
              Sign in to log, rate or review
            </Link>
          </div>
          <div className="movie-detail__genres">
            {movie.genres.map((g) => <span key={g} className="badge badge-accent">{g}</span>)}
          </div>
        </aside>

        {/* Main content */}
        <section className="movie-detail__main">
          <p className="movie-detail__tagline">"{movie.tagline}"</p>
          <p className="movie-detail__synopsis">{movie.synopsis}</p>

          {/* Ratings */}
          <div className="movie-detail__ratings">
            <div className="movie-detail__rating-card card">
              <strong>{movie.avgRating}</strong>
              <p>Average Rating</p>
            </div>
            <div className="movie-detail__rating-card card">
              <strong>{movie.fans}</strong>
              <p>Fans</p>
            </div>
          </div>

          {/* Cast */}
          <div className="movie-detail__cast-section">
            <div className="section-title">
              <h2>Cast</h2>
            </div>
            <div className="movie-detail__cast">
              {movie.cast.map((name) => (
                <span key={name} className="cast-pill">{name}</span>
              ))}
            </div>
          </div>

          {/* Trailer */}
          <div className="movie-detail__trailer-section">
            <div className="section-title">
              <h2>Trailer</h2>
            </div>
            <div className="movie-detail__trailer">
              <iframe
                src={`https://www.youtube.com/embed/${movie.youtubeId}`}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${movie.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="movie-detail__yt-link"
            >
              ↗ Watch on YouTube
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}
