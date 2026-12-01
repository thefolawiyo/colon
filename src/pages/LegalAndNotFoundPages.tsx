import React from 'react';
import { Link } from 'react-router-dom';
import { BgElements } from '../components/BgElements';
import { Navbar } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';
import { ASSETS } from '../data/siteData';

export const PrivacyPolicyPage: React.FC<{ onNotify?: (msg: string) => void }> = ({
  onNotify,
}) => {
  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        {/* 1. E-Embassy Full-Bleed Governance Hero */}
        <section className="embassy-hero" aria-label="Privacy Policy Hero">
          <img
            className="embassy-hero__bg"
            src={ASSETS.aboutHeroBg}
            alt="Architectural glass-and-bronze towers"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container embassy-hero__compact-inner">
            <span className="eyebrow-badge eyebrow-badge--glass-dark">
              Legal &amp; Governance
            </span>
            <h1 className="embassy-hero__title">
              Privacy Policy &amp;{' '}
              <span className="embassy-hero__title-soft">Data Stewardship.</span>
            </h1>
            <p className="embassy-hero__lead">
              How Colon protects client confidentiality, project briefs, and personal data across
              our digital and advisory services · Last updated November 2026.
            </p>
          </div>
        </section>

        {/* 2. Frosted Liquid Glass Governance Document */}
        <section className="section-block">
          <div className="main-container privacy-body">
            <div className="privacy-card glass">
              <div className="privacy-content">
                <p className="detail-article__p">
                  This Privacy Policy describes Colon’s policies and procedures on the collection,
                  use, and disclosure of your information when you use our website and advisory
                  services, and explains your privacy rights and how applicable law protects you.
                </p>

                <h2 className="privacy-h2">Collecting and Using Your Personal Data</h2>

                <h3 className="privacy-h3">Retention of Your Personal Data</h3>
                <p className="detail-article__p">
                  Colon will retain your Personal Data only for as long as is necessary for the
                  purposes set out in this Privacy Policy, including complying with legal
                  obligations, resolving disputes, and enforcing project or advisory agreements.
                </p>
                <p className="detail-article__p">
                  Usage Data is retained for internal performance and security analysis so we can
                  continually improve site reliability and client service.
                </p>

                <h3 className="privacy-h3">Transfer of Your Personal Data</h3>
                <p className="detail-article__p">
                  Your information, including Personal Data, is processed at Colon’s operating
                  offices and secure cloud infrastructure providers. We take all steps reasonably
                  necessary to ensure your data is treated securely and in accordance with
                  industry-standard encryption and access controls.
                </p>

                <h3 className="privacy-h3">Managing or Deleting Your Data</h3>
                <p className="detail-article__p">
                  You have the right to request access to, correction of, or deletion of Personal
                  Data we have collected about you. Contact our privacy desk at{' '}
                  <a href="mailto:hello@colon.studio" className="underline-link">
                    hello@colon.studio
                  </a>{' '}
                  at any time to submit a request.
                </p>

                <h3 className="privacy-h3">Disclosure of Personal Data</h3>

                <h4 className="privacy-h4">Business Transactions</h4>
                <p className="detail-article__p">
                  If Colon is involved in a merger, acquisition, or asset reorganization, we will
                  provide notice before Personal Data is transferred or becomes subject to an
                  updated Privacy Policy.
                </p>

                <h4 className="privacy-h4">Legal Requirements</h4>
                <p className="detail-article__p">
                  Under certain circumstances, Colon may disclose Personal Data if required to do so
                  by law or in response to valid requests by public authorities.
                </p>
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

export const NotFoundPage: React.FC<{ onNotify?: (msg: string) => void }> = ({ onNotify }) => {
  return (
    <div className="page-shell">
      <BgElements variant="inner" />
      <Navbar />

      <main>
        <section className="embassy-hero" aria-label="Page Not Found">
          <img
            className="embassy-hero__bg"
            src={ASSETS.heroEstateBg}
            alt="Modern architectural residence at twilight"
          />
          <div className="embassy-hero__veil" aria-hidden="true" />
          <div className="embassy-hero__gradient" aria-hidden="true" />

          <div className="main-container notfound-glass-wrap">
            <div className="notfound-glass-card glass-frost-dark glass-3d">
              <span className="eyebrow-badge eyebrow-badge--glass-dark">
                Error 404 · Route Not Found
              </span>
              <h1 className="embassy-hero__title" style={{ fontSize: 'var(--text-display)' }}>
                This blueprint doesn’t exist.
              </h1>
              <p className="embassy-hero__lead" style={{ maxWidth: 460 }}>
                The page you are looking for may have moved or been archived. Return to our studio
                home or explore our signature developments below.
              </p>
              <div className="home-hero__actions" style={{ justifyContent: 'center' }}>
                <Link to="/" className="btn-orange">
                  Back to Home
                </Link>
                <Link to="/projects" className="btn-glass-dark">
                  Explore Portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onNotify={onNotify} />
    </div>
  );
};
