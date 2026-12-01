import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PropertyCinemaReel } from './PropertyCinemaReel';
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
              <img className="svg-fit" src={ASSETS.locationPin} alt="" />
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
              <img className="svg-fit" src={ASSETS.calendarSmall} alt="" />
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

export const TestimonialsSection: React.FC<{ id?: string; island?: boolean }> = ({
  id = 'testimonials',
  island = true,
}) => {
  const content = (
    <div className="main-container testimonials-sec__inner">
      <div className="testimonials-sec__header">
        <span className="eyebrow-badge">Client Stories</span>
        <h2 className="testimonials-sec__title">What our clients say</h2>
        <p className="testimonials-sec__sub">
          At Colon, we’re not just building structures — we’re building generational landmarks and
          lasting partnerships with homeowners and executives across America, Africa, the UK, and
          Canada.
        </p>
        <div className="ratings-badge">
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
            <span className="ratings-badge__stars">
              <img className="svg-fit" src={ASSETS.starsLarge} alt="4.9 out of 5 stars" />
            </span>
            <span className="ratings-badge__label">
              4.9/5 Rated Across the US, Africa, UK &amp; Canada
            </span>
          </div>
        </div>
      </div>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <article key={t.id} className="testimonial-card">
            <div className="testimonial-card__top">
              <img className="testimonial-card__photo" src={t.image} alt={t.author} />
              <div className="testimonial-card__content">
                <p className="testimonial-card__quote">{t.quote}</p>
              </div>
            </div>
            <div className="testimonial-card__ledger-foot">
              <span className="testimonial-card__name">
                <span className="card-accent-dot" aria-hidden="true" />
                <span>{t.author}</span>
              </span>
              <span className="testimonial-card__role">{t.role}</span>
            </div>
          </article>
        ))}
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
        <span className="eyebrow-badge">Support &amp; FAQ</span>
        <h2 className="faq-sec__title">Frequently asked questions</h2>
        <p className="faq-sec__sub">
          Clear answers on timelines, construction standards, sustainability, and project delivery.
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
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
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
