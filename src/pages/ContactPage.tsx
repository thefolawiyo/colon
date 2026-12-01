import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ICON_STROKE, FacebookIcon, TwitterIcon, LinkedinIcon } from '../components/Icons';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { FaqSection } from '../components/CardsAndSections';
import { ProjectInquiryForm } from '../components/ProjectInquiryForm';
import { ASSETS } from '../data/siteData';

export const ContactPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Contact & Headquarters Hero + Concierge Glass Card */}
        <section className="embassy-hero" aria-label="Contact Colon Hero">
          <img
            className="embassy-hero__bg"
            src={ASSETS.capOfficeComplexes}
            alt="Colon mass-timber and glass architectural headquarters plaza"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__grid">
            <div className="embassy-hero__stack">
              <span className="eyebrow-badge eyebrow-badge--glass-dark">
                Get in Touch · Advisory Desk
              </span>

              <h1 className="embassy-hero__title">
                Start a conversation{' '}
                <span className="embassy-hero__title-soft">with our directors.</span>
              </h1>

              <p className="embassy-hero__lead">
                Commissioning a custom estate, evaluating a commercial site, or exploring asset
                stewardship? Speak directly with a senior director in your region.
              </p>

              <div className="home-hero__actions">
                <a href="#inquiry" className="btn-orange">
                  Submit a Project Brief
                </a>
                <a href="tel:+11234567890" className="btn-glass-dark">
                  Call +1 (123) 456-7890
                </a>
              </div>
            </div>

            <div
              className="hero-glass-widget glass-frost-dark glass-3d"
              role="region"
              aria-label="Direct Advisory Concierge"
            >
              <div className="hero-glass-widget__top">
                <div className="hero-glass-widget__titles">
                  <p className="hero-glass-widget__kicker">Direct Concierge</p>
                  <p className="hero-glass-widget__name">San Francisco HQ</p>
                  <p className="hero-glass-widget__loc">560 Mission St, CA 94105</p>
                </div>
                <span className="hero-glass-widget__status">Mon–Sat · Open</span>
              </div>

              <div className="hero-glass-widget__metric-row">
                <div>
                  <p className="hero-glass-widget__metric">
                    <span className="hero-glass-widget__num">&lt; 24</span>
                    <span className="hero-glass-widget__unit">hours</span>
                  </p>
                  <p className="hero-glass-widget__caption">
                    Guaranteed director response on all site briefs
                  </p>
                </div>

                <a
                  href="mailto:hello@colon.studio"
                  className="hero-glass-widget__orb"
                  aria-label="Email hello@colon.studio"
                >
                  <ArrowUpRight size={20} strokeWidth={ICON_STROKE} aria-hidden="true" />
                </a>
              </div>

              <dl className="hero-glass-widget__stats">
                <div className="hero-glass-widget__stat">
                  <dt>Email</dt>
                  <dd>hello@colon</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Studios</dt>
                  <dd>SF · Lagos</dd>
                </div>
                <div className="hero-glass-widget__stat">
                  <dt>Consult</dt>
                  <dd>Complimentary</dd>
                </div>
              </dl>

              <p className="hero-glass-widget__note">
                <span className="hero-glass-widget__spark" aria-hidden="true">
                  ✦
                </span>
                <span>In-person architectural consultations available by appointment.</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Liquid Glass Contact Bento Cards + Inquiry Form */}
        <section id="inquiry" className="section-block">
          <div className="main-container contact-main-sec">
            <div id="office" className="contact-info-col">
              <div className="contact-bento-card glass">
                <span className="eyebrow-badge">Direct Channels</span>
                <h2 className="contact-info-group__title">Reach our advisory desk</h2>
                <div className="contact-info-btns">
                  <a href="mailto:hello@colon.studio" className="contact-pill-btn">
                    <span>hello@colon.studio</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a href="tel:+11234567890" className="contact-pill-btn">
                    <span>+1 (123) 456-7890</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="contact-bento-card glass">
                <h2 className="contact-info-group__title">Headquarters &amp; Studio</h2>
                <p className="contact-address">
                  <strong>San Francisco HQ:</strong> 560 Mission St, Suite 1800, San Francisco, CA
                  94105
                </p>
                <p className="contact-address">
                  <strong>Lagos Studio:</strong> 14 Bourdillon Road, Ikoyi, Lagos
                </p>
                <button
                  type="button"
                  className="btn-surface"
                  onClick={() =>
                    onNotify?.(
                      'Directions to 560 Mission St, Suite 1800, San Francisco, CA 94105 copied.'
                    )
                  }
                >
                  Copy HQ Directions →
                </button>
              </div>

              <div className="contact-bento-card glass">
                <h2 className="contact-info-group__title">Connect with us</h2>
                <div className="contact-social-row">
                  <a
                    href="#facebook"
                    onClick={(e) => {
                      e.preventDefault();
                      onNotify?.('Opening Facebook');
                    }}
                    className="contact-social-btn"
                    aria-label="Facebook"
                  >
                    <FacebookIcon size={18} strokeWidth={ICON_STROKE} />
                  </a>
                  <a
                    href="#x"
                    onClick={(e) => {
                      e.preventDefault();
                      onNotify?.('Opening X');
                    }}
                    className="contact-social-btn"
                    aria-label="X (Twitter)"
                  >
                    <TwitterIcon size={18} strokeWidth={ICON_STROKE} />
                  </a>
                  <a
                    href="#linkedin"
                    onClick={(e) => {
                      e.preventDefault();
                      onNotify?.('Opening LinkedIn');
                    }}
                    className="contact-social-btn"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={18} strokeWidth={ICON_STROKE} />
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-col">
              <div className="contact-form-col__head">
                <span className="eyebrow-badge">Project Brief</span>
                <h2 className="contact-form-col__title">Tell us what you’re building</h2>
                <p className="section-sub">
                  Share your site, scope, and target timeline — a senior project director will
                  respond within one business day.
                </p>
              </div>

              <ProjectInquiryForm
                showLocationSelect={false}
                compact={true}
                onNotify={onNotify}
              />
            </div>
          </div>
        </section>

        {/* 3. FAQ Island */}
        <FaqSection compactBottom={true} island={true} />

        {/* 4. Photo-Backed Liquid Glass CTA Showcase */}
        <CtaBanner />
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
