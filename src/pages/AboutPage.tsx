import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Building2,
  Globe,
  Star,
  Award,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { ICON_STROKE } from '../components/Icons';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { TeamCard, TestimonialsSection } from '../components/CardsAndSections';
import { CountUpStat } from '../components/MotionPrimitives';
import { ASSETS, TEAM_MEMBERS } from '../data/siteData';

const CORE_VALUES = [
  {
    num: '01',
    title: 'Architectural Quality',
    desc: 'Uncompromising structural engineering, material craftsmanship, and multi-stage quality inspections across every build.',
  },
  {
    num: '02',
    title: 'Continuous Innovation',
    desc: 'Smart home integration, modern prefabrication workflows, and forward-looking spatial planning.',
  },
  {
    num: '03',
    title: 'Client Partnership',
    desc: 'Transparent milestones, dedicated project directors, and bespoke design tailored around how people actually live.',
  },
  {
    num: '04',
    title: 'Lasting Sustainability',
    desc: 'Passive solar orientation, high-efficiency thermal envelopes, and low-carbon materials built for generations.',
  },
];

const IMPACT_METRICS = [
  {
    id: 'clients',
    end: 10,
    suffix: 'K+',
    label: 'Satisfied Clients',
    tag: 'Global Trust',
    detail: '98.4% referral rate across the US, Africa, UK & Canada.',
    fillPct: 96,
    icon: <Users size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'projects',
    end: 500,
    suffix: '+',
    label: 'Completed Projects',
    tag: 'Turnkey Builds',
    detail: 'Custom family estates, mixed-use villages & corporate towers.',
    fillPct: 92,
    icon: <Building2 size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'markets',
    end: 19,
    suffix: '',
    label: 'Regional Markets',
    tag: '4 Continents',
    detail: 'Anchored by studios in San Francisco, Lagos, London & Toronto.',
    fillPct: 84,
    icon: <Globe size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'specialists',
    end: 200,
    suffix: '+',
    label: 'Specialists',
    tag: 'In-House Team',
    detail: 'AIA & RIBA architects, COREN engineers & project directors.',
    fillPct: 88,
    icon: <Star size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const AWARD_MILESTONES = [
  {
    year: '2020',
    title: 'National Builder of the Year',
    issuer: 'Architectural & Construction Guild',
    badge: 'Craftsmanship Honor',
    highlight: '99.2% On-Time Handover',
    summary:
      'Honored for single-team engineering accountability, zero-defect handover standards, and bespoke residential execution across flagship communities.',
  },
  {
    year: '2021',
    title: 'Sustainable Design Award (USGBC)',
    issuer: 'U.S. Green Building Council',
    badge: 'Net-Zero Leadership',
    highlight: 'LEED Platinum Envelopes',
    summary:
      'Recognized for integrating passive solar orientation, airtight thermal envelopes, and low-carbon mass-timber engineering into luxury living.',
  },
  {
    year: '2022',
    title: 'Top 50 Fastest-Growing Firms',
    issuer: 'Global Real Estate & Design Index',
    badge: 'International Expansion',
    highlight: '4 Global Studio Hubs',
    summary:
      'Ranked among the top multidisciplinary practices worldwide following rapid cross-border expansion across North America, the UK, and West Africa.',
  },
];

export const AboutPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  const [teamSlide, setTeamSlide] = useState(0);
  const [activeMetricId, setActiveMetricId] = useState<string>('clients');
  const [activeAwardIdx, setActiveAwardIdx] = useState(1);

  const activeAward = AWARD_MILESTONES[activeAwardIdx];

  const handleMetricMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const rotatedTeam = [
    [TEAM_MEMBERS[0], TEAM_MEMBERS[1], TEAM_MEMBERS[2]],
    [TEAM_MEMBERS[3], TEAM_MEMBERS[4], TEAM_MEMBERS[5]],
    [TEAM_MEMBERS[6], TEAM_MEMBERS[7], TEAM_MEMBERS[8]],
  ][teamSlide];

  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Architectural Hero + Frosted Glass Heritage Card */}
        <section className="embassy-hero" aria-label="About Colon Hero">
          <img
            className="embassy-hero__bg"
            src={ASSETS.aboutHeroBg}
            alt="Modern glass-and-bronze architectural pavilion and towers at dusk"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__grid">
            <div className="embassy-hero__stack">
              <span className="eyebrow-badge eyebrow-badge--glass-dark">
                About Colon · Est. 2005
              </span>

              <h1 className="embassy-hero__title">
                We’re building enduring communities,{' '}
                <span className="embassy-hero__title-soft">architected for generations.</span>
              </h1>

              <p className="embassy-hero__lead">
                With nearly two decades uniting architectural design, civil engineering, and turnkey
                construction under one roof, Colon crafts residential enclaves and commercial
                destinations built for real life.
              </p>

              <div className="home-hero__actions">
                <a href="#story" className="btn-orange">
                  Explore Our Story
                </a>
                <a href="#team" className="btn-glass-dark">
                  Meet Leadership
                </a>
              </div>
            </div>

            <div
              className="hero-glass-widget glass-frost-dark glass-3d"
              role="region"
              aria-label="Colon Studio Credentials"
            >
              <div className="hero-glass-widget__top">
                <div className="hero-glass-widget__titles">
                  <p className="hero-glass-widget__kicker">Studio Heritage</p>
                  <p className="hero-glass-widget__name">Multidisciplinary Practice</p>
                  <p className="hero-glass-widget__loc">19 Regional Markets</p>
                </div>
                <span className="hero-glass-widget__status">Since 2005</span>
              </div>

              <div className="hero-glass-widget__metric-row">
                <div>
                  <p className="hero-glass-widget__metric">
                    <span className="hero-glass-widget__num">500+</span>
                    <span className="hero-glass-widget__unit">landmarks</span>
                  </p>
                  <p className="hero-glass-widget__caption">
                    Delivered across residential, commercial &amp; mixed-use
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="hero-glass-widget__orb"
                  aria-label="View completed projects"
                >
                  <ArrowUpRight size={20} strokeWidth={ICON_STROKE} aria-hidden="true" />
                </Link>
              </div>

              <dl className="hero-glass-widget__stats">
                <div className="hero-glass-widget__stat">
                  <dt>Specialists</dt>
                  <dd>200+ Pro</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Clients</dt>
                  <dd>10K+ Served</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Recognition</dt>
                  <dd>USGBC ’21</dd>
                </div>
              </dl>

              <p className="hero-glass-widget__note">
                <span className="hero-glass-widget__spark" aria-hidden="true">
                  ✦
                </span>
                <span>
                  Single-team accountability from initial site feasibility to final handover.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Our Story & Values (EkiePay Block 3 Sticky Left + Stacked Cards Right) */}
        <section id="story" className="section-block">
          <div className="main-container about-story">
            <div className="about-story__left">
              <span className="eyebrow-badge">Our Heritage</span>
              <h2 className="section-h2">Our story &amp; guiding values</h2>
              <p className="section-sub">
                Founded in 2005, Colon has grown into a multidisciplinary team of over 200
                architects, engineers, and project managers.
              </p>
            </div>

            <div className="about-story__right">
              <p className="about-story__p">
                Colon was founded in 2005 by Marcus Sterling, AIA with a clear mission: to elevate
                how modern family estates and commercial neighborhoods are conceived, engineered,
                and experienced across America, Africa, the UK, and Canada. Over two decades, our
                practice has delivered more than 500 landmark developments.
              </p>

              <article className="testimonial-card">
                <div className="testimonial-card__top">
                  <img
                    className="testimonial-card__photo"
                    src={ASSETS.teamMarcus}
                    alt="Marcus Sterling, AIA — Founder and CEO"
                  />
                  <div className="testimonial-card__content">
                    <p className="testimonial-card__quote">
                      "At Colon, we build generational spaces — homes and commercial landmarks
                      rooted in craft, cultural pride, and enduring value from San Francisco and
                      Atlanta to Ikoyi, London, and Toronto."
                    </p>
                  </div>
                </div>
                <div className="testimonial-card__ledger-foot">
                  <span className="testimonial-card__name">
                    <span className="card-accent-dot" aria-hidden="true" />
                    <span>Marcus Sterling, AIA</span>
                  </span>
                  <span className="testimonial-card__role">
                    Founder &amp; CEO · San Francisco, USA
                  </span>
                </div>
              </article>

              <div className="values-bento-grid">
                {CORE_VALUES.map((v) => (
                  <article key={v.num} className="value-bento-card">
                    <div className="value-bento-card__spec">
                      <span className="service-card__kicker">
                        <span className="card-accent-dot" aria-hidden="true" />
                        <span>Principle {v.num}</span>
                      </span>
                      <span className="card-chip">Colon Standard</span>
                    </div>
                    <div className="value-bento-card__body">
                      <h3 className="value-bento-card__title">{v.title}</h3>
                      <p className="value-bento-card__desc">{v.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Our Achievements (Interactive Impact Bento + Award Timeline Stage) */}
        <section className="achievements-sec">
          <div className="section-island-wrap">
            <div className="main-container achv">
              <div className="achv__header">
                <div className="achv__header-left">
                  <span className="eyebrow-badge">Milestones &amp; Recognition</span>
                  <h2 className="section-h2">Our achievements</h2>
                  <p className="achv__sub">
                    Two decades of measurable impact — pairing architectural precision with
                    internationally recognized sustainability and delivery credentials.
                  </p>
                </div>

                <div className="achv__tenure-pill">
                  <span className="tstage__live-dot" aria-hidden="true" />
                  <span>20+ Years · Est. 2005</span>
                </div>
              </div>

              {/* Interactive 4-Column Impact Bento */}
              <div className="achv__metrics">
                {IMPACT_METRICS.map((m) => {
                  const isActive = activeMetricId === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className={`achv__metric-card ${isActive ? 'achv__metric-card--active' : ''}`}
                      onMouseEnter={() => setActiveMetricId(m.id)}
                      onFocus={() => setActiveMetricId(m.id)}
                      onClick={() => setActiveMetricId(m.id)}
                      onMouseMove={handleMetricMove}
                    >
                      <div className="achv__metric-top">
                        <span className="achv__metric-icon">{m.icon}</span>
                        <span className="achv__metric-tag">{m.tag}</span>
                      </div>

                      <div className="achv__metric-num-wrap">
                        <p className="achv__metric-val">
                          <CountUpStat end={m.end} suffix={m.suffix} />
                        </p>
                        <p className="achv__metric-label">{m.label}</p>
                      </div>

                      <div className="achv__metric-meter" aria-hidden="true">
                        <span
                          className="achv__metric-meter-fill"
                          style={{ width: `${isActive ? m.fillPct : 28}%` }}
                        />
                      </div>

                      <p className="achv__metric-detail">{m.detail}</p>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Chronological Awards & Recognition Stage */}
              <div className="achv__awards-stage">
                <div className="achv__timeline" role="tablist" aria-label="Award milestones">
                  <div className="achv__timeline-head">
                    <span className="achv__timeline-kicker">Industry Recognition</span>
                    <span className="achv__timeline-count">
                      0{activeAwardIdx + 1} / 0{AWARD_MILESTONES.length}
                    </span>
                  </div>

                  <div className="achv__timeline-list">
                    {AWARD_MILESTONES.map((award, idx) => {
                      const isSelected = idx === activeAwardIdx;
                      return (
                        <button
                          key={award.year}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          className={`achv__year-btn ${isSelected ? 'achv__year-btn--active' : ''}`}
                          onClick={() => setActiveAwardIdx(idx)}
                        >
                          <span className="achv__year-dot" aria-hidden="true" />
                          <span className="achv__year-num">{award.year}</span>
                          <span className="achv__year-title">{award.title}</span>
                          <span className="achv__year-arrow" aria-hidden="true">
                            →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  key={activeAward.year}
                  className="achv__spotlight"
                  role="tabpanel"
                  aria-label={`${activeAward.year} ${activeAward.title}`}
                >
                  <div className="achv__spotlight-top">
                    <span className="achv__award-pill">
                      <Award size={14} strokeWidth={ICON_STROKE} aria-hidden="true" />
                      <span>{activeAward.badge}</span>
                    </span>

                    <div className="achv__spotlight-nav">
                      <button
                        type="button"
                        className="achv__nav-orb"
                        onClick={() =>
                          setActiveAwardIdx(
                            (prev) => (prev - 1 + AWARD_MILESTONES.length) % AWARD_MILESTONES.length
                          )
                        }
                        aria-label="Previous award"
                      >
                        <ArrowLeft size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="achv__nav-orb"
                        onClick={() =>
                          setActiveAwardIdx((prev) => (prev + 1) % AWARD_MILESTONES.length)
                        }
                        aria-label="Next award"
                      >
                        <ArrowRight size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="achv__spotlight-body">
                    <span className="achv__spotlight-year">{activeAward.year}</span>
                    <h3 className="achv__spotlight-title">{activeAward.title}</h3>
                    <p className="achv__spotlight-summary">{activeAward.summary}</p>
                  </div>

                  <div className="achv__spotlight-foot">
                    <div className="achv__spotlight-issuer">
                      <span className="achv__spotlight-foot-kicker">Awarded By</span>
                      <span className="achv__spotlight-foot-val">{activeAward.issuer}</span>
                    </div>
                    <span className="achv__spotlight-chip">{activeAward.highlight}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Our Experienced Team (Open Main-Container) */}
        <section id="team" className="section-block">
          <div className="main-container section-stack">
            <div className="section-header-center">
              <span className="eyebrow-badge">Global Leadership</span>
              <h2 className="section-h2">Our experienced team</h2>
              <p className="section-sub">
                Multidisciplinary leaders across San Francisco, Atlanta, Ikoyi (Lagos), London, and
                Toronto uniting architectural design, civil engineering, and turnkey execution.
              </p>
            </div>

            <div className="slider-stack">
              <div key={`team-${teamSlide}`} className="cards-grid-3 stage-swap-grid">
                {rotatedTeam.map((member) => (
                  <TeamCard key={member.id} member={member} />
                ))}
              </div>

              <div className="slider-footer">
                <p className="slider-counter">
                  0{teamSlide + 1}
                  <span>/03</span>
                </p>
                <div className="slider-arrows">
                  <button
                    type="button"
                    className="slider-arrow-btn"
                    onClick={() => setTeamSlide((s) => (s === 0 ? 2 : s - 1))}
                    aria-label="Previous team members"
                  >
                    <ArrowLeft size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="slider-arrow-btn slider-arrow-btn--active"
                    onClick={() => setTeamSlide((s) => (s + 1) % 3)}
                    aria-label="Next team members"
                  >
                    <ArrowRight size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Testimonials Island */}
        <TestimonialsSection island={true} />

        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
