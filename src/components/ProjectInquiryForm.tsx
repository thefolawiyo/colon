import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  ChevronDown,
  Phone,
  Mail,
  CircleDollarSign,
  MapPin,
  Building2,
  MessageSquare,
  Send,
  Check,
  Link2,
  Download,
  Search,
} from 'lucide-react';
import { ICON_STROKE, FacebookIcon, InstagramIcon, LinkedinIcon } from './Icons';
import { useLiveReadingProgress } from './MotionPrimitives';

interface CountryOption {
  code: string;
  name: string;
  dial: string;
  flag: string;
}

const COUNTRY_OPTIONS: CountryOption[] = [
  { code: 'US', name: 'United States', dial: '+1', flag: '🇺🇸' },
  { code: 'NG', name: 'Nigeria', dial: '+234', flag: '🇳🇬' },
  { code: 'GB', name: 'United Kingdom', dial: '+44', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', dial: '+1', flag: '🇨🇦' },
  { code: 'GH', name: 'Ghana', dial: '+233', flag: '🇬🇭' },
  { code: 'ZA', name: 'South Africa', dial: '+27', flag: '🇿🇦' },
  { code: 'KE', name: 'Kenya', dial: '+254', flag: '🇰🇪' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', flag: '🇦🇪' },
  { code: 'CM', name: 'Cameroon', dial: '+237', flag: '🇨🇲' },
  { code: 'FR', name: 'France', dial: '+33', flag: '🇫🇷' },
  { code: 'DE', name: 'Germany', dial: '+49', flag: '🇩🇪' },
  { code: 'AU', name: 'Australia', dial: '+61', flag: '🇦🇺' },
  { code: 'NL', name: 'Netherlands', dial: '+31', flag: '🇳🇱' },
  { code: 'IE', name: 'Ireland', dial: '+353', flag: '🇮🇪' },
  { code: 'CH', name: 'Switzerland', dial: '+41', flag: '🇨🇭' },
  { code: 'SG', name: 'Singapore', dial: '+65', flag: '🇸🇬' },
];

interface ProjectInquiryFormProps {
  showLocationSelect?: boolean;
  compact?: boolean;
  onNotify?: (message: string) => void;
}

export const ProjectInquiryForm: React.FC<ProjectInquiryFormProps> = ({
  showLocationSelect = true,
  compact = false,
  onNotify,
}) => {
  const [name, setName] = useState('');
  const [country, setCountry] = useState<CountryOption>(COUNTRY_OPTIONS[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const countryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!countryOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCountryOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [countryOpen]);

  const filteredCountries = COUNTRY_OPTIONS.filter((c) => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.dial.includes(q) ||
      c.code.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      onNotify?.('Please enter your name and email address.');
      return;
    }
    if (!agreed) {
      onNotify?.('Please accept the Terms of Use and Privacy Policy to continue.');
      return;
    }
    onNotify?.(`Brief received, ${name.trim()}. A project director will reply within one business day.`);
    setName('');
    setPhone('');
    setEmail('');
    setBudget('');
    setLocation('');
    setService('');
    setMessage('');
    setAgreed(false);
  };

  return (
    <form
      className={`inquiry-card glass ${compact ? 'inquiry-card--compact' : ''}`}
      onSubmit={handleSubmit}
    >
      <div className="inquiry-row">
        <label className="inquiry-field">
          <User size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
          <input
            type="text"
            className="inquiry-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <div className="inquiry-phone-group">
          <div className="inquiry-country-wrap" ref={countryRef}>
            <button
              type="button"
              className={`inquiry-flag-box inquiry-flag-btn ${
                countryOpen ? 'inquiry-flag-btn--open' : ''
              }`}
              aria-label={`Country code: ${country.name} (${country.dial})`}
              aria-haspopup="listbox"
              aria-expanded={countryOpen}
              onClick={() => {
                setCountryOpen((prev) => !prev);
                setCountrySearch('');
              }}
            >
              <span className="inquiry-flag-emoji" aria-hidden="true">
                {country.flag}
              </span>
              <span className="inquiry-flag-dial">{country.dial}</span>
              <ChevronDown
                size={15}
                strokeWidth={ICON_STROKE}
                className={`inquiry-field__icon inquiry-flag-chev ${
                  countryOpen ? 'inquiry-flag-chev--open' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {countryOpen && (
              <div className="inquiry-country-menu" role="listbox" aria-label="Select country code">
                <div className="inquiry-country-search">
                  <Search size={14} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
                  <input
                    type="text"
                    className="inquiry-country-search-input"
                    placeholder="Search country or code..."
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="inquiry-country-list">
                  {filteredCountries.length === 0 ? (
                    <p className="inquiry-country-empty">No matching country</p>
                  ) : (
                    filteredCountries.map((item) => {
                      const isSelected = item.code === country.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          className={`inquiry-country-item ${
                            isSelected ? 'inquiry-country-item--active' : ''
                          }`}
                          onClick={() => {
                            setCountry(item);
                            setCountryOpen(false);
                          }}
                        >
                          <span className="inquiry-flag-emoji" aria-hidden="true">
                            {item.flag}
                          </span>
                          <span className="inquiry-country-name">{item.name}</span>
                          <span className="inquiry-country-dial">{item.dial}</span>
                          {isSelected && (
                            <Check size={14} strokeWidth={2.2} className="inquiry-country-check" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          <label className="inquiry-field">
            <Phone size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
            <input
              type="tel"
              className="inquiry-input"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
        </div>

        <label className="inquiry-field">
          <Mail size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
          <input
            type="email"
            className="inquiry-input"
            placeholder="Work or personal email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      </div>

      <div className="inquiry-row">
        <label className="inquiry-field">
          <CircleDollarSign size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
          <select
            className={`inquiry-select ${budget ? 'has-value' : ''}`}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            aria-label="Estimated project budget"
          >
            <option value="">Estimated budget</option>
            <option value="$250K - $500K">$250K - $500K</option>
            <option value="$500K - $1M">$500K - $1M</option>
            <option value="$1M - $5M">$1M - $5M</option>
            <option value="$5M+">$5M+</option>
          </select>
          <ChevronDown size={16} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
        </label>

        {showLocationSelect && (
          <label className="inquiry-field">
            <MapPin size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
            <select
              className={`inquiry-select ${location ? 'has-value' : ''}`}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Project region"
            >
              <option value="">Project region</option>
              <option value="San Francisco & Atlanta, USA">San Francisco &amp; Atlanta, USA</option>
              <option value="Ikoyi, Lagos & Accra, Africa">Ikoyi, Lagos &amp; Accra, Africa</option>
              <option value="London, United Kingdom">London, United Kingdom</option>
              <option value="Toronto, Canada">Toronto, Canada</option>
              <option value="Other Global Region">Other Global Region</option>
            </select>
            <ChevronDown size={16} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
          </label>
        )}

        <label className="inquiry-field">
          <Building2 size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
          <select
            className={`inquiry-select ${service ? 'has-value' : ''}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-label="Project scope"
          >
            <option value="">Project scope</option>
            <option value="Residential Construction">Residential Construction</option>
            <option value="Commercial Construction">Commercial Construction</option>
            <option value="Property Management">Property Management</option>
            <option value="Development Services">Development Services</option>
            <option value="Renovations">Renovations</option>
          </select>
          <ChevronDown size={16} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
        </label>
      </div>

      <label className="inquiry-field inquiry-textarea-wrap">
        <MessageSquare size={18} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
        <textarea
          className="inquiry-textarea"
          placeholder="Share your site location, target timeline, and architectural vision..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <div className="inquiry-bottom">
        <div
          className="inquiry-checkbox-label"
          role="checkbox"
          aria-checked={agreed}
          tabIndex={0}
          onClick={() => setAgreed((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setAgreed((prev) => !prev);
            }
          }}
        >
          <span
            className={`inquiry-checkbox-box ${agreed ? 'inquiry-checkbox-box--checked' : ''}`}
          >
            {agreed ? <Check size={13} strokeWidth={2.25} aria-hidden="true" /> : null}
          </span>
          <span className="inquiry-checkbox-text" onClick={(e) => e.stopPropagation()}>
            <span onClick={() => setAgreed((prev) => !prev)}>I accept the </span>
            <Link to="/privacy-policy">Terms of Use</Link>
            <span onClick={() => setAgreed((prev) => !prev)}> and </span>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </span>
        </div>

        <button type="submit" className="inquiry-send-btn">
          <span>Submit Brief</span>
          <Send size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

export const DetailSidebar: React.FC<{
  boxTitle: string;
  items: Array<{ label: string; anchorId?: string }>;
  numbered?: boolean;
  readTimeLabel: string;
  onNotify?: (message: string) => void;
}> = ({ boxTitle, items, numbered = false, readTimeLabel, onNotify }) => {
  const readingPct = useLiveReadingProgress();

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    onNotify?.('Link copied to clipboard.');
  };

  return (
    <aside className="detail-sidebar">
      <div className="detail-sidebar__card glass">
        <h3 className="detail-sidebar__heading">{boxTitle}</h3>
        <div className="detail-sidebar__divider" aria-hidden="true" />
        <div className="detail-sidebar__list">
          {items.map((item, idx) =>
            item.anchorId ? (
              <a
                key={item.label}
                href={`#${item.anchorId}`}
                className="detail-sidebar__list-item detail-sidebar__list-item--clickable"
              >
                {numbered ? `${idx + 1}. ${item.label}` : item.label}
              </a>
            ) : (
              <p key={item.label} className="detail-sidebar__list-item">
                {numbered ? `${idx + 1}. ${item.label}` : item.label}
              </p>
            )
          )}
        </div>
      </div>

      <div className="detail-sidebar__share glass">
        <span className="detail-sidebar__share-label">Share</span>
        <div className="detail-sidebar__share-icons">
          <button
            type="button"
            className="detail-sidebar__share-btn"
            onClick={handleCopy}
            aria-label="Copy link"
          >
            <Link2 size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="detail-sidebar__share-btn"
            onClick={() => onNotify?.('Brochure prepared for download.')}
            aria-label="Download summary"
          >
            <Download size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="detail-sidebar__share-btn"
            onClick={() => onNotify?.('Shared on Facebook.')}
            aria-label="Share on Facebook"
          >
            <FacebookIcon size={16} strokeWidth={ICON_STROKE} />
          </button>
          <button
            type="button"
            className="detail-sidebar__share-btn"
            onClick={() => onNotify?.('Shared on Instagram.')}
            aria-label="Share on Instagram"
          >
            <InstagramIcon size={16} strokeWidth={ICON_STROKE} />
          </button>
          <button
            type="button"
            className="detail-sidebar__share-btn"
            onClick={() => onNotify?.('Shared on LinkedIn.')}
            aria-label="Share on LinkedIn"
          >
            <LinkedinIcon size={16} strokeWidth={ICON_STROKE} />
          </button>
        </div>
      </div>

      <div className="detail-sidebar__readtime glass">
        <div className="detail-sidebar__readtime-row">
          <span className="detail-sidebar__share-label">Reading time</span>
          <span className="detail-sidebar__readtime-val">{readTimeLabel}</span>
        </div>
        <div className="detail-sidebar__progress-track">
          <div className="detail-sidebar__progress-fill" style={{ width: `${readingPct}%` }} />
        </div>
      </div>

      <div className="detail-sidebar__cta glass-ink glass-3d">
        <span className="eyebrow-badge eyebrow-badge--on-dark">Advisory</span>
        <p className="detail-sidebar__cta-title">Planning a build?</p>
        <p className="detail-sidebar__cta-sub">
          Review feasibility, timelines, and budget with a senior project director.
        </p>
        <Link to="/contact" className="btn-orange btn-orange--med-16">
          Book a Director Call
        </Link>
      </div>
    </aside>
  );
};
