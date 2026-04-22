import React, { useState } from 'react';
import './ContactPage.css';

function useField(initial = '') {
  const [value, setValue]   = useState(initial);
  const [error, setError]   = useState('');
  const [touched, setTouched] = useState(false);
  return { value, error, touched, setValue, setError, setTouched };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactPage() {
  const name     = useField();
  const email    = useField();
  const category = useField();
  const message  = useField();
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let ok = true;
    if (name.value.trim().length < 2) {
      name.setError('Name must be at least 2 characters.'); ok = false;
    } else { name.setError(''); }

    if (!isValidEmail(email.value.trim())) {
      email.setError('Enter a valid email address.'); ok = false;
    } else { email.setError(''); }

    if (!category.value) {
      category.setError('Please select a category.'); ok = false;
    } else { category.setError(''); }

    if (message.value.trim().length < 10) {
      message.setError('Message must be at least 10 characters.'); ok = false;
    } else { message.setError(''); }

    return ok;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    [name, email, category, message].forEach((f) => f.setTouched(true));
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    [name, email, category, message].forEach((f) => {
      f.setValue('');
      f.setError('');
      f.setTouched(false);
    });
    setSubmitted(false);
  };

  return (
    <main className="page-content contact-page">
      <div className="container">

        <div className="contact-page__header">
          <h1>Contact Us</h1>
          <p>We'd love to hear from fellow movie lovers 🎬</p>
        </div>

        <div className="contact-page__layout">

          {/* Info panel */}
          <aside className="contact-info card">
            <h2>Get in touch</h2>
            <ul className="contact-info__list">
              {[
                { icon: '✉️', label: 'Email',    value: 'support@movielog.com' },
                { icon: '📞', label: 'Phone',    value: '+91 98765 43210' },
                { icon: '📍', label: 'Location', value: 'Mumbai, India' },
              ].map(({ icon, label, value }) => (
                <li key={label} className="contact-info__item">
                  <span className="contact-info__icon">{icon}</span>
                  <div>
                    <strong>{label}</strong>
                    <p>{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          {/* Feedback form */}
          <section className="contact-form-section card" aria-labelledby="form-heading">
            <h2 id="form-heading">Send us feedback</h2>

            {submitted ? (
              <div className="contact-form__success" role="alert">
                <span className="contact-form__success-icon">✅</span>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out. We'll get back to you shortly.</p>
                <button className="btn btn-secondary" onClick={handleReset} style={{ marginTop: 16 }}>
                  Send another
                </button>
              </div>
            ) : (
              <form
                id="contactForm"
                onSubmit={handleSubmit}
                onReset={handleReset}
                noValidate
              >
                <div className="contact-form__fields">
                  {/* Name */}
                  <div className="field-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name.value}
                      className={name.touched && name.error ? 'invalid' : ''}
                      onChange={(e) => name.setValue(e.target.value)}
                      onBlur={() => { name.setTouched(true); validate(); }}
                    />
                    <span className="error-msg" role="alert">{name.error}</span>
                  </div>

                  {/* Email */}
                  <div className="field-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="name@example.com"
                      value={email.value}
                      className={email.touched && email.error ? 'invalid' : ''}
                      onChange={(e) => email.setValue(e.target.value)}
                      onBlur={() => { email.setTouched(true); validate(); }}
                    />
                    <span className="error-msg" role="alert">{email.error}</span>
                  </div>

                  {/* Category */}
                  <div className="field-group">
                    <label htmlFor="contact-category">Category</label>
                    <select
                      id="contact-category"
                      value={category.value}
                      className={category.touched && category.error ? 'invalid' : ''}
                      onChange={(e) => { category.setValue(e.target.value); category.setError(''); }}
                    >
                      <option value="">-- Select Category --</option>
                      <option value="General Feedback">General Feedback</option>
                      <option value="Bug Report">Bug Report</option>
                      <option value="Movie Suggestion">Movie Suggestion</option>
                    </select>
                    <span className="error-msg" role="alert">{category.error}</span>
                  </div>

                  {/* Message */}
                  <div className="field-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Write your message here…"
                      value={message.value}
                      className={message.touched && message.error ? 'invalid' : ''}
                      onChange={(e) => message.setValue(e.target.value)}
                      onBlur={() => { message.setTouched(true); validate(); }}
                    />
                    <span className="error-msg" role="alert">{message.error}</span>
                  </div>
                </div>

                <div className="contact-form__actions">
                  <button type="submit" id="contact-submit" className="btn btn-primary">Submit Feedback</button>
                  <button type="reset" id="contact-reset"  className="btn btn-secondary">Reset</button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
