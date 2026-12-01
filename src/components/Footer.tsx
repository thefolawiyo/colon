import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { ColonLogo } from './ColonLogo';
import {
  ICON_STROKE,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from './Icons';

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
    onNotify?.(`Subscribed ${email.trim()} to Colon’s quarterly dispatch.`);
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
                placeholder="Email for quarterly dispatches"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email for quarterly dispatches"
              />
              <button
                type="submit"
                className="footer__email-submit"
                aria-label="Subscribe with email"
              >
                <Send size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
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
                <FacebookIcon size={16} strokeWidth={ICON_STROKE} />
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
                <LinkedinIcon size={16} strokeWidth={ICON_STROKE} />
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
                <TwitterIcon size={16} strokeWidth={ICON_STROKE} />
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
                <YoutubeIcon size={16} strokeWidth={ICON_STROKE} />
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
                  FAQs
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
                  Studio Journal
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
            Integrated architecture, engineering, and turnkey development across North America, the
            UK, and West Africa.
          </p>
        </div>
      </div>
    </footer>
  );
};
