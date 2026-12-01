import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

export const AboutPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  const [teamSlide, setTeamSlide] = useState(0);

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

        {/* 3. Our Achievements (Rounded-[30px] Island) */}
        <section className="achievements-sec">
          <div className="section-island-wrap">
            <div className="main-container section-stack">
              <div className="section-header-center">
                <span className="eyebrow-badge">Milestones &amp; Recognition</span>
                <h2 className="section-h2">Our achievements</h2>
                <p className="section-sub">
                  Serving clients across global markets with internationally recognized design and
                  sustainability credentials.
                </p>
              </div>

              <div className="achievements-stats">
                <div className="achievements-row-4">
                  <div className="stat-card">
                    <p className="stat-card__value">
                      <CountUpStat end={10} suffix="K+" />
                    </p>
                    <p className="stat-card__label">Satisfied Clients</p>
                  </div>
                  <div className="stat-card">
                    <p className="stat-card__value">
                      <CountUpStat end={500} suffix="+" />
                    </p>
                    <p className="stat-card__label">Completed Projects</p>
                  </div>
                  <div className="stat-card">
                    <p className="stat-card__value">
                      <CountUpStat end={19} />
                    </p>
                    <p className="stat-card__label">Regional Markets</p>
                  </div>
                  <div className="stat-card">
                    <p className="stat-card__value">
                      <CountUpStat end={200} suffix="+" />
                    </p>
                    <p className="stat-card__label">Specialists</p>
                  </div>
                </div>

                <div className="achievements-row-3">
                  <div className="stat-card">
                    <p className="stat-card__value">2021</p>
                    <p className="stat-card__label">Sustainable Design Award (USGBC)</p>
                  </div>
                  <div className="stat-card">
                    <p className="stat-card__value">2020</p>
                    <p className="stat-card__label">National Builder of the Year</p>
                  </div>
                  <div className="stat-card">
                    <p className="stat-card__value">2022</p>
                    <p className="stat-card__label">Top 50 Fastest-Growing Firms</p>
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
                    <span className="slider-arrow-icon slider-arrow-icon--prev">
                      <img className="svg-fit" src={ASSETS.arrowPrev} alt="" />
                    </span>
                  </button>
                  <button
                    type="button"
                    className="slider-arrow-btn slider-arrow-btn--active"
                    onClick={() => setTeamSlide((s) => (s + 1) % 3)}
                    aria-label="Next team members"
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

        {/* 5. Testimonials Island */}
        <TestimonialsSection island={true} />

        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
