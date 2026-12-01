import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { PropertyCard } from '../components/CardsAndSections';
import { PropertyCinemaReel } from '../components/PropertyCinemaReel';
import { DetailSidebar } from '../components/ProjectInquiryForm';
import { ASSETS, PROPERTIES } from '../data/siteData';

const AMENITY_ITEMS = [
  { label: 'Private movie theater', anchorId: 'amenities' },
  { label: 'Indoor swimming pool', anchorId: 'amenities' },
  { label: 'Fitness center', anchorId: 'amenities' },
  { label: 'Private parking', anchorId: 'amenities' },
  { label: 'Gated community', anchorId: 'amenities' },
];

export const ProjectDetailsPage: React.FC<{ onNotify?: (msg: string) => void }> = ({
  onNotify,
}) => {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get('project');
  const selected = (slug ? PROPERTIES.find((p) => p.slug === slug) : undefined) || PROPERTIES[0];
  const [angleIdx, setAngleIdx] = useState(0);

  useEffect(() => {
    setAngleIdx(0);
  }, [selected.slug]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAngleIdx((prev) => (prev + 1) % selected.angles.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [selected.angles.length]);

  const title = selected.title;
  const address = selected.address;
  const categoryLabel = `${selected.type} Development`;
  const relatedProjects = PROPERTIES.filter((p) => p.slug !== selected.slug).slice(0, 3);
  const designImgLeft = selected.angles[1]?.src || ASSETS.detailDesign1;
  const designImgRight = selected.angles[2]?.src || ASSETS.detailDesign2;

  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Property Case Study Hero + Live Multi-Angle Reel */}
        <section className="embassy-hero" aria-label={`${title} Hero`}>
          <div className="embassy-hero__reels" aria-hidden="true">
            <PropertyCinemaReel
              key={selected.slug}
              angles={selected.angles}
              alt={title}
              activeAngle={angleIdx}
              isVisible={true}
            />
          </div>
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__grid">
            <div className="embassy-hero__stack">
              <Link to="/projects" className="btn-glass-dark btn-glass-dark--sm">
                <span aria-hidden="true">←</span>
                <span>Back to all Projects</span>
              </Link>

              <span className="eyebrow-badge eyebrow-badge--glass-dark">{categoryLabel}</span>

              <h1 className="embassy-hero__title">{title}</h1>

              <p className="embassy-hero__lead">{selected.description}</p>

              <div className="home-hero__actions">
                <Link to="/contact" className="btn-orange">
                  Schedule a Private Tour
                </Link>
                <a href="#amenities" className="btn-glass-dark">
                  Explore Amenities
                </a>
              </div>
            </div>

            <div
              className="hero-glass-widget glass-frost-dark glass-3d"
              role="region"
              aria-label={`${title} specifications`}
            >
              <div className="hero-glass-widget__top">
                <div className="hero-glass-widget__titles">
                  <p className="hero-glass-widget__kicker">Property Dossier</p>
                  <p className="hero-glass-widget__name">{address}</p>
                  <p className="hero-glass-widget__loc">{selected.location}</p>
                </div>
                <span className="hero-glass-widget__status">{selected.type}</span>
              </div>

              <div className="hero-glass-widget__metric-row">
                <div>
                  <p className="hero-glass-widget__metric">
                    <span className="hero-glass-widget__num" style={{ fontSize: '2.125rem' }}>
                      {selected.costRange}
                    </span>
                  </p>
                  <p className="hero-glass-widget__caption">Estimated Development Valuation</p>
                </div>

                <Link
                  to="/contact"
                  className="hero-glass-widget__orb"
                  aria-label="Inquire about this property"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </Link>
              </div>

              <div className="hero-angle-strip" role="group" aria-label="Property camera angles">
                <div className="hero-angle-strip__head">
                  <span className="hero-angle-strip__live">
                    <span className="hero-angle-strip__dot" aria-hidden="true" />
                    Multi-Angle Reel
                  </span>
                  <span className="hero-angle-strip__count">
                    0{angleIdx + 1}/0{selected.angles.length} · {selected.angles[angleIdx]?.label}
                  </span>
                </div>
                <div className="hero-angle-pills">
                  {selected.angles.map((ang, aIdx) => (
                    <button
                      key={ang.label}
                      type="button"
                      className={`hero-angle-pill ${angleIdx === aIdx ? 'hero-angle-pill--active' : ''
                        }`}
                      onClick={() => setAngleIdx(aIdx)}
                    >
                      {ang.label}
                    </button>
                  ))}
                </div>
              </div>

              <dl className="hero-glass-widget__stats">
                <div className="hero-glass-widget__stat">
                  <dt>Highlight</dt>
                  <dd>{selected.tag}</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Envelope</dt>
                  <dd>Solar A+</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Delivery</dt>
                  <dd>Turnkey</dd>
                </div>
              </dl>

              <p className="hero-glass-widget__note">
                <span className="hero-glass-widget__spark" aria-hidden="true">
                  ✦
                </span>
                <span>5 min architectural case study · Private walkthroughs available.</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Main Case Study + Sticky Glass Sidebar */}
        <section className="section-block">
          <div className="main-container detail-main-sec">
            <div className="detail-article-card glass">
              <div className="detail-article">
                <h2 className="detail-article__h2">Planning and Development</h2>
                <p className="detail-article__p">
                  The planning and development of {title} began with comprehensive site analysis,
                  solar orientation studies, and close collaboration between Colon’s architects and
                  civil engineers. From initial masterplan to structural completion, every detail
                  was calibrated for longevity.
                </p>
                <img
                  className="detail-img-wide-430"
                  src={ASSETS.detailPlanImg}
                  alt="Architectural 3D floorplan"
                />

                <h2 className="detail-article__h2">Design and Architecture</h2>
                <p className="detail-article__p">
                  Inspired by contemporary minimalism, each residence pairs clean geometric volumes
                  with warm natural stone, expansive glazing, and cross-ventilated floorplates.
                </p>
                <div className="detail-img-pair">
                  <img
                    className="detail-img-pair__left-486"
                    src={designImgLeft}
                    alt={`${title} — ${selected.angles[1]?.label || 'Architectural Terrace'}`}
                  />
                  <img
                    className="detail-img-pair__flex"
                    src={designImgRight}
                    alt={`${title} — ${selected.angles[2]?.label || 'Interior Architecture'}`}
                  />
                </div>

                <h2 id="amenities" className="detail-article__h2">
                  Amenities
                </h2>
                <p className="detail-article__p">
                  Residents enjoy a curated suite of private wellness and entertainment amenities:
                </p>
                <ul className="detail-article__list">
                  <li>
                    Private screening room with acoustic architectural treatment and tiered seating.
                  </li>
                  <li>
                    Heated indoor lap pool beneath a retractable glass atrium for year-round use.
                  </li>
                  <li>Private wellness and strength studio with dedicated training suites.</li>
                  <li>
                    Subterranean climate-controlled parking with direct private elevator access.
                  </li>
                  <li>24/7 perimeter access control and discreet concierge security.</li>
                </ul>
                <div className="detail-img-pair">
                  <img
                    className="detail-img-pair__flex"
                    src={ASSETS.detailAmenity1}
                    alt="Private residence screening room"
                  />
                  <img
                    className="detail-img-pair__flex"
                    src={ASSETS.detailAmenity2}
                    alt="Plush cinema seating"
                  />
                </div>

                <h2 className="detail-article__h2">Community</h2>
                <p className="detail-article__p">
                  Beyond private residences, {title} fosters neighborhood connection through shared
                  club pavilions, native botanical gardens, and interconnected walking trails.
                </p>
                <img
                  className="detail-img-wide-392"
                  src={ASSETS.detailCommunity}
                  alt="Community pavilion and lounge"
                />

                <h2 className="detail-article__h2">Conclusion</h2>
                <p className="detail-article__p">
                  {title} exemplifies Colon’s commitment to pairing architectural clarity with
                  everyday livability — setting a modern benchmark for residential development.
                </p>
              </div>
            </div>

            <DetailSidebar
              boxTitle="Key Amenities"
              items={AMENITY_ITEMS}
              readTimeLabel="5 min read"
              onNotify={onNotify}
            />
          </div>
        </section>

        {/* 3. Related Projects */}
        <section className="related-sec">
          <div className="section-island-wrap">
            <div className="main-container section-stack">
              <div className="section-header-split">
                <div className="section-header-split__left">
                  <span className="eyebrow-badge">Related Developments</span>
                  <h2 className="section-h2">You may also like</h2>
                  <p className="section-sub">
                    Explore additional residential and commercial landmarks delivered by Colon.
                  </p>
                </div>

                <Link to="/projects" className="btn-back">
                  <span className="footer__icon-16" aria-hidden="true">
                    <img className="svg-fit" src={ASSETS.arrowBack} alt="" />
                  </span>
                  <span>Back to all Projects</span>
                </Link>
              </div>

              <div className="cards-grid-3">
                {relatedProjects.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
