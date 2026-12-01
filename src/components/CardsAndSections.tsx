import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Star,
  Play,
  Pause,
  ArrowLeft,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { PropertyCinemaReel } from './PropertyCinemaReel';
import { ICON_STROKE } from './Icons';
import {
  ASSETS,
  PropertyItem,
  BlogPostItem,
  TeamMemberItem,
  TESTIMONIALS,
  FAQS,
} from '../data/siteData';

export const PropertyCard: React.FC<{ property: PropertyItem; linkTo?: string }> = ({
  property,
  linkTo,
}) => {
  const [reelActive, setReelActive] = useState(false);
  const target = linkTo || `/project-details?project=${encodeURIComponent(property.slug)}`;
  const hasReel = property.angles && property.angles.length > 1;

  return (
    <article
      className="property-card"
      onMouseEnter={() => setReelActive(true)}
      onMouseLeave={() => setReelActive(false)}
      onFocusCapture={() => setReelActive(true)}
      onBlurCapture={() => setReelActive(false)}
    >
      <Link to={target} className="property-card__img-wrap">
        <img className="property-card__img" src={property.image} alt={property.title} />
        {hasReel && reelActive && (
          <PropertyCinemaReel
            angles={property.angles}
            alt={property.title}
            autoPlay={true}
            intervalMs={1800}
            isVisible={true}
            className="property-card__reel-overlay"
          />
        )}
        {hasReel && (
          <span className="property-card__reel-pill glass-dark">
            <span className="hero-angle-strip__dot" aria-hidden="true" />
            {reelActive ? 'Playing Reel' : `${property.angles.length} Angles`}
          </span>
        )}
      </Link>

      <div className="property-card__body">
        <div className="property-card__kicker-row">
          <span className="property-card__kicker">
            <span className="card-accent-dot" aria-hidden="true" />
            <span>
              {property.type} · {property.costRange}
            </span>
          </span>
          <span className="card-chip">{property.tag}</span>
        </div>

        <div className="property-card__head-row">
          <div className="property-card__text">
            <h3 className="property-card__title">
              <Link to={target}>{property.title}</Link>
            </h3>
            <p className="property-card__desc">{property.description}</p>
          </div>
        </div>

        <div className="property-card__footer">
          <div className="property-card__location">
            <span className="property-card__pin">
              <MapPin size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
            </span>
            <span className="property-card__loc-text">{property.location}</span>
          </div>
          <Link to={target} className="card-inline-cta">
            <span>View Property</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export const ServiceCard: React.FC<{
  title: string;
  description: string;
  image: string;
  category: string;
  index: number;
  linkTo?: string;
}> = ({ title, description, image, category, index, linkTo = '/services' }) => {
  const numLabel = `0${index + 1}`;
  return (
    <article className="service-card">
      <Link to={linkTo} className="service-card__img-wrap">
        <img className="service-card__img" src={image} alt={title} />
      </Link>

      <div className="service-card__body">
        <div className="service-card__kicker-row">
          <span className="service-card__kicker">
            <span className="card-accent-dot" aria-hidden="true" />
            <span>
              {numLabel} · {category}
            </span>
          </span>
          <span className="card-chip">Turnkey Scope</span>
        </div>

        <div className="service-card__head-row">
          <div className="service-card__text">
            <h3 className="service-card__title">
              <Link to={linkTo}>{title}</Link>
            </h3>
            <p className="service-card__desc">{description}</p>
          </div>
        </div>

        <div className="service-card__footer">
          <span className="property-card__loc-text">Design · Engineering · Build</span>
          <Link to={linkTo} className="card-inline-cta">
            <span>Explore</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export const BlogCard: React.FC<{
  post: BlogPostItem;
  readMoreLabel?: string;
  gap32?: boolean;
}> = ({ post, readMoreLabel = 'Read article', gap32 = false }) => {
  const target = `/blog-details?article=${encodeURIComponent(post.slug)}`;
  const cleanLabel = readMoreLabel.replace(/\s*→$/, '');
  return (
    <article className={`blog-card ${gap32 ? 'blog-card--gap-32' : ''}`}>
      <Link to={target} className="blog-card__img-wrap">
        <img className="blog-card__img" src={post.image} alt={post.title} />
      </Link>

      <div className="blog-card__details">
        <div className="blog-card__kicker-row">
          <span className="blog-card__kicker">
            <span className="card-accent-dot" aria-hidden="true" />
            <span>{post.filterCategory}</span>
          </span>
          <span className="card-chip">{post.tag}</span>
        </div>

        <div className="blog-card__head-row">
          <h3 className="blog-card__title">
            <Link to={target}>{post.title}</Link>
          </h3>
          {post.excerpt ? <p className="blog-card__excerpt">{post.excerpt}</p> : null}
        </div>

        <div className="blog-card__footer">
          <div className="blog-card__date">
            <span className="blog-card__cal">
              <Calendar size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
            </span>
            <span className="blog-card__date-text">{post.date}</span>
          </div>
          <Link to={target} className="card-inline-cta">
            <span>{cleanLabel}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export const TeamCard: React.FC<{ member: TeamMemberItem }> = ({ member }) => {
  return (
    <article className="team-card">
      <div className="team-card__img-wrap">
        <img className="team-card__img" src={member.image} alt={member.name} />
      </div>

      <div className="team-card__body">
        <div className="team-card__kicker-row">
          <span className="team-card__kicker">
            <span className="card-accent-dot" aria-hidden="true" />
            <span>{member.role}</span>
          </span>
          <span className="card-chip">{member.location}</span>
        </div>

        <div className="team-card__head-row">
          <h3 className="team-card__name">{member.name}</h3>
        </div>

        <p className="team-card__bio">{member.bio}</p>
      </div>
    </article>
  );
};

const TESTIMONIAL_DURATION_MS = 6500;

export const TestimonialsSection: React.FC<{ id?: string; island?: boolean }> = ({
  id = 'testimonials',
  island = true,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const portraitCardRef = useRef<HTMLDivElement | null>(null);
  const portraitSheenRef = useRef<HTMLDivElement | null>(null);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex];
  const effectivelyPaused = isPaused || isHoverPaused;

  const goTo = useCallback(
    (nextIdx: number, dir?: 'next' | 'prev') => {
      const normalized = ((nextIdx % total) + total) % total;
      if (normalized === activeIndex) return;
      setDirection(dir ?? (normalized > activeIndex ? 'next' : 'prev'));
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    setDirection('next');
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection('prev');
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (effectivelyPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setTimeout(handleNext, TESTIMONIAL_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, effectivelyPaused, handleNext]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = portraitCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 7).toFixed(2);
    const ry = ((px - 0.5) * 7).toFixed(2);
    card.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    if (portraitSheenRef.current) {
      portraitSheenRef.current.style.background = `radial-gradient(circle 260px at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.2), transparent 65%)`;
    }
  };

  const resetTilt = () => {
    if (portraitCardRef.current) {
      portraitCardRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const content = (
    <div
      className="main-container tstage"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      {/* Top Editorial Header Row */}
      <div className="tstage__header">
        <div className="tstage__header-left">
          <span className="eyebrow-badge">Client Stories</span>
          <h2 className="testimonials-sec__title">What our clients say</h2>
          <p className="tstage__sub">
            Generational residences and commercial landmarks crafted with homeowners and executives
            across America, Africa, the UK, and Canada.
          </p>
        </div>

        <div className="tstage__header-right">
          <div className="ratings-badge tstage__rating-pill">
            <div className="ratings-badge__avatars">
              <img
                className="ratings-badge__avatar"
                src={ASSETS.ratingAvatar1}
                alt="Client in San Francisco, USA"
              />
              <img
                className="ratings-badge__avatar"
                src={ASSETS.ratingAvatar2}
                alt="Client in London, UK"
              />
              <img
                className="ratings-badge__avatar"
                src={ASSETS.ratingAvatar3}
                alt="Client in Ikoyi, Lagos"
              />
              <img
                className="ratings-badge__avatar"
                src={ASSETS.ratingAvatar4}
                alt="Client in Toronto, Canada"
              />
            </div>
            <div className="ratings-badge__info">
              <span
                className="ratings-badge__stars"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: 'var(--color-accent)' }}
                aria-label="4.9 out of 5 stars"
              >
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    strokeWidth={ICON_STROKE}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span className="ratings-badge__label">4.9/5 · Global Client Rating</span>
            </div>
          </div>

          <div className="tstage__controls">
            <span className="tstage__counter" aria-live="polite">
              <span className="tstage__counter-cur">0{activeIndex + 1}</span>
              <span className="tstage__counter-sep">/</span>
              <span className="tstage__counter-tot">0{total}</span>
            </span>

            <button
              type="button"
              className="tstage__ctrl-btn"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
              title={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
            >
              {isPaused ? (
                <Play size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
              ) : (
                <Pause size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="tstage__ctrl-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="tstage__ctrl-btn tstage__ctrl-btn--primary"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Editorial Stage */}
      <div className="tstage__spotlight">
        {/* Left: Interactive 3D Portrait & Project Dossier */}
        <div
          ref={portraitCardRef}
          className="tstage__portrait-card"
          onMouseMove={handlePortraitMove}
          onMouseLeave={resetTilt}
        >
          <div className="tstage__portrait-media">
            {TESTIMONIALS.map((item, idx) => (
              <img
                key={item.id}
                className={`tstage__portrait-img ${
                  idx === activeIndex ? 'tstage__portrait-img--active' : ''
                }`}
                src={item.image}
                alt={item.author}
              />
            ))}
            <div className="tstage__portrait-scrim" aria-hidden="true" />
            <div ref={portraitSheenRef} className="tstage__portrait-sheen" aria-hidden="true" />
          </div>

          <div
            key={`meta-${active.id}`}
            className={`tstage__portrait-glass tstage__anim--${direction}`}
          >
            <div className="tstage__portrait-glass-top">
              <span className="tstage__live-chip">
                <span className="tstage__live-dot" aria-hidden="true" />
                <span>{active.highlight || 'Verified Client'}</span>
              </span>
              {active.year && <span className="tstage__year-chip">{active.year}</span>}
            </div>
            <div className="tstage__portrait-glass-foot">
              <p className="tstage__project-label">{active.project || 'Colon Residence'}</p>
              <p className="tstage__project-loc">{active.location || active.role}</p>
            </div>
          </div>
        </div>

        {/* Right: Animated Pull-Quote Canvas */}
        <div className="tstage__quote-panel">
          <div className="tstage__quote-top">
            <div className="tstage__stars" key={`stars-${active.id}`} aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star
                  key={star}
                  className="tstage__star"
                  style={{ animationDelay: `${star * 55}ms` }}
                  size={16}
                  strokeWidth={ICON_STROKE}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
              <span className="tstage__verified-tag">Verified Handover</span>
            </div>

            <span className="tstage__quote-mark" aria-hidden="true">
              “
            </span>
          </div>

          <div
            key={`quote-${active.id}`}
            className={`tstage__quote-body tstage__anim--${direction}`}
          >
            <blockquote className="tstage__blockquote">
              {active.quote.replace(/^"|"$/g, '')}
            </blockquote>
          </div>

          <div
            key={`author-${active.id}`}
            className={`tstage__author-row tstage__anim--${direction}`}
          >
            <div className="tstage__author-meta">
              <p className="tstage__author-name">
                <span className="card-accent-dot" aria-hidden="true" />
                <span>{active.author}</span>
              </p>
              <p className="tstage__author-role">
                {active.role}
                {active.location ? ` · ${active.location}` : ''}
              </p>
            </div>

            {active.projectSlug && (
              <Link
                to={`/project-details?project=${encodeURIComponent(active.projectSlug)}`}
                className="tstage__project-cta"
              >
                <span>View {active.project}</span>
                <span className="tstage__project-cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Interactive 4-Client Selector Dock */}
      <div className="tstage__dock" role="tablist" aria-label="Choose client story">
        {TESTIMONIALS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tstage__dock-item ${isActive ? 'tstage__dock-item--active' : ''}`}
              onClick={() => goTo(idx)}
            >
              <span className="tstage__dock-progress" aria-hidden="true">
                {isActive && (
                  <span
                    key={`bar-${activeIndex}`}
                    className={`tstage__dock-progress-fill ${
                      effectivelyPaused ? 'tstage__dock-progress-fill--paused' : ''
                    }`}
                    style={{ animationDuration: `${TESTIMONIAL_DURATION_MS}ms` }}
                  />
                )}
              </span>

              <div className="tstage__dock-inner">
                <img className="tstage__dock-avatar" src={item.image} alt="" />
                <div className="tstage__dock-text">
                  <span className="tstage__dock-name">{item.author}</span>
                  <span className="tstage__dock-loc">{item.location || item.role}</span>
                </div>
                <span className="tstage__dock-index" aria-hidden="true">
                  0{idx + 1}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id={id} className="testimonials-sec">
      {island ? <div className="section-island-wrap">{content}</div> : content}
    </section>
  );
};

export const FaqSection: React.FC<{ compactBottom?: boolean; island?: boolean }> = ({
  compactBottom = false,
  island = true,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2']);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const content = (
    <div className="main-container faq-sec__inner">
      <div className="faq-sec__header">
        <span className="eyebrow-badge">Common Questions</span>
        <h2 className="faq-sec__title">How we work</h2>
        <p className="faq-sec__sub">
          Straight answers on our regions, quality benchmarks, net-zero standards, and turnkey
          process.
        </p>
      </div>

      <div className="faq-box">
        {FAQS.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <article
              key={item.id}
              className={`faq-item faq-item--interactive ${isOpen ? 'faq-item--open' : ''}`}
            >
              <button
                type="button"
                className="faq-item__trigger"
                aria-expanded={isOpen}
                onClick={() => toggleFaq(item.id)}
              >
                <h3 className="faq-item__q">{item.question}</h3>
                <span className="faq-item__toggle-orb" aria-hidden="true">
                  <Plus size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
                </span>
              </button>
              <div className="faq-item__panel">
                <div className="faq-item__panel-inner">
                  <p className="faq-item__a">{item.answer}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="faq" className={`faq-sec ${compactBottom ? 'faq-sec--compact-bottom' : ''}`}>
      {island ? <div className="section-island-wrap">{content}</div> : content}
    </section>
  );
};
