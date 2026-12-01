import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'colon_cookie_consent_v1';

interface CookieConsentBannerProps {
  onNotify?: (message: string) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onNotify }) => {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return;
    } catch {
      // Ignore storage restrictions
    }
    const timer = window.setTimeout(() => setVisible(true), 650);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (choice: 'accepted' | 'dismissed') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage restrictions
    }
    setClosing(true);
    window.setTimeout(() => {
      setVisible(false);
      setClosing(false);
      if (choice === 'accepted') {
        onNotify?.('Cookie preferences saved.');
      }
    }, 260);
  };

  if (!visible) return null;

  return (
    <div
      className={`cookie-pill ${closing ? 'cookie-pill--closing' : ''}`}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and privacy notice"
    >
      <p className="cookie-pill__text">
        By using this website you agree to our{' '}
        <Link to="/privacy-policy" className="cookie-pill__link">
          cookie &amp; privacy policy
        </Link>
        .
      </p>

      <div className="cookie-pill__actions">
        <button
          type="button"
          className="cookie-pill__btn cookie-pill__btn--dismiss"
          onClick={() => handleChoice('dismissed')}
        >
          Dismiss
        </button>
        <button
          type="button"
          className="cookie-pill__btn cookie-pill__btn--accept"
          onClick={() => handleChoice('accepted')}
        >
          Accept all
        </button>
      </div>
    </div>
  );
};
