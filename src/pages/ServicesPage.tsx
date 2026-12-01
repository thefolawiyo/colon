import React, { useState, useEffect } from 'react';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { ProjectInquiryForm } from '../components/ProjectInquiryForm';
import { ASSETS } from '../data/siteData';

const SERVICE_SCOPES = [
  {
    key: 'residential',
    shortLabel: 'Residential',
    name: 'Custom Estates & Homes',
    subtitle: 'Architecture + Structural Build',
    status: 'Fixed-Price Scope',
    metric: '100%',
    unit: 'turnkey',
    caption: 'Permitting, engineering & interior millwork included',
    stats: [
      { label: 'Thermal', value: 'Solar A+' },
      { label: 'Warranty', value: '10-Year' },
      { label: 'Handoffs', value: 'Zero' },
    ],
    note: 'Dedicated project director assigned from schematic design through occupancy.',
  },
  {
    key: 'commercial',
    shortLabel: 'Commercial',
    name: 'Campuses & Build-Outs',
    subtitle: 'Headquarters & Mixed-Use Retail',
    status: 'LEED Gold+',
    metric: '14',
    unit: 'weeks',
    caption: 'Accelerated tenant build-out & core delivery',
    stats: [
      { label: 'Glazing', value: 'Curtain-Wall' },
      { label: 'Backbone', value: '10 Gbps' },
      { label: 'Compliance', value: 'ADA / IBC' },
    ],
    note: 'Engineered for natural daylighting, acoustic comfort, and enterprise scale.',
  },
  {
    key: 'management',
    shortLabel: 'Stewardship',
    name: 'Lifecycle Asset Care',
    subtitle: 'Concierge & Capital Reporting',
    status: '24/7 Operations',
    metric: '98.4%',
    unit: 'retention',
    caption: 'Hospitality-grade resident & commercial tenant care',
    stats: [
      { label: 'Reporting', value: 'Monthly' },
      { label: 'Inspections', value: 'Quarterly' },
      { label: 'Response', value: '< 2 Hrs' },
    ],
    note: 'Preventive envelope maintenance and transparent owner yield dashboards.',
  },
] as const;

export const ServicesPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  const [scopeIdx, setScopeIdx] = useState(0);
  const [scopePaused, setScopePaused] = useState(false);
  const activeScope = SERVICE_SCOPES[scopeIdx];

  useEffect(() => {
    if (scopePaused) return;
    const id = window.setInterval(() => {
      setScopeIdx((prev) => (prev + 1) % SERVICE_SCOPES.length);
    }, 5800);
    return () => window.clearInterval(id);
  }, [scopePaused]);

  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Architectural Services Hero + Interactive Scope Widget */}
        <section className="embassy-hero" aria-label="Services Hero">
          <img
            className="embassy-hero__bg embassy-hero__bg--services"
            src={ASSETS.servicesHeroBg}
            alt="Contemporary architectural residence crafted with matte steel and warm cedar"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__grid">
            <div className="embassy-hero__stack">
              <span className="eyebrow-badge eyebrow-badge--glass-dark">
                Design · Engineering · Permitting · Build
              </span>

              <h1 className="embassy-hero__title">
                Bringing your vision to life,{' '}
                <span className="embassy-hero__title-soft">from blueprint to handover.</span>
              </h1>

              <p className="embassy-hero__lead">
                Colon’s commitment to excellence extends beyond constructing buildings — we
                architect, engineer, and manage enduring spaces on a transparent schedule and locked
                budget.
              </p>

              <div className="home-hero__actions">
                <a href="#project-inquiry" className="btn-orange">
                  Schedule a Call
                </a>
                <a href="#core-practice" className="btn-glass-dark">
                  Explore Practices
                </a>
              </div>
            </div>

            <div
              className="hero-glass-widget glass-frost-dark glass-3d"
              role="region"
              aria-label={`Practice spotlight: ${activeScope.name}`}
              onMouseEnter={() => setScopePaused(true)}
              onMouseLeave={() => setScopePaused(false)}
              onFocusCapture={() => setScopePaused(true)}
              onBlurCapture={() => setScopePaused(false)}
            >
              <div key={activeScope.key} className="widget-morph-body">
                <div className="hero-glass-widget__top">
                  <div className="hero-glass-widget__titles">
                    <p className="hero-glass-widget__kicker">Delivery Standard</p>
                    <p className="hero-glass-widget__name">{activeScope.name}</p>
                    <p className="hero-glass-widget__loc">{activeScope.subtitle}</p>
                  </div>
                  <span className="hero-glass-widget__status">{activeScope.status}</span>
                </div>

                <div className="hero-glass-widget__metric-row">
                  <div>
                    <p className="hero-glass-widget__metric">
                      <span className="hero-glass-widget__num">{activeScope.metric}</span>
                      <span className="hero-glass-widget__unit">{activeScope.unit}</span>
                    </p>
                    <p className="hero-glass-widget__caption">{activeScope.caption}</p>
                  </div>

                  <a
                    href="#project-inquiry"
                    className="hero-glass-widget__orb"
                    aria-label="Start project inquiry"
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
                  </a>
                </div>

                <dl className="hero-glass-widget__stats">
                  {activeScope.stats.map((st) => (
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
                aria-label="Service practice scopes"
              >
                {SERVICE_SCOPES.map((item, idx) => (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={scopeIdx === idx}
                    className={`hero-glass-widget__tab ${
                      scopeIdx === idx ? 'hero-glass-widget__tab--active' : ''
                    }`}
                    onClick={() => setScopeIdx(idx)}
                  >
                    {item.shortLabel}
                  </button>
                ))}
              </div>

              <p className="hero-glass-widget__note">
                <span className="hero-glass-widget__spark" aria-hidden="true">
                  ✦
                </span>
                <span>{activeScope.note}</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Residential Construction Breakdown (Sticky Left + Rounded-[22px] Cards Right) */}
        <section id="core-practice" className="section-block">
          <div className="main-container services-detail-sec">
            <div className="services-detail-sec__left">
              <span className="eyebrow-badge">Core Practice</span>
              <h2 className="section-h2">Residential construction</h2>
              <p className="section-sub">
                End-to-end architectural design, permitting, structural execution, and interior
                finishing tailored to each site.
              </p>
              <div>
                <a href="#project-inquiry" className="btn-orange">
                  Schedule a Call
                </a>
              </div>
            </div>

            <div className="services-detail-sec__right">
              <article className="services-sub-card">
                <div className="services-sub-card__col">
                  <div className="services-sub-card__spec">
                    <span className="service-card__kicker">
                      <span className="card-accent-dot" aria-hidden="true" />
                      <span>01 · Bespoke Architecture</span>
                    </span>
                    <span className="card-chip">Solar A+</span>
                  </div>
                  <div className="services-sub-card__head">
                    <h3 className="services-sub-block__title">Custom Homes</h3>
                    <p className="section-sub">
                      At Colon, we design and build custom residences tailored around your
                      lifestyle. Our architects and engineers integrate high-efficiency thermal
                      systems, natural daylighting, and durable materials for generational comfort.
                    </p>
                  </div>
                  <div className="services-sub-card__foot">
                    <span className="property-card__loc-text">10-Year Structural Warranty</span>
                    <a href="#project-inquiry" className="card-inline-cta">
                      <span>Request Brief</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <div className="stacked-img-frame services-sub-block__img">
                  <img src={ASSETS.serviceCustomHomes} alt="Custom homes streetscape" />
                </div>
              </article>

              <article className="services-sub-card">
                <div className="services-sub-card__col">
                  <div className="services-sub-card__spec">
                    <span className="service-card__kicker">
                      <span className="card-accent-dot" aria-hidden="true" />
                      <span>02 · Master Planning</span>
                    </span>
                    <span className="card-chip">Civil &amp; Urban</span>
                  </div>
                  <div className="services-sub-card__head">
                    <h3 className="services-sub-block__title">Community Development</h3>
                    <p className="section-sub">
                      Colon develops cohesive, walkable neighborhoods with integrated green spaces,
                      underground infrastructure, and shared community amenities engineered for
                      long-term livability.
                    </p>
                  </div>
                  <div className="services-sub-card__foot">
                    <span className="property-card__loc-text">Entitlement Through Handover</span>
                    <a href="#project-inquiry" className="card-inline-cta">
                      <span>Request Brief</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <div className="stacked-img-frame services-sub-block__img">
                  <img src={ASSETS.serviceCommunityDev} alt="Green community residential facade" />
                </div>
              </article>

              <article className="services-sub-card">
                <div className="services-sub-card__col">
                  <div className="services-sub-card__spec">
                    <span className="service-card__kicker">
                      <span className="card-accent-dot" aria-hidden="true" />
                      <span>03 · Adaptive Modernization</span>
                    </span>
                    <span className="card-chip">Fixed Scope</span>
                  </div>
                  <div className="services-sub-card__head">
                    <h3 className="services-sub-block__title">Renovations</h3>
                    <p className="section-sub">
                      Whether modernizing a single floorplate or reimagining a historic estate, our
                      renovation specialists deliver structural upgrades and refined interiors on
                      schedule and within budget.
                    </p>
                  </div>
                  <div className="services-sub-card__foot">
                    <span className="property-card__loc-text">Structural &amp; Interior Craft</span>
                    <a href="#project-inquiry" className="card-inline-cta">
                      <span>Request Brief</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <div className="stacked-img-frame services-sub-block__img">
                  <img src={ASSETS.serviceRenovations} alt="Interior home renovation in progress" />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. Inquiry Form inside Rounded-[30px] Island */}
        <section id="project-inquiry" className="services-inquiry-sec">
          <div className="section-island-wrap">
            <div className="main-container services-inquiry-inner">
              <div className="section-header-center">
                <span className="eyebrow-badge">Project Inquiry</span>
                <h2 className="section-h2">Have a project in mind?</h2>
                <p className="section-sub">
                  Share your project parameters below and our advisory team will prepare a tailored
                  consultation.
                </p>
              </div>

              <ProjectInquiryForm showLocationSelect={true} onNotify={onNotify} />
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
