import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import {
  PropertyCard,
  ServiceCard,
  BlogCard,
  TestimonialsSection,
  FaqSection,
} from '../components/CardsAndSections';
import { PropertyCinemaReel } from '../components/PropertyCinemaReel';
import {
  ASSETS,
  PROPERTIES,
  HOME_SERVICE_TABS,
  HOME_SERVICES_BY_TAB,
  ServiceTabName,
  BlogPostItem,
} from '../data/siteData';

const HERO_SPOTLIGHTS = [
  {
    key: 'estate',
    shortLabel: 'Estate',
    property: PROPERTIES[0], // The Grand Estate
    status: 'Move-in · 2026',
    metric: '6,400',
    unit: 'sq ft',
    caption: '12 Bespoke Net-Zero Estates',
    stats: [
      { label: 'Residences', value: '12 Homes' },
      { label: 'Energy', value: 'Solar A+' },
      { label: 'Rating', value: '4.9 ★' },
    ],
    note: 'Private architectural walkthroughs open Tuesday through Saturday.',
  },
  {
    key: 'skyline',
    shortLabel: 'Skyline',
    property: PROPERTIES[1], // The Skyline Tower
    status: 'Now Leasing',
    metric: '20',
    unit: 'suites',
    caption: 'Full-Floor Sky Terrace Residences',
    stats: [
      { label: 'Ceiling', value: '12.5 ft' },
      { label: 'Glazing', value: 'Triple-LowE' },
      { label: 'Concierge', value: '24/7 Live' },
    ],
    note: 'Penthouse and sky-terrace model residences available for private tour.',
  },
  {
    key: 'hub',
    shortLabel: 'Hub',
    property: PROPERTIES[2], // The Business Hub
    status: 'LEED Platinum',
    metric: '140K',
    unit: 'sq ft',
    caption: 'Next-Gen Enterprise Campus',
    stats: [
      { label: 'Atrium', value: '4-Story' },
      { label: 'Fiber', value: '10 Gbps' },
      { label: 'Occupancy', value: '94%' },
    ],
    note: 'Custom enterprise floorplate build-outs delivered in 14 weeks.',
  },
] as const;

const WHY_PILLARS = [
  {
    title: 'Single-Team Accountability',
    desc: 'Architecture, permitting, structural engineering, and construction handled directly under one roof — zero middleman handoffs.',
    cta: 'Explore our services',
    to: '/services',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9v.01" />
        <path d="M9 13v.01" />
        <path d="M9 17v.01" />
      </svg>
    ),
  },
  {
    title: 'Fixed-Scope Transparency',
    desc: 'Real-time milestone tracking, itemized material schedules, and locked construction budgets before ground is broken.',
    cta: 'Request a project brief',
    to: '/contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Net-Zero Building Science',
    desc: 'Passive solar orientation, continuous thermal envelopes, and flush solar integration that cut energy demand by up to 40%.',
    cta: 'Read our journal',
    to: '/blog-details',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
      </svg>
    ),
  },
  {
    title: '500+ Landmarks Delivered',
    desc: 'Nearly two decades crafting award-winning custom homes, mixed-use neighborhoods, and commercial headquarters.',
    cta: 'Meet our leadership',
    to: '/about',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

const HOME_BLOG_SLIDES: BlogPostItem[][] = [
  [
    {
      id: 'hb-1',
      slug: '5-ways-to-increase-your-homes-value',
      tag: 'Home Improvement',
      filterCategory: 'Renovation',
      title: "5 Ways to Increase Your Home's Value",
      excerpt: '',
      date: 'Mar 22, 2026',
      image: ASSETS.blogHomeValue,
    },
    {
      id: 'hb-2',
      slug: 'how-to-plan-your-dream-home',
      tag: 'Planning',
      filterCategory: 'Home Design',
      title: 'How to Plan Your Dream Home',
      excerpt: '',
      date: 'Jan 15, 2026',
      image: ASSETS.blogDreamPlan,
    },
  ],
  [
    {
      id: 'hb-3',
      slug: 'benefits-of-energy-efficient-homes',
      tag: 'Green Building',
      filterCategory: 'Sustainability',
      title: 'The Benefits of Sustainable Building Practices',
      excerpt: '',
      date: 'Feb 20, 2026',
      image: ASSETS.blogSustainableTimber,
    },
    {
      id: 'hb-4',
      slug: 'benefits-of-energy-efficient-homes',
      tag: 'Net-Zero Living',
      filterCategory: 'Home Design',
      title: 'Benefits of Energy-Efficient Homes',
      excerpt: '',
      date: 'Apr 18, 2026',
      image: ASSETS.blogEnergySolar,
    },
  ],
  [
    {
      id: 'hb-5',
      slug: 'the-future-of-smart-homes',
      tag: 'Smart Tech',
      filterCategory: 'Home Design',
      title: 'The Future of Smart Homes',
      excerpt: '',
      date: 'May 10, 2026',
      image: ASSETS.blogSmartHome,
    },
    {
      id: 'hb-6',
      slug: 'biophilic-courtyards-in-modern-residences',
      tag: 'Biophilic Design',
      filterCategory: 'Sustainability',
      title: 'Biophilic Courtyards in Modern Residences',
      excerpt: '',
      date: 'Dec 12, 2025',
      image: ASSETS.blogBiophilicLiving,
    },
  ],
];

export const HomePage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [angleIdx, setAngleIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [projectSlide, setProjectSlide] = useState(0);
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceTabName>('Residential');
  const [newsSlide, setNewsSlide] = useState(0);

  const activeSpotlight = HERO_SPOTLIGHTS[heroIdx];
  const activeAngles = activeSpotlight.property.angles;

  useEffect(() => {
    const id = window.setInterval(() => {
      setAngleIdx((prevAngle) => {
        const nextAngle = prevAngle + 1;
        if (nextAngle >= activeAngles.length) {
          if (!heroPaused) {
            setHeroIdx((prevHero) => (prevHero + 1) % HERO_SPOTLIGHTS.length);
          }
          return 0;
        }
        return nextAngle;
      });
    }, 3200);
    return () => window.clearInterval(id);
  }, [heroPaused, activeAngles.length]);

  const handleSelectHero = (idx: number) => {
    setHeroIdx(idx);
    setAngleIdx(0);
  };

  const projectPages = [
    PROPERTIES.slice(0, 3),
    PROPERTIES.slice(3, 6),
    [PROPERTIES[0], PROPERTIES[1], PROPERTIES[4]],
  ];

  const visibleProjects = projectPages[projectSlide];
  const visibleServices = HOME_SERVICES_BY_TAB[activeServiceTab];
  const visibleNews = HOME_BLOG_SLIDES[newsSlide];

  return (
    <div className="page-shell">
      <BgElements variant="home" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Multi-Angle Architectural Reel Hero + Synced Landmark Card */}
        <section className="embassy-hero" aria-label="Hero Section">
          <div className="embassy-hero__reels" aria-hidden="true">
            {HERO_SPOTLIGHTS.map((item, idx) => (
              <PropertyCinemaReel
                key={item.key}
                angles={item.property.angles}
                alt={item.property.title}
                activeAngle={heroIdx === idx ? angleIdx : 0}
                isVisible={heroIdx === idx}
              />
            ))}
          </div>
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__grid">
            <div className="embassy-hero__stack">
              <span className="eyebrow-badge eyebrow-badge--glass-dark">
                Architecture · Construction · Estates · Advisory
              </span>

              <h1 className="embassy-hero__title">
                Creating a better tomorrow,{' '}
                <span className="embassy-hero__title-soft">one landmark at a time.</span>
              </h1>

              <p className="embassy-hero__lead">
                Tell us what you envision. We handle architectural design, engineering, permitting,
                and turnkey construction — end to end by one dedicated team.
              </p>

              <div className="home-hero__actions">
                <Link to="/contact" className="btn-orange">
                  Schedule a Call
                </Link>
                <Link to="/projects" className="btn-glass-dark">
                  Explore Portfolio
                </Link>
              </div>
            </div>

            {/* Right-Bottom Frosted 3D Liquid Glass Live Spotlight Card (Synced with Hero Reel) */}
            <div
              className="hero-glass-widget hero-glass-widget--reel glass-frost-dark glass-3d"
              role="region"
              aria-label={`Featured development: ${activeSpotlight.property.title}`}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              onFocusCapture={() => setHeroPaused(true)}
              onBlurCapture={() => setHeroPaused(false)}
            >
              <div key={activeSpotlight.key} className="widget-morph-body">
                <div className="hero-glass-widget__top">
                  <div className="hero-glass-widget__titles">
                    <p className="hero-glass-widget__kicker">Featured Landmark</p>
                    <p className="hero-glass-widget__name">{activeSpotlight.property.title}</p>
                    <p className="hero-glass-widget__loc">{activeSpotlight.property.location}</p>
                  </div>
                  <span className="hero-glass-widget__status">{activeSpotlight.status}</span>
                </div>

                <div className="hero-glass-widget__metric-row">
                  <div>
                    <p className="hero-glass-widget__metric">
                      <span className="hero-glass-widget__num">{activeSpotlight.metric}</span>
                      <span className="hero-glass-widget__unit">{activeSpotlight.unit}</span>
                    </p>
                    <p className="hero-glass-widget__caption">{activeSpotlight.caption}</p>
                  </div>

                  <Link
                    to={`/project-details?project=${activeSpotlight.property.slug}`}
                    className="hero-glass-widget__orb"
                    aria-label={`View ${activeSpotlight.property.title}`}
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
                      Live Property Reel
                    </span>
                    <span className="hero-angle-strip__count">
                      0{angleIdx + 1}/0{activeAngles.length} · {activeAngles[angleIdx]?.label}
                    </span>
                  </div>
                  <div className="hero-angle-pills">
                    {activeAngles.map((ang, aIdx) => (
                      <button
                        key={ang.label}
                        type="button"
                        className={`hero-angle-pill ${
                          angleIdx === aIdx ? 'hero-angle-pill--active' : ''
                        }`}
                        onClick={() => setAngleIdx(aIdx)}
                      >
                        {ang.label}
                      </button>
                    ))}
                  </div>
                </div>

                <dl className="hero-glass-widget__stats">
                  {activeSpotlight.stats.map((st) => (
                    <div key={st.label} className="hero-glass-widget__stat">
                      <dt>{st.label}</dt>
                      <dd>{st.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div
                className="hero-glass-widget__switcher"
                role="tablist"
                aria-label="Spotlight properties"
              >
                {HERO_SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={heroIdx === idx}
                    className={`hero-glass-widget__tab ${
                      heroIdx === idx ? 'hero-glass-widget__tab--active' : ''
                    }`}
                    onClick={() => handleSelectHero(idx)}
                  >
                    {item.shortLabel}
                  </button>
                ))}
              </div>

              <p className="hero-glass-widget__note">
                <span className="hero-glass-widget__spark" aria-hidden="true">
                  ✦
                </span>
                <span>{activeSpotlight.note}</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Featured Portfolio */}
        <section className="section-block">
          <div className="main-container section-stack">
            <div className="section-header-split">
              <div className="section-header-split__left">
                <span className="eyebrow-badge">Featured Portfolio</span>
                <h2 className="section-h2">Signature developments</h2>
                <p className="section-sub">
                  Explore bespoke residential enclaves, glass commercial headquarters, and walkable
                  mixed-use neighborhoods engineered for generational value.
                </p>
              </div>
              <Link to="/projects" className="btn-surface">
                View all Projects
              </Link>
            </div>

            <div className="slider-stack">
              <div key={`proj-${projectSlide}`} className="cards-grid-3 stage-swap-grid">
                {visibleProjects.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>

              <div className="slider-footer">
                <p className="slider-counter">
                  0{projectSlide + 1}
                  <span>/03</span>
                </p>
                <div className="slider-arrows">
                  <button
                    type="button"
                    className="slider-arrow-btn"
                    onClick={() => setProjectSlide((s) => (s === 0 ? 2 : s - 1))}
                    aria-label="Previous projects"
                  >
                    <span className="slider-arrow-icon slider-arrow-icon--prev">
                      <img className="svg-fit" src={ASSETS.arrowPrev} alt="" />
                    </span>
                  </button>
                  <button
                    type="button"
                    className="slider-arrow-btn slider-arrow-btn--active"
                    onClick={() => setProjectSlide((s) => (s + 1) % 3)}
                    aria-label="Next projects"
                  >
                    <span className="slider-arrow-icon">
                      <img className="svg-fit" src={ASSETS.arrowNext} alt="" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why Colon — E-Embassy Photo-Backed 3D Frosted Glass Cards Section */}
        <section className="why-glass-sec" aria-label="Why Choose Colon">
          <div className="why-glass-panel">
            <img
              className="why-glass-panel__bg"
              src={ASSETS.whyColonBg}
              alt=""
              aria-hidden="true"
            />
            <div className="why-glass-panel__scrim" aria-hidden="true" />

            <div className="why-glass-panel__grid">
              <div className="why-glass-panel__intro">
                <span className="eyebrow-badge">Why Colon</span>
                <h2 className="why-glass-panel__title">
                  Why discerning owners build with Colon.
                </h2>
                <p className="why-glass-panel__lead">
                  Coordinating architects, structural engineers, municipal permits, and general
                  contractors is a full-time job — our integrated studio handles every discipline
                  seamlessly.
                </p>
                <div style={{ marginTop: 28 }}>
                  <Link to="/about" className="btn-orange">
                    Learn More About Us
                  </Link>
                </div>
              </div>

              <ul className="why-glass-cards">
                {WHY_PILLARS.map((p) => (
                  <li key={p.title} className="why-glass-card glass-frost-dark glass-3d">
                    <span className="why-glass-card__icon">{p.icon}</span>
                    <h3 className="why-glass-card__title">{p.title}</h3>
                    <p className="why-glass-card__desc">{p.desc}</p>
                    <Link to={p.to} className="why-glass-card__link">
                      <span>{p.cta}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Our Capabilities (12 Distinct Curated Photos across 4 Tabs) */}
        <section className="section-block">
          <div className="main-container section-stack">
            <div className="section-header-center">
              <span className="eyebrow-badge">Our Capabilities</span>
              <h2 className="section-h2">Quality service you get</h2>
              <p className="section-sub">
                From bespoke custom homes and luxury renovations to commercial campuses and full
                asset management, explore our specialized practices.
              </p>

              <div className="tabs-bar glass" role="tablist" aria-label="Service categories">
                {HOME_SERVICE_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeServiceTab === tab}
                    className={`tab-btn ${activeServiceTab === tab ? 'tab-btn--active' : ''}`}
                    onClick={() => setActiveServiceTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div key={activeServiceTab} className="cards-grid-3 stage-swap-grid">
              {visibleServices.map((srv, idx) => (
                <ServiceCard
                  key={srv.title}
                  title={srv.title}
                  description={srv.description}
                  image={srv.image}
                  category={activeServiceTab}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Testimonials Island */}
        <TestimonialsSection island={true} />

        {/* 6. Journal & Insights (Distinct Editorial Photos) */}
        <section className="section-block">
          <div className="main-container section-stack">
            <div className="section-header-split">
              <div className="section-header-split__left">
                <span className="eyebrow-badge">Journal &amp; Insights</span>
                <h2 className="section-h2">Latest news</h2>
                <p className="section-sub">
                  Architectural research, net-zero building science, and residential value guides
                  written by our design and engineering directors.
                </p>
              </div>
              <Link to="/blog" className="btn-surface">
                View all articles
              </Link>
            </div>

            <div className="slider-stack">
              <div key={`news-${newsSlide}`} className="cards-grid-2 stage-swap-grid">
                {visibleNews.map((post) => (
                  <BlogCard key={post.id} post={post} readMoreLabel="Read article →" />
                ))}
              </div>

              <div className="slider-footer">
                <p className="slider-counter">
                  0{newsSlide + 1}
                  <span>/03</span>
                </p>
                <div className="slider-arrows">
                  <button
                    type="button"
                    className="slider-arrow-btn"
                    onClick={() => setNewsSlide((s) => (s === 0 ? 2 : s - 1))}
                    aria-label="Previous articles"
                  >
                    <span className="slider-arrow-icon slider-arrow-icon--prev">
                      <img className="svg-fit" src={ASSETS.arrowPrev} alt="" />
                    </span>
                  </button>
                  <button
                    type="button"
                    className="slider-arrow-btn slider-arrow-btn--active"
                    onClick={() => setNewsSlide((s) => (s + 1) % 3)}
                    aria-label="Next articles"
                  >
                    <span className="slider-arrow-icon">
                      <img className="svg-fit" src={ASSETS.arrowNext} alt="" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ Island */}
        <FaqSection island={true} />

        {/* 8. Photo-Backed Liquid Glass CTA Showcase */}
        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
