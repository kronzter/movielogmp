import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage        from './pages/HomePage';
import SearchPage      from './pages/SearchPage';
import MovieDetailPage from './pages/MovieDetailPage';
import ContactPage     from './pages/ContactPage';
import LoginPage       from './pages/LoginPage';
import TheatresPage    from './pages/TheatresPage';

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/"                   element={<HomePage />} />
        <Route path="/search"             element={<SearchPage />} />
        <Route path="/movie/:slug"        element={<MovieDetailPage />} />
        <Route path="/contact"            element={<ContactPage />} />
        <Route path="/login"              element={<LoginPage />} />
        <Route path="/theatres"           element={<TheatresPage />} />
        {/* Catch-all → redirect home */}
        <Route path="*"                   element={<HomePage />} />
      </Routes>

      <Footer />
    </>
  );
}