import React, { useState } from 'react';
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
} from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { ICON_STROKE, FacebookIcon, InstagramIcon, LinkedinIcon } from './Icons';
import { useLiveReadingProgress } from './MotionPrimitives';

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
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      onNotify?.('Please enter your name and business email.');
      return;
    }
    if (!agreed) {
      onNotify?.('Please agree to the Terms of Use and Privacy Policy.');
      return;
    }
    onNotify?.(`Thank you, ${name.trim()}! Our team will reach out shortly.`);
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
          <div className="inquiry-flag-box" aria-label="Country code">
            <span className="inquiry-flag-circle" aria-hidden="true">
              <span className="inquiry-flag-left">
                <img className="svg-fit" src={ASSETS.countryFlagLeft} alt="" />
              </span>
              <span className="inquiry-flag-mid">
                <img className="svg-fit" src={ASSETS.countryFlagMid} alt="" />
              </span>
              <span className="inquiry-flag-right">
                <img className="svg-fit" src={ASSETS.countryFlagRight} alt="" />
              </span>
              <span
                style={{
                  position: 'absolute',
                  inset: '36.67% 45.77% 48.59% 45.77%',
                }}
              >
                <img className="svg-fit" src={ASSETS.countryStar0} alt="" />
              </span>
              <span
                style={{
                  position: 'absolute',
                  inset: '39.93% 40.37% 44.69% 47.7%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  className="svg-fit"
                  style={{ transform: 'rotate(77.78deg)' }}
                  src={ASSETS.countryStar1}
                  alt=""
                />
              </span>
              <span
                style={{
                  position: 'absolute',
                  inset: '45.16% 41.31% 35.41% 45.89%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  className="svg-fit"
                  style={{ transform: 'rotate(132.54deg)' }}
                  src={ASSETS.countryStar2}
                  alt=""
                />
              </span>
              <span
                style={{
                  position: 'absolute',
                  inset: '45.16% 45.89% 35.41% 41.31%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  className="svg-fit"
                  style={{ transform: 'rotate(-132.54deg)' }}
                  src={ASSETS.countryStar3}
                  alt=""
                />
              </span>
              <span
                style={{
                  position: 'absolute',
                  inset: '39.93% 47.7% 44.69% 40.37%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  className="svg-fit"
                  style={{ transform: 'rotate(-77.78deg)' }}
                  src={ASSETS.countryStar4}
                  alt=""
                />
              </span>
            </span>
            <ChevronDown size={16} strokeWidth={ICON_STROKE} className="inquiry-field__icon" aria-hidden="true" />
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
            placeholder="Business Email"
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
            aria-label="Select budget"
          >
            <option value="">Select budget</option>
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
              aria-label="Preferred Location"
            >
              <option value="">Preferred Location</option>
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
            aria-label="Service you are interested in"
          >
            <option value="">Service you are interested in</option>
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
          placeholder="Tell us about your site, timeline, and architectural goals..."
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
            <span onClick={() => setAgreed((prev) => !prev)}>I agree with </span>
            <Link to="/privacy-policy">Terms of Use</Link>
            <span onClick={() => setAgreed((prev) => !prev)}> and </span>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </span>
        </div>

        <button type="submit" className="inquiry-send-btn">
          <span>Send Message</span>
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
        <p className="detail-sidebar__cta-title">Have a project in mind?</p>
        <p className="detail-sidebar__cta-sub">
          Schedule a complimentary consultation with our architectural team.
        </p>
        <Link to="/contact" className="btn-orange btn-orange--med-16">
          Schedule a free call
        </Link>
      </div>
    </aside>
  );
};
