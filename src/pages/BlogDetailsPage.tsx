import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ICON_STROKE } from '../components/Icons';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { BlogCard } from '../components/CardsAndSections';
import { DetailSidebar } from '../components/ProjectInquiryForm';
import { ASSETS, FEATURED_BLOG_SLIDES, BLOG_GRID_POSTS } from '../data/siteData';

const TOC_ITEMS = [
  { label: 'Cost Savings', anchorId: 'cost-of-living' },
  { label: 'Environmental Benefits', anchorId: 'environmental-benefits' },
  { label: 'Increased Property Value', anchorId: 'cost-of-living' },
  { label: 'Improved Health and Comfort', anchorId: 'improved-health' },
  { label: 'Tips for Energy-Efficient Homes', anchorId: 'energy-tips' },
  { label: 'Conclusion', anchorId: 'blog-conclusion' },
];

const ALL_ARTICLES = [...FEATURED_BLOG_SLIDES, ...BLOG_GRID_POSTS];

export const BlogDetailsPage: React.FC<{ onNotify?: (msg: string) => void }> = ({
  onNotify,
}) => {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get('article');
  const activePost =
    (slug ? ALL_ARTICLES.find((a) => a.slug === slug) : undefined) || FEATURED_BLOG_SLIDES[1];
  const authorName = activePost.authorName || 'Dr. Amara Robinson';
  const authorRole = activePost.authorRole || 'Director of Building Science · San Francisco, USA';
  const authorImage = activePost.authorImage || ASSETS.authorAmara;

  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Editorial Article Hero + Frosted Metadata Card */}
        <section className="embassy-hero" aria-label={activePost.title}>
          <img className="embassy-hero__bg" src={activePost.image} alt={activePost.title} />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__grid">
            <div className="embassy-hero__stack">
              <Link to="/blog" className="btn-glass-dark btn-glass-dark--sm">
                <span aria-hidden="true">←</span>
                <span>Back to Journal</span>
              </Link>

              <span className="eyebrow-badge eyebrow-badge--glass-dark">
                {activePost.tag} · {activePost.filterCategory}
              </span>

              <h1 className="embassy-hero__title">{activePost.title}</h1>

              <p className="embassy-hero__lead">{activePost.excerpt}</p>

              <div className="home-hero__actions">
                <a href="#cost-of-living" className="btn-orange">
                  Read Full Article
                </a>
                <Link to="/contact" className="btn-glass-dark">
                  Consult an Architect
                </Link>
              </div>
            </div>

            <div
              className="hero-glass-widget glass-frost-dark glass-3d"
              role="region"
              aria-label="Article metadata"
            >
              <div className="hero-glass-widget__top">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src={authorImage}
                    alt={authorName}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '1px solid rgba(255,255,255,0.35)',
                    }}
                  />
                  <div className="hero-glass-widget__titles">
                    <p className="hero-glass-widget__kicker">Written By</p>
                    <p className="hero-glass-widget__name">{authorName}</p>
                    <p className="hero-glass-widget__loc">{authorRole}</p>
                  </div>
                </div>
                <span className="hero-glass-widget__status">8 min read</span>
              </div>

              <dl className="hero-glass-widget__stats">
                <div className="hero-glass-widget__stat">
                  <dt>Published</dt>
                  <dd>{activePost.date}</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Practice</dt>
                  <dd>{activePost.filterCategory}</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Standard</dt>
                  <dd>Net-Zero</dd>
                </div>
              </dl>

              <p className="hero-glass-widget__note">
                <span className="hero-glass-widget__spark" aria-hidden="true">
                  ✦
                </span>
                <span>Peer-reviewed by Colon’s structural and envelope engineering leads.</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Article Card + Sticky Glass Table of Contents Sidebar */}
        <section className="section-block">
          <div className="main-container detail-main-sec">
            <article className="detail-article-card glass">
              <div className="detail-article">
                <p className="detail-article__p">
                  As homeowners and commercial developers prioritize sustainability and operating
                  efficiency, high-performance homes have moved from niche luxury to architectural
                  standard. Here is how modern energy-efficient construction transforms everyday
                  living.
                </p>

                <h2 id="cost-of-living" className="detail-article__h2">
                  Lower Lifetime Operating Costs
                </h2>
                <p className="detail-article__p">
                  One of the most immediate advantages of an energy-efficient building is lower
                  utility consumption. Continuous exterior insulation, triple-pane glazing, and
                  heat-pump HVAC systems reduce energy bills by up to 30% annually while increasing
                  long-term resale value.
                </p>

                <h2 id="environmental-benefits" className="detail-article__h2">
                  Environmental Benefits
                </h2>
                <p className="detail-article__p">
                  Reducing operational energy demand directly cuts carbon emissions across a
                  property’s lifecycle. According to EPA benchmarks, high-efficiency residential
                  neighborhoods eliminate millions of tons of CO₂ each year.
                </p>

                <h2 id="improved-health" className="detail-article__h2">
                  Improved Health and Indoor Comfort
                </h2>
                <p className="detail-article__p">
                  Airtight thermal envelopes paired with balanced energy-recovery ventilation (ERV)
                  maintain consistent room-to-room temperatures while filtering allergens,
                  particulates, and outdoor pollutants.
                </p>

                <h2 id="energy-tips" className="detail-article__h2">
                  Practical Steps for Homeowners
                </h2>
                <p className="detail-article__p">
                  Whether building from the ground up with Colon or upgrading an existing property,
                  prioritize these five high-impact upgrades:
                </p>
                <ol className="detail-article__ol">
                  <li>
                    Seal air leaks around window frames, sill plates, and recessed penetrations.
                  </li>
                  <li>
                    Specify ENERGY STAR heat-pump water heaters and induction kitchen appliances.
                  </li>
                  <li>Integrate rooftop solar photovoltaics with battery storage readiness.</li>
                  <li>Upgrade attic and wall cavities to high-R-value continuous insulation.</li>
                  <li>Deploy automated daylight harvesting and warm-dimming LED fixtures.</li>
                </ol>

                <h2 id="blog-conclusion" className="detail-article__h2">
                  The Takeaway
                </h2>
                <p className="detail-article__p">
                  Energy-efficient architecture rewards owners every day through quieter interiors,
                  cleaner air, lower operating costs, and stronger long-term asset value.
                </p>
              </div>
            </article>

            <DetailSidebar
              boxTitle="Table of Contents"
              items={TOC_ITEMS}
              numbered={true}
              readTimeLabel="8 min read"
              onNotify={onNotify}
            />
          </div>
        </section>

        {/* 3. Recent Articles */}
        <section className="related-sec">
          <div className="section-island-wrap">
            <div className="main-container section-stack">
              <div className="section-header-split">
                <div className="section-header-split__left">
                  <span className="eyebrow-badge">Keep Reading</span>
                  <h2 className="section-h2">Recent articles</h2>
                </div>

                <Link to="/blog" className="btn-back">
                  <ArrowLeft size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
                  <span>View all Articles</span>
                </Link>
              </div>

              <div className="cards-grid-2">
                {BLOG_GRID_POSTS.slice(0, 2).map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    gap32={true}
                    readMoreLabel="Read article →"
                  />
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
