import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(pw) {
  return pw.length >= 8
    && /[A-Z]/.test(pw)
    && /[a-z]/.test(pw)
    && /\d/.test(pw)
    && /[@$!%*?&]/.test(pw);
}

export default function LoginPage() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [passErr,  setPassErr]  = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const validateEmail = (val = email) => {
    if (!isValidEmail(val.trim())) {
      setEmailErr('Please enter a valid email address.'); return false;
    }
    setEmailErr(''); return true;
  };

  const validatePassword = (val = password) => {
    if (val.length < 8) {
      setPassErr('Password must be at least 8 characters.'); return false;
    }
    if (!isStrongPassword(val)) {
      setPassErr('Must include uppercase, lowercase, number, and special character (@$!%*?&).');
      return false;
    }
    setPassErr(''); return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailOk = validateEmail();
    const passOk  = validatePassword();
    if (emailOk && passOk) setLoggedIn(true);
  };

  if (loggedIn) {
    return (
      <main className="page-content login-page">
        <div className="container">
          <div className="login-success card" role="alert">
            <span className="login-success__icon">🎬</span>
            <h2>Welcome back!</h2>
            <p>You've successfully signed in to MovieLog.</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Go to Home</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-content login-page">
      <div className="container">

        <div className="login-card card" id="login-form-container">
          <div className="login-card__header">
            <span className="login-card__icon">🎬</span>
            <h1>Sign in to MovieLog</h1>
            <p>Access your watchlist and reviews</p>
          </div>

          <form id="loginForm" onSubmit={handleSubmit} noValidate>
            <div className="login-card__fields">

              {/* Email */}
              <div className="field-group">
                <label htmlFor="loginEmail">Email Address</label>
                <input
                  id="loginEmail"
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  autoComplete="email"
                  value={email}
                  className={emailErr ? 'invalid' : ''}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => validateEmail()}
                />
                <span id="loginEmailError" className="error-msg" role="alert">{emailErr}</span>
              </div>

              {/* Password */}
              <div className="field-group">
                <label htmlFor="loginPassword">Password</label>
                <div className="login-card__pass-wrap">
                  <input
                    id="loginPassword"
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    className={passErr ? 'invalid' : ''}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => validatePassword()}
                  />
                  <button
                    type="button"
                    className="login-card__eye"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
                <span id="loginPasswordError" className="error-msg" role="alert">{passErr}</span>
              </div>
            </div>

            <p className="login-card__hint">
              Password must be 8+ characters with uppercase, lowercase, number &amp; special character.
            </p>

            <div className="login-card__actions">
              <button type="submit" id="login-submit" className="btn btn-primary login-card__submit">
                Login
              </button>
              <button
                type="button"
                id="loginResetBtn"
                className="btn btn-secondary"
                onClick={() => {
                  setEmail(''); setPassword('');
                  setEmailErr(''); setPassErr('');
                }}
              >
                Reset
              </button>
            </div>
          </form>
        </div>

      </div>
    </main>
  );
}
