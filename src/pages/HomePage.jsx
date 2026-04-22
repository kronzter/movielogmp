import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const FEATURED_MOVIES = [
  {
    slug: 'fallen-angels',
    title: 'Fallen Angels',
    year: '1995',
    director: 'Wong Kar-wai',
    genres: ['Crime', 'Romance'],
    rating: '★★★★☆',
    poster: 'https://a.ltrbxd.com/resized/film-poster/4/5/4/8/9/45489-fallen-angels-0-1000-0-1500-crop.jpg',
  },
  {
    slug: 'chungking-express',
    title: 'Chungking Express',
    year: '1994',
    director: 'Wong Kar-wai',
    genres: ['Drama', 'Romance'],
    rating: '★★★★★',
    poster: 'https://a.ltrbxd.com/resized/film-poster/4/5/6/0/2/45602-chungking-express-0-1000-0-1500-crop.jpg',
  },
  {
    slug: 'in-the-mood-for-love',
    title: 'In the Mood for Love',
    year: '2000',
    director: 'Wong Kar-wai',
    genres: ['Drama', 'Romance'],
    rating: '★★★★★',
    poster: 'https://a.ltrbxd.com/resized/sm/upload/g1/7l/2j/qk/tSRdvZY1waXrTeMqeLBmq9IRs08-0-1000-0-1500-crop.jpg',
  },
];

export default function HomePage() {
  return (
    <main className="page-content home-page">

      {/* ── Hero ── */}
      <section className="home-hero" aria-label="Hero">
        <div className="home-hero__bg" aria-hidden="true" />
        <div className="container home-hero__content">
          <span className="home-hero__eyebrow badge badge-accent">🎬 Your personal film journal</span>
          <h1 className="home-hero__title">
            Track, Rate &amp;<br />
            <span className="home-hero__accent">Review Movies</span>
          </h1>
          <p className="home-hero__sub">
            Discover films, build your watchlist, and find cinemas near you — all in one place.
          </p>
          <div className="home-hero__ctas">
            <Link to="/search" className="btn btn-primary home-hero__btn" id="hero-search-cta">
              🔍 Search Movies
            </Link>
            <Link to="/theatres" className="btn btn-secondary home-hero__btn" id="hero-theatres-cta">
              📍 Find Theatres
            </Link>
          </div>
        </div>
        <div className="home-hero__scroll-hint" aria-hidden="true">↓</div>
      </section>

      {/* ── Featured Films ── */}
      <section className="home-featured container" aria-labelledby="featured-heading">
        <div className="section-title">
          <h2 id="featured-heading">✦ Popular Films</h2>
          <span className="badge">Curated picks</span>
        </div>

        <div className="home-featured__grid">
          {FEATURED_MOVIES.map((movie) => (
            <Link
              key={movie.slug}
              to={`/movie/${movie.slug}`}
              className="home-movie-card card"
              id={`featured-${movie.slug}`}
              aria-label={`View details for ${movie.title}`}
            >
              <div className="home-movie-card__poster-wrap">
                <img
                  className="home-movie-card__poster"
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  loading="lazy"
                />
                <div className="home-movie-card__shine" aria-hidden="true" />
              </div>
              <div className="home-movie-card__info">
                <h3 className="home-movie-card__title">{movie.title}</h3>
                <p className="home-movie-card__meta">
                  {movie.year} &nbsp;·&nbsp; {movie.director}
                </p>
                <div className="home-movie-card__genres">
                  {movie.genres.map((g) => (
                    <span key={g} className="badge">{g}</span>
                  ))}
                </div>
                <p className="home-movie-card__rating">{movie.rating}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Features strip ── */}
      <section className="home-features container" aria-labelledby="features-heading">
        <div className="section-title">
          <h2 id="features-heading">✦ Everything you need</h2>
        </div>
        <div className="home-features__grid">
          {[
            { icon: '🔍', title: 'Live Movie Search', desc: 'Search any title from the OMDB database with instant debounced results.' },
            { icon: '📋', title: 'Personal Watchlist', desc: 'Save movies to your watchlist — persisted locally, always available.' },
            { icon: '📍', title: 'Theatres Near You', desc: 'Find cinemas within 50 km using your geolocation on a live map.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="home-feature-card card">
              <span className="home-feature-card__icon">{icon}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
