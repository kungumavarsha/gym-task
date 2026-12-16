import { useState } from 'react';
import { SocialIcon } from './Icons';

export default function Footer({ onNavigate, onBookCall }) {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setIsError(true);
      setStatusMessage('Please enter a valid email address.');
      return;
    }
    setIsError(false);
    setStatusMessage('Subscribed! Early class spots & drops will arrive in your inbox.');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />

      <div className="container footer__top">
        <div className="footer__brand-col">
          <a
            href="#home"
            className="footer__logo"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            FITBEGIN
          </a>

          <p className="footer__tagline">
            Elevated coaching, smart recovery, and motivating spaces built for
            bold, confident athletes.
          </p>

          <div className="footer__status-card">
            <span className="footer__status-dot" aria-hidden="true" />
            <div className="footer__status-text">
              <span className="footer__status-kicker">STUDIO ACCESS</span>
              <span className="footer__status-sub">All clubs</span>
              <strong className="footer__status-live">active now</strong>
            </div>
          </div>

          <div className="footer__socials">
            <a href="#footer-social" className="footer__social-btn" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              <SocialIcon name="instagram" />
            </a>
            <a href="#footer-social" className="footer__social-btn" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
              <SocialIcon name="linkedin" />
            </a>
            <a href="#footer-social" className="footer__social-btn" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
              <SocialIcon name="youtube" />
            </a>
          </div>
        </div>

        <div className="footer__links-col">
          <h4 className="footer__col-title">EXPLORE</h4>
          <ul className="footer__list">
            <li>
              <button type="button" className="footer__link-btn" onClick={onBookCall}>
                Free Trials
              </button>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
              >
                Signature Classes
              </a>
            </li>
            <li>
              <a
                href="#facilities"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('facilities');
                }}
              >
                Recovery
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
              >
                Nutrition
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__links-col">
          <h4 className="footer__col-title">COMPANY</h4>
          <ul className="footer__list">
            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('testimonials');
                }}
              >
                Press &amp; Awards
              </a>
            </li>
            <li>
              <a href="#privacy" onClick={(e) => e.preventDefault()}>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" onClick={(e) => e.preventDefault()}>
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__newsletter-col">
          <h4 className="footer__col-title">SIGNAL ALERTS</h4>
          <p className="footer__newsletter-desc">
            Drop your email for early class spots, new gym drops, and
            member-only perks.
          </p>

          <form className="footer__form" onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address for alerts"
              className="footer__input"
            />
            <button type="submit" className="footer__submit">
              Notify
            </button>
          </form>

          {statusMessage ? (
            <p className={`footer__feedback ${isError ? 'is-error' : 'is-success'}`}>
              {statusMessage}
            </p>
          ) : (
            <p className="footer__helper">
              Weekly curated workout insights — zero spam.
            </p>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 FITBEGIN. All rights reserved.</span>
        <span>
          Precision coaching for <strong>Modern Athletes</strong>
        </span>
      </div>
    </footer>
  );
}
