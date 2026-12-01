import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutPanelTop,
  Building2,
  Sparkles,
  Trees,
  Sun,
  Layers,
  ShieldCheck,
  Box,
  LayoutGrid,
  Grid2x2,
  Clapperboard,
  Waves,
  Dumbbell,
  CircleParking,
  Lock,
  Users,
  Sprout,
  Route,
  ArrowUpRight,
  ArrowLeft,
} from 'lucide-react';
import { ICON_STROKE } from '../components/Icons';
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

type DossierTabId = 'planning' | 'architecture' | 'amenities' | 'community';

interface SpecItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const DOSSIER_TABS: Array<{ id: DossierTabId; label: string; icon: React.ReactNode }> = [
  {
    id: 'planning',
    label: 'Planning',
    icon: <LayoutPanelTop size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'architecture',
    label: 'Architecture',
    icon: <Building2 size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'amenities',
    label: 'Amenities',
    icon: <Sparkles size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'community',
    label: 'Community',
    icon: <Trees size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const PLANNING_SPECS: SpecItem[] = [
  {
    id: 'solar',
    title: 'Site & Solar Analysis',
    desc: 'Orientation studies calibrated to maximize natural daylight and passive cross-breezes.',
    icon: <Sun size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'engineering',
    title: 'Integrated Engineering',
    desc: 'Architects and civil engineers aligned from initial masterplan through structural completion.',
    icon: <Layers size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'longevity',
    title: 'Built for Longevity',
    desc: 'High-efficiency thermal envelopes and structural assemblies engineered for generations.',
    icon: <ShieldCheck size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const ARCHITECTURE_SPECS: SpecItem[] = [
  {
    id: 'volumes',
    title: 'Minimalist Volumes',
    desc: 'Clean geometric proportions designed to sit naturally within the surrounding neighborhood.',
    icon: <Box size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'materiality',
    title: 'Warm Natural Stone',
    desc: 'Honed limestone, cedar, and architectural bronze finishes that patina gracefully over time.',
    icon: <LayoutGrid size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'glazing',
    title: 'Expansive Glazing',
    desc: 'Floor-to-ceiling thermal glass linking indoor living spaces to cross-ventilated terraces.',
    icon: <Grid2x2 size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const AMENITY_SPECS: SpecItem[] = [
  {
    id: 'cinema',
    title: 'Private Screening Room',
    desc: 'Acoustic architectural treatment with tiered luxury cinema seating.',
    icon: <Clapperboard size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'pool',
    title: 'Heated Indoor Lap Pool',
    desc: 'Beneath a retractable glass atrium for comfortable year-round swimming.',
    icon: <Waves size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'wellness',
    title: 'Wellness & Strength Studio',
    desc: 'Private fitness sanctuary equipped with dedicated personal training suites.',
    icon: <Dumbbell size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'parking',
    title: 'Climate-Controlled Parking',
    desc: 'Subterranean resident bays with direct private elevator access.',
    icon: <CircleParking size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'security',
    title: '24/7 Concierge & Security',
    desc: 'Discreet perimeter access control and hospitality-grade resident support.',
    icon: <Lock size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const COMMUNITY_SPECS: SpecItem[] = [
  {
    id: 'pavilion',
    title: 'Shared Club Pavilions',
    desc: 'Sunlit architectural lounges crafted for neighbor gatherings and private hosting.',
    icon: <Users size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'gardens',
    title: 'Native Botanical Gardens',
    desc: 'Lush landscaped courtyards bringing biophilic calm to everyday living.',
    icon: <Sprout size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'trails',
    title: 'Interconnected Trails',
    desc: 'Tree-canopied pedestrian paths linking residences, pocket parks, and cafés.',
    icon: <Route size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

type DossierTabId = 'planning' | 'architecture' | 'amenities' | 'community';

interface SpecItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const DOSSIER_TABS: Array<{ id: DossierTabId; label: string; icon: React.ReactNode }> = [
  {
    id: 'planning',
    label: 'Planning',
    icon: <LayoutPanelTop size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'architecture',
    label: 'Architecture',
    icon: <Building2 size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'amenities',
    label: 'Amenities',
    icon: <Sparkles size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'community',
    label: 'Community',
    icon: <Trees size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const PLANNING_SPECS: SpecItem[] = [
  {
    id: 'solar',
    title: 'Site & Solar Analysis',
    desc: 'Orientation studies calibrated to maximize natural daylight and passive cross-breezes.',
    icon: <Sun size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'engineering',
    title: 'Integrated Engineering',
    desc: 'Architects and civil engineers aligned from initial masterplan through structural completion.',
    icon: <Layers size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'longevity',
    title: 'Built for Longevity',
    desc: 'High-efficiency thermal envelopes and structural assemblies engineered for generations.',
    icon: <ShieldCheck size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const ARCHITECTURE_SPECS: SpecItem[] = [
  {
    id: 'volumes',
    title: 'Minimalist Volumes',
    desc: 'Clean geometric proportions designed to sit naturally within the surrounding neighborhood.',
    icon: <Box size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'materiality',
    title: 'Warm Natural Stone',
    desc: 'Honed limestone, cedar, and architectural bronze finishes that patina gracefully over time.',
    icon: <LayoutGrid size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'glazing',
    title: 'Expansive Glazing',
    desc: 'Floor-to-ceiling thermal glass linking indoor living spaces to cross-ventilated terraces.',
    icon: <Grid2x2 size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const AMENITY_SPECS: SpecItem[] = [
  {
    id: 'cinema',
    title: 'Private Screening Room',
    desc: 'Acoustic architectural treatment with tiered luxury cinema seating.',
    icon: <Clapperboard size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'pool',
    title: 'Heated Indoor Lap Pool',
    desc: 'Beneath a retractable glass atrium for comfortable year-round swimming.',
    icon: <Waves size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'wellness',
    title: 'Wellness & Strength Studio',
    desc: 'Private fitness sanctuary equipped with dedicated personal training suites.',
    icon: <Dumbbell size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'parking',
    title: 'Climate-Controlled Parking',
    desc: 'Subterranean resident bays with direct private elevator access.',
    icon: <CircleParking size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'security',
    title: '24/7 Concierge & Security',
    desc: 'Discreet perimeter access control and hospitality-grade resident support.',
    icon: <Lock size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

const COMMUNITY_SPECS: SpecItem[] = [
  {
    id: 'pavilion',
    title: 'Shared Club Pavilions',
    desc: 'Sunlit architectural lounges crafted for neighbor gatherings and private hosting.',
    icon: <Users size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'gardens',
    title: 'Native Botanical Gardens',
    desc: 'Lush landscaped courtyards bringing biophilic calm to everyday living.',
    icon: <Sprout size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
  {
    id: 'trails',
    title: 'Interconnected Trails',
    desc: 'Tree-canopied pedestrian paths linking residences, pocket parks, and cafés.',
    icon: <Route size={18} strokeWidth={ICON_STROKE} aria-hidden="true" />,
  },
];

export const ProjectDetailsPage: React.FC<{ onNotify?: (msg: string) => void }> = ({
  onNotify,
}) => {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get('project');
  const selected = (slug ? PROPERTIES.find((p) => p.slug === slug) : undefined) || PROPERTIES[0];
  const [angleIdx, setAngleIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DossierTabId>('planning');
  const [archPhotoIdx, setArchPhotoIdx] = useState(0);
  const [amenityPhotoIdx, setAmenityPhotoIdx] = useState(0);

  useEffect(() => {
    setAngleIdx(0);
    setArchPhotoIdx(0);
    setAmenityPhotoIdx(0);
  }, [selected.slug]);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#amenities') {
        setActiveTab('amenities');
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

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
  const archPhotos = [
    { src: designImgLeft, label: selected.angles[1]?.label || 'Architectural Terrace' },
    { src: designImgRight, label: selected.angles[2]?.label || 'Interior Architecture' },
  ];
  const amenityPhotos = [
    { src: ASSETS.detailAmenity1, label: 'Private Screening Room' },
    { src: ASSETS.detailAmenity2, label: 'Tiered Acoustic Seating' },
  ];
  const currentTabIdx = DOSSIER_TABS.findIndex((t) => t.id === activeTab);
  const nextTab = DOSSIER_TABS[(currentTabIdx + 1) % DOSSIER_TABS.length];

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
                <a
                  href="#amenities"
                  className="btn-glass-dark"
                  onClick={() => setActiveTab('amenities')}
                >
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
                  <ArrowUpRight size={20} strokeWidth={ICON_STROKE} aria-hidden="true" />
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
        <section id="amenities" className="section-block">
          <div className="main-container detail-main-sec">
            <div className="detail-article-card glass pdos">
              {/* Top Architectural Dossier Tab Bar */}
              <div className="pdos__tabs" role="tablist" aria-label="Project details sections">
                {DOSSIER_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`pdos__tab ${isActive ? 'pdos__tab--active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <span className="pdos__tab-icon">{tab.icon}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Panel */}
              <div key={activeTab} className="pdos__panel" role="tabpanel">
                {activeTab === 'planning' && (
                  <>
                    <div className="pdos__head">
                      <span className="pdos__kicker">
                        <span className="card-accent-dot" aria-hidden="true" />
                        <span>01 · Masterplan &amp; Engineering</span>
                      </span>
                      <h2 className="pdos__title">Planning &amp; Development</h2>
                      <p className="pdos__lead">
                        Every phase of {title} — from solar orientation studies to structural
                        handover — was calibrated for generational performance.
                      </p>
                    </div>

                    <div className="pdos__media-frame">
                      <img
                        className="pdos__media-img"
                        src={ASSETS.detailPlanImg}
                        alt="Architectural 3D floorplan"
                      />
                      <span className="pdos__media-pill">3D Architectural Floorplan</span>
                    </div>

                    <div className="pdos__specs">
                      {PLANNING_SPECS.map((item) => (
                        <div key={item.id} className="pdos__spec-card">
                          <span className="pdos__spec-icon">{item.icon}</span>
                          <div className="pdos__spec-text">
                            <h3 className="pdos__spec-title">{item.title}</h3>
                            <p className="pdos__spec-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activeTab === 'architecture' && (
                  <>
                    <div className="pdos__head">
                      <span className="pdos__kicker">
                        <span className="card-accent-dot" aria-hidden="true" />
                        <span>02 · Form &amp; Materiality</span>
                      </span>
                      <h2 className="pdos__title">Design &amp; Architecture</h2>
                      <p className="pdos__lead">
                        Contemporary minimalism paired with warm natural stone, expansive thermal
                        glazing, and naturally cross-ventilated floorplates.
                      </p>
                    </div>

                    <div className="pdos__gallery">
                      <div className="pdos__media-frame">
                        <img
                          key={archPhotos[archPhotoIdx].src}
                          className="pdos__media-img pdos__media-img--fade"
                          src={archPhotos[archPhotoIdx].src}
                          alt={`${title} — ${archPhotos[archPhotoIdx].label}`}
                        />
                        <span className="pdos__media-pill">{archPhotos[archPhotoIdx].label}</span>
                      </div>

                      <div className="pdos__thumbs" role="group" aria-label="Architecture views">
                        {archPhotos.map((photo, idx) => (
                          <button
                            key={photo.label}
                            type="button"
                            className={`pdos__thumb ${
                              archPhotoIdx === idx ? 'pdos__thumb--active' : ''
                            }`}
                            onClick={() => setArchPhotoIdx(idx)}
                          >
                            <img src={photo.src} alt="" />
                            <span>{photo.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pdos__specs">
                      {ARCHITECTURE_SPECS.map((item) => (
                        <div key={item.id} className="pdos__spec-card">
                          <span className="pdos__spec-icon">{item.icon}</span>
                          <div className="pdos__spec-text">
                            <h3 className="pdos__spec-title">{item.title}</h3>
                            <p className="pdos__spec-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activeTab === 'amenities' && (
                  <>
                    <div className="pdos__head">
                      <span className="pdos__kicker">
                        <span className="card-accent-dot" aria-hidden="true" />
                        <span>03 · Private Resident Suite</span>
                      </span>
                      <h2 className="pdos__title">Curated Amenities</h2>
                      <p className="pdos__lead">
                        A private collection of wellness, entertainment, and hospitality-grade
                        services designed around effortless daily living.
                      </p>
                    </div>

                    <div className="pdos__specs pdos__specs--2col">
                      {AMENITY_SPECS.map((item) => (
                        <div key={item.id} className="pdos__spec-card">
                          <span className="pdos__spec-icon">{item.icon}</span>
                          <div className="pdos__spec-text">
                            <h3 className="pdos__spec-title">{item.title}</h3>
                            <p className="pdos__spec-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pdos__gallery">
                      <div className="pdos__media-frame">
                        <img
                          key={amenityPhotos[amenityPhotoIdx].src}
                          className="pdos__media-img pdos__media-img--fade"
                          src={amenityPhotos[amenityPhotoIdx].src}
                          alt={amenityPhotos[amenityPhotoIdx].label}
                        />
                        <span className="pdos__media-pill">
                          {amenityPhotos[amenityPhotoIdx].label}
                        </span>
                      </div>

                      <div className="pdos__thumbs" role="group" aria-label="Amenity views">
                        {amenityPhotos.map((photo, idx) => (
                          <button
                            key={photo.label}
                            type="button"
                            className={`pdos__thumb ${
                              amenityPhotoIdx === idx ? 'pdos__thumb--active' : ''
                            }`}
                            onClick={() => setAmenityPhotoIdx(idx)}
                          >
                            <img src={photo.src} alt="" />
                            <span>{photo.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'community' && (
                  <>
                    <div className="pdos__head">
                      <span className="pdos__kicker">
                        <span className="card-accent-dot" aria-hidden="true" />
                        <span>04 · Neighborhood Fabric</span>
                      </span>
                      <h2 className="pdos__title">Community &amp; Grounds</h2>
                      <p className="pdos__lead">
                        Beyond private residences, {title} fosters lasting connection through
                        shared club pavilions, botanical gardens, and walkable trails.
                      </p>
                    </div>

                    <div className="pdos__media-frame">
                      <img
                        className="pdos__media-img"
                        src={ASSETS.detailCommunity}
                        alt="Community pavilion and lounge"
                      />
                      <span className="pdos__media-pill">Club Pavilion &amp; Botanical Lounge</span>
                    </div>

                    <div className="pdos__specs">
                      {COMMUNITY_SPECS.map((item) => (
                        <div key={item.id} className="pdos__spec-card">
                          <span className="pdos__spec-icon">{item.icon}</span>
                          <div className="pdos__spec-text">
                            <h3 className="pdos__spec-title">{item.title}</h3>
                            <p className="pdos__spec-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Architectural Takeaway Footer + Quick Next Chapter */}
              <div className="pdos__footer">
                <div className="pdos__takeaway">
                  <span className="pdos__takeaway-label">
                    <span className="card-accent-dot" aria-hidden="true" />
                    <span>Colon Standard</span>
                  </span>
                  <p className="pdos__takeaway-text">
                    {title} pairs architectural clarity with everyday livability — setting a modern
                    benchmark for {selected.type.toLowerCase()} development.
                  </p>
                </div>

                <button
                  type="button"
                  className="pdos__next-btn"
                  onClick={() => setActiveTab(nextTab.id)}
                >
                  <span>Next: {nextTab.label}</span>
                  <span aria-hidden="true">→</span>
                </button>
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
                  <ArrowLeft size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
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
