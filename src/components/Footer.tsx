import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ColonLogo } from './ColonLogo';
import { ASSETS } from '../data/siteData';

interface FooterProps {
  onNotify?: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNotify }) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onNotify?.('Please enter a valid email address.');
      return;
    }
    onNotify?.(`Subscribed ${email.trim()} to Colon updates.`);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />

      <div className="main-container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-mark">
                <ColonLogo />
              </span>
              <span className="footer__logo-text">Colon</span>
            </Link>

            <div className="footer__offices">
              <div className="footer__office">
                <p className="footer__office-title">Headquarters</p>
                <p className="footer__office-addr">
                  560 Mission St, Suite 1800, San Francisco, CA 94105
                </p>
              </div>
              <div className="footer__office">
                <p className="footer__office-title">Design &amp; Advisory Studio</p>
                <p className="footer__office-addr">14 Bourdillon Road, Ikoyi, Lagos</p>
              </div>
            </div>

            <form className="footer__email-box" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="footer__email-input"
                placeholder="Enter your email for updates"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Enter your email for updates"
              />
              <button
                type="submit"
                className="footer__email-submit"
                aria-label="Subscribe with email"
              >
                <span className="footer__icon-16">
                  <img className="svg-fit" src={ASSETS.sendPlaneFooter} alt="" />
                </span>
              </button>
            </form>

            <div className="footer__socials">
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on Facebook');
                }}
                className="footer__social-btn"
                aria-label="Facebook"
              >
                <span className="footer__social-icon">
                  <img className="svg-fit" src={ASSETS.socialFb} alt="" />
                </span>
              </a>
              <span className="footer__social-sep" aria-hidden="true" />
              <a
                href="#linkedin"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on LinkedIn');
                }}
                className="footer__social-btn"
                aria-label="LinkedIn"
              >
                <span className="footer__social-icon">
                  <img className="svg-fit" src={ASSETS.socialIn} alt="" />
                </span>
              </a>
              <span className="footer__social-sep" aria-hidden="true" />
              <a
                href="#twitter"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on X');
                }}
                className="footer__social-btn"
                aria-label="Twitter"
              >
                <span className="footer__social-icon">
                  <img className="svg-fit" src={ASSETS.socialTw} alt="" />
                </span>
              </a>
              <span className="footer__social-sep" aria-hidden="true" />
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on YouTube');
                }}
                className="footer__social-btn"
                aria-label="YouTube"
              >
                <span className="footer__social-icon">
                  <img className="svg-fit" src={ASSETS.socialYt} alt="" />
                </span>
              </a>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__col">
              <p className="footer__col-title">Navigation</p>
              <div className="footer__col-links">
                <Link to="/" className="footer__col-link">
                  Home
                </Link>
                <Link to="/projects" className="footer__col-link">
                  Properties
                </Link>
                <Link to="/about#testimonials" className="footer__col-link">
                  Testimonials
                </Link>
                <Link to="/#faq" className="footer__col-link">
                  FAQ’s
                </Link>
                <Link to="/privacy-policy" className="footer__col-link">
                  Privacy &amp; Terms
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <p className="footer__col-title">Company</p>
              <div className="footer__col-links">
                <Link to="/about#story" className="footer__col-link">
                  Our Story
                </Link>
                <Link to="/about#story" className="footer__col-link">
                  Our Values
                </Link>
                <Link to="/about#team" className="footer__col-link">
                  Leadership Team
                </Link>
                <Link to="/blog" className="footer__col-link">
                  News &amp; Insights
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <p className="footer__col-title">Services</p>
              <div className="footer__col-links">
                <Link to="/services" className="footer__col-link">
                  Residential Construction
                </Link>
                <Link to="/services" className="footer__col-link">
                  Commercial Development
                </Link>
                <Link to="/services" className="footer__col-link">
                  Property Management
                </Link>
                <Link to="/projects" className="footer__col-link">
                  Portfolio Map
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <p className="footer__col-title">Contact</p>
              <div className="footer__col-links">
                <Link to="/contact#inquiry" className="footer__col-link">
                  Project Inquiry
                </Link>
                <Link to="/contact#office" className="footer__col-link">
                  Our Offices
                </Link>
                <a href="mailto:hello@colon.studio" className="footer__col-link">
                  hello@colon.studio
                </a>
                <a href="tel:+11234567890" className="footer__col-link">
                  +1 (123) 456-7890
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom-bar">
          <p className="footer__copyright">© 2026 Colon. All Rights Reserved.</p>
          <p className="footer__legal-note">
            Architectural design, construction &amp; portfolio management across residential and
            commercial developments.
          </p>
        </div>
      </div>
    </footer>
  );
};
