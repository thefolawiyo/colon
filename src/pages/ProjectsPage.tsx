import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Building2, CircleDollarSign, ChevronDown } from 'lucide-react';
import { ICON_STROKE } from '../components/Icons';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { PropertyCard } from '../components/CardsAndSections';
import { ASSETS, PROPERTIES } from '../data/siteData';

const MAP_CALLOUTS = [
  { label: 'The Grand Estate', category: 'Residential · $1M–$5M', slug: 'the-grand-estate' },
  { label: 'The Skyline Tower', category: 'High-Rise · $1M–$5M', slug: 'the-skyline' },
  { label: 'The Business Hub', category: 'Commercial · $5M+', slug: 'the-business-hub' },
  { label: 'The Village', category: 'Mixed-Use · $2M–$5M', slug: 'the-village' },
  { label: 'The Old Mill', category: 'Adaptive Reuse · $500K–$1M', slug: 'the-old-mill' },
];

export const ProjectsPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [costFilter, setCostFilter] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filteredProperties = useMemo(() => {
    const base = PROPERTIES.filter((p) => {
      const matchesQuery =
        !query.trim() ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.tag.toLowerCase().includes(query.toLowerCase());
      const matchesLoc =
        !locationFilter || p.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesType = !typeFilter || p.type === typeFilter;
      const matchesCost = !costFilter || p.costRange === costFilter;
      return matchesQuery && matchesLoc && matchesType && matchesCost;
    });

    if (!expanded) {
      return base;
    }
    return [
      ...base,
      {
        ...PROPERTIES[0],
        id: 'grand-estate-phase-2',
        title: 'The Grand Estate II',
        image: ASSETS.propEstatePhase2,
      },
      {
        ...PROPERTIES[1],
        id: 'skyline-penthouse',
        title: 'The Skyline Residences',
        image: ASSETS.propSkylinePenthouse,
      },
      {
        ...PROPERTIES[4],
        id: 'old-mill-lofts',
        title: 'The Old Mill Lofts',
        image: ASSETS.propMillLofts,
      },
    ];
  }, [query, locationFilter, typeFilter, costFilter, expanded]);

  const handleFindSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('projects-grid');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Portfolio Hero + Landmark Directory + Docked Liquid Glass Filter Bar */}
        <section className="embassy-hero" aria-label="Projects Portfolio Hero">
          <img
            className="embassy-hero__bg embassy-hero__bg--projects"
            src={ASSETS.projectsHeroBg}
            alt="Golden-hour aerial architectural skyline and urban development corridor"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container projects-hero__shell">
            <div className="projects-hero__top">
              <div className="embassy-hero__stack">
                <span className="eyebrow-badge eyebrow-badge--glass-dark">
                  Interactive Portfolio · Active Landmarks
                </span>

                <h1 className="embassy-hero__title">
                  Explore our developments,{' '}
                  <span className="embassy-hero__title-soft">crafted to endure.</span>
                </h1>

                <p className="embassy-hero__lead">
                  Select a signature landmark from our live directory to inspect its architectural
                  case study, or filter the portfolio below by location, asset type, and investment
                  range.
                </p>

                <div className="home-hero__actions">
                  <a href="#projects-grid" className="btn-orange">
                    Browse All Properties
                  </a>
                </div>
              </div>

              <div
                className="projects-directory-card glass-frost-dark glass-3d"
                role="region"
                aria-label="Signature Landmark Directory"
              >
                <div className="hero-glass-widget__top">
                  <div className="hero-glass-widget__titles">
                    <p className="hero-glass-widget__kicker">Landmark Directory</p>
                    <p className="hero-glass-widget__name">Direct Case Studies</p>
                  </div>
                  <span className="hero-glass-widget__status">5 Featured</span>
                </div>

                <div className="projects-pin-list">
                  {MAP_CALLOUTS.map((pin) => (
                    <button
                      key={pin.slug}
                      type="button"
                      className="projects-pin-row"
                      onClick={() => navigate(`/project-details?project=${pin.slug}`)}
                    >
                      <span className="projects-pin-row__left">
                        <span className="map-pin-callout__indicator" aria-hidden="true" />
                        <span className="projects-pin-row__name">{pin.label}</span>
                      </span>
                      <span className="projects-pin-row__meta">
                        <span>{pin.category}</span>
                        <span aria-hidden="true">↗</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Docked Frosted Liquid Glass Search & Filter Bar */}
            <form className="projects-glass-bar glass-frost-dark" onSubmit={handleFindSubmit}>
              <div className="projects-glass-input-box">
                <Search className="projects-glass-icon" size={17} strokeWidth={ICON_STROKE} aria-hidden="true" />
                <input
                  type="text"
                  className="projects-glass-input"
                  placeholder="Search by name, amenity, or keyword..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search for a property"
                />
              </div>

              <label className="projects-glass-select-box">
                <MapPin className="projects-glass-icon" size={17} strokeWidth={ICON_STROKE} aria-hidden="true" />
                <select
                  className="projects-glass-select"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  aria-label="Location"
                >
                  <option value="">All Regions</option>
                  <option value="USA">America (Atlanta &amp; SF)</option>
                  <option value="Lagos, Nigeria">Africa (Ikoyi, Lagos)</option>
                  <option value="London, UK">United Kingdom (London)</option>
                  <option value="Toronto, Canada">Canada (Toronto)</option>
                </select>
                <ChevronDown className="projects-glass-chevron" size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
              </label>

              <label className="projects-glass-select-box">
                <Building2 className="projects-glass-icon" size={17} strokeWidth={ICON_STROKE} aria-hidden="true" />
                <select
                  className="projects-glass-select"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  aria-label="Type"
                >
                  <option value="">All Types</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Mixed-Use">Mixed-Use</option>
                  <option value="Renovation">Renovation</option>
                </select>
                <ChevronDown className="projects-glass-chevron" size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
              </label>

              <label className="projects-glass-select-box">
                <CircleDollarSign className="projects-glass-icon" size={17} strokeWidth={ICON_STROKE} aria-hidden="true" />
                <select
                  className="projects-glass-select"
                  value={costFilter}
                  onChange={(e) => setCostFilter(e.target.value)}
                  aria-label="Project Cost"
                >
                  <option value="">Any Budget</option>
                  <option value="$500K - $1M">$500K - $1M</option>
                  <option value="$1M - $5M">$1M - $5M</option>
                  <option value="$2M - $5M">$2M - $5M</option>
                  <option value="$5M+">$5M+</option>
                </select>
                <ChevronDown className="projects-glass-chevron" size={15} strokeWidth={ICON_STROKE} aria-hidden="true" />
              </label>

              <button type="submit" className="btn-orange">
                Find Property
              </button>
            </form>
          </div>
        </section>

        {/* 2. Portfolio Grid */}
        <section id="projects-grid" className="section-block">
          <div className="main-container section-stack">
            <div className="section-header-split">
              <div className="section-header-split__left">
                <span className="eyebrow-badge">All Properties</span>
                <h2 className="section-h2">Our exceptional projects</h2>
                <p className="section-sub">
                  Explore our portfolio to see the breadth and precision of our work across
                  residential, commercial, and mixed-use developments.
                </p>
              </div>
            </div>

            {filteredProperties.length === 0 ? (
              <div className="empty-filter-box">
                <p className="section-sub">No properties matched your current filters.</p>
                <button
                  type="button"
                  className="btn-surface"
                  onClick={() => {
                    setQuery('');
                    setLocationFilter('');
                    setTypeFilter('');
                    setCostFilter('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                key={`${locationFilter}-${typeFilter}-${costFilter}-${expanded}`}
                className="cards-grid-3 stage-swap-grid"
              >
                {filteredProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}

            <div className="section-center-action">
              <button
                type="button"
                className="btn-surface"
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? 'Show Less' : 'Load More Properties'}
              </button>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
