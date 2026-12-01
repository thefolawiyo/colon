import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ICON_STROKE } from '../components/Icons';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { BlogCard } from '../components/CardsAndSections';
import { ASSETS, FEATURED_BLOG_SLIDES, BLOG_GRID_POSTS } from '../data/siteData';

const BLOG_FILTER_TABS = ['ALL', 'Home Design', 'Sustainability', 'Renovation'] as const;
type BlogFilterTab = (typeof BLOG_FILTER_TABS)[number];

export const BlogPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<BlogFilterTab>('ALL');
  const [loadedMore, setLoadedMore] = useState(false);

  const heroPairs = [
    [FEATURED_BLOG_SLIDES[0], FEATURED_BLOG_SLIDES[1]],
    [FEATURED_BLOG_SLIDES[1], FEATURED_BLOG_SLIDES[2]],
    [FEATURED_BLOG_SLIDES[2], FEATURED_BLOG_SLIDES[0]],
  ][heroSlide];

  const visiblePosts = useMemo(() => {
    const filtered =
      activeTab === 'ALL'
        ? BLOG_GRID_POSTS
        : BLOG_GRID_POSTS.filter((p) => p.filterCategory === activeTab);
    if (!loadedMore) {
      return filtered;
    }
    return [
      ...filtered,
      ...filtered.slice(0, 3).map((item, idx) => ({
        ...item,
        id: `${item.id}-more-${idx}`,
      })),
    ];
  }, [activeTab, loadedMore]);

  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Editorial Journal Hero + Frosted Glass Featured Carousel */}
        <section className="embassy-hero" aria-label="Colon Journal Hero">
          <img
            className="embassy-hero__bg"
            src={ASSETS.blogBiophilicLiving}
            alt="Sunlit travertine architectural atrium with indoor olive tree and timber stair"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container projects-hero__shell">
            <div className="blog-hero__header">
              <div className="embassy-hero__stack">
                <span className="eyebrow-badge eyebrow-badge--glass-dark">
                  Colon Journal · Research &amp; Architecture
                </span>

                <h1 className="embassy-hero__title">
                  Field notes on architecture{' '}
                  <span className="embassy-hero__title-soft">&amp; building science.</span>
                </h1>
              </div>

              <p className="embassy-hero__lead blog-hero__lead">
                Practical essays on net-zero envelopes, material longevity, and commissioning —
                written by Colon’s architects and engineering leads.
              </p>
            </div>

            <div className="slider-stack">
              <div key={`feat-${heroSlide}`} className="blog-featured-track stage-swap-grid">
                {heroPairs.map((post) => (
                  <article
                    key={post.id}
                    className="blog-featured-card blog-featured-card--glass glass-frost-dark glass-3d"
                  >
                    <img
                      className="blog-featured-card__img"
                      src={post.image}
                      alt={post.title}
                    />
                    <div className="blog-featured-card__body">
                      <div className="blog-featured-card__top">
                        <span className="hero-glass-widget__status">{post.tag}</span>
                        <div className="blog-featured-card__copy">
                          <h2 className="blog-featured-card__glass-title">{post.title}</h2>
                          <p className="blog-featured-card__glass-excerpt">{post.excerpt}</p>
                        </div>
                      </div>

                      <div className="blog-featured-card__glass-footer">
                        <span className="blog-featured-card__glass-date">{post.date}</span>
                        <Link
                          to={`/blog-details?article=${encodeURIComponent(post.slug)}`}
                          className="why-glass-card__link"
                          style={{ marginTop: 0 }}
                        >
                          <span>Read article</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="slider-footer slider-footer--on-dark">
                <p className="slider-counter slider-counter--on-dark">
                  0{heroSlide + 1}
                  <span>/03</span>
                </p>
                <div className="slider-arrows">
                  <button
                    type="button"
                    className="slider-arrow-btn slider-arrow-btn--glass-dark"
                    onClick={() => setHeroSlide((s) => (s === 0 ? 2 : s - 1))}
                    aria-label="Previous featured posts"
                  >
                    <ArrowLeft size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="slider-arrow-btn slider-arrow-btn--glass-dark"
                    onClick={() => setHeroSlide((s) => (s + 1) % 3)}
                    aria-label="Next featured posts"
                  >
                    <ArrowRight size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Filterable Article Grid */}
        <section id="blog-archive" className="section-block">
          <div className="main-container section-stack">
            <div className="section-header-split" style={{ alignItems: 'center' }}>
              <div className="section-header-split__left">
                <span className="eyebrow-badge">Journal Archive</span>
                <h2 className="section-h2">All dispatches</h2>
              </div>

              <div className="tabs-bar glass" role="tablist" aria-label="Blog categories">
                {BLOG_FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`tab-btn ${activeTab === tab ? 'tab-btn--active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div key={`${activeTab}-${loadedMore}`} className="cards-grid-3 stage-swap-grid">
              {visiblePosts.map((post) => (
                <BlogCard key={post.id} post={post} gap32={true} readMoreLabel="Read article →" />
              ))}
            </div>

            <div className="section-center-action">
              <button
                type="button"
                className="btn-surface"
                onClick={() => setLoadedMore((prev) => !prev)}
              >
                {loadedMore ? 'Show Less' : 'Load More Articles'}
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
