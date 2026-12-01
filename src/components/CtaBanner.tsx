import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/siteData';

export const CtaBanner: React.FC = () => {
  return (
    <section className="cta-section" aria-label="Call to Action">
      <div className="cta-photo-island">
        <img
          className="cta-photo-island__bg"
          src={ASSETS.ctaPavilionBg}
          alt=""
          aria-hidden="true"
        />
        <div className="cta-photo-island__scrim" aria-hidden="true" />

        <div className="main-container cta-photo-island__grid">
          <div className="cta-photo-island__left">
            <span className="eyebrow-badge eyebrow-badge--glass-dark">Commission a Build</span>
            <h2 className="cta-photo-island__title">
              Ready to break ground on your next landmark?
            </h2>
            <p className="cta-photo-island__sub">
              Work directly with Colon’s architects, structural engineers, and project directors to
              move from site feasibility to turnkey handover with one accountable team.
            </p>
            <div className="cta-photo-island__actions">
              <Link to="/contact" className="btn-orange">
                Book a Director Call
              </Link>
              <Link to="/projects" className="btn-glass-dark">
                View Built Works
              </Link>
            </div>
          </div>

          <div className="cta-photo-island__card glass-frost-dark glass-3d">
            <div className="cta-photo-island__card-head">
              <p className="cta-photo-island__kicker">Direct Advisory Desk</p>
              <h3 className="cta-photo-island__heading">Speak with a Project Director</h3>
              <p className="cta-photo-island__desc">
                Outline your site, market, and timeline — we reply within one business day with
                next steps.
              </p>
            </div>

            <div className="cta-photo-island__links">
              <a href="mailto:hello@colon.studio" className="cta-glass-row">
                <span>hello@colon.studio</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="tel:+11234567890" className="cta-glass-row">
                <span>+1 (123) 456-7890</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
