import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Footer.css';

const FOOTER_LINKS = [
  { to: '/',         label: 'Home'    },
  { to: '/search',   label: 'Search'  },
  { to: '/theatres', label: 'Theatres'},
  { to: '/contact',  label: 'Contact' },
  { to: '/login',    label: 'Login'   },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">🎬 MovieLog</Link>
          <p className="footer__tagline">Track • Rate • Review</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {FOOTER_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className="footer__link" end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>

        <p className="footer__copy">© {new Date().getFullYear()} MovieLog | WP-I</p>
      </div>
    </footer>
  );
}
