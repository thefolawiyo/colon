import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { ColonLogo } from './ColonLogo';
import {
  ICON_STROKE,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from './Icons';

const WORDMARK_LETTERS = [
  { char: 'C', cx: 173 },
  { char: 'O', cx: 518 },
  { char: 'L', cx: 864 },
  { char: 'O', cx: 1210 },
  { char: 'N', cx: 1555 },
] as const;

const SIM_WIDTH = 1728;
const PHYSICS_DT = 1 / 240;

interface LetterPhysics {
  y: number;
  vy: number;
  angle: number;
  vAngle: number;
  squash: number;
  vSquash: number;
  launchAt: number | null;
  launchSpeed: number;
  launchSpin: number;
}

const createLetterState = (): LetterPhysics => ({
  y: 0,
  vy: 0,
  angle: 0,
  vAngle: 0,
  squash: 0,
  vSquash: 0,
  launchAt: null,
  launchSpeed: 0,
  launchSpin: 0,
});

interface FooterProps {
  onNotify?: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNotify }) => {
  const [email, setEmail] = useState('');
  const simRef = useRef<{
    letters: LetterPhysics[];
    els: Array<HTMLSpanElement | null>;
    pointerX: number | null;
    lastMove: { x: number; time: number } | null;
    speed: number;
    frame: number | null;
    lastTime: number | null;
    carry: number;
  }>({
    letters: WORDMARK_LETTERS.map(createLetterState),
    els: [],
    pointerX: null,
    lastMove: null,
    speed: 0,
    frame: null,
    lastTime: null,
    carry: 0,
  });

  const startLoop = useCallback(() => {
    const state = simRef.current;
    if (state.frame !== null) return;

    const tick = (now: number) => {
      const dt = Math.min((now - (state.lastTime ?? now)) / 1000 || 1 / 60, 0.05);
      state.lastTime = now;
      state.speed *= Math.exp(-2.5 * dt);
      const speedBoost = 1 + 0.9 * Math.min(1, state.speed / 2200);
      state.carry += dt;

      let steps = 0;
      while (state.carry >= PHYSICS_DT && steps < 16) {
        const ys = state.letters.map((l) => l.y);
        const lastIdx = ys.length - 1;

        state.letters.forEach((l, idx) => {
          if (l.launchAt !== null && now >= l.launchAt) {
            l.vy = Math.min(l.vy, -l.launchSpeed);
            l.vAngle += l.launchSpin;
            l.launchAt = null;
          }

          const coupling =
            35 *
            ((idx > 0 ? ys[idx - 1] - ys[idx] : 0) + (idx < lastIdx ? ys[idx + 1] - ys[idx] : 0));

          let targetAngle = 0;
          let targetSquash = 0;

          if (state.pointerX !== null) {
            const dx = WORDMARK_LETTERS[idx].cx - state.pointerX;
            const influence = Math.max(0, 1 - (dx / 700) ** 2);
            targetAngle =
              influence > 0
                ? (180 / Math.PI) * Math.atan((180 * dx) / 490000) * Math.min(1, 2 * influence)
                : 0;
            l.vy += (140 * (-90 * speedBoost * influence - l.y) - 17 * l.vy + coupling) * PHYSICS_DT;
            l.y += l.vy * PHYSICS_DT;
          } else {
            const accel = 2600 + coupling;
            if (l.y < 0 || l.vy < 0 || accel < 0) {
              l.vy = (l.vy + accel * PHYSICS_DT) * Math.exp(-0.6 * PHYSICS_DT);
              l.y += l.vy * PHYSICS_DT;
              if (l.y >= 0 && l.vy > 0) {
                const impact = l.vy;
                l.y = 0;
                l.vy = impact > 120 ? -(0.32 * impact) : 0;
                if (impact > 120) {
                  l.vSquash += Math.min(0.0045 * impact, 3.5);
                }
              }
            } else {
              l.y = 0;
              l.vy = 0;
            }
            if (l.y < 0) {
              targetSquash = -Math.min(0.0001 * Math.abs(l.vy), 0.07);
            }
          }

          l.vAngle += (140 * (targetAngle - l.angle) - 17 * l.vAngle) * PHYSICS_DT;
          l.angle += l.vAngle * PHYSICS_DT;

          l.vSquash += (600 * (targetSquash - l.squash) - 18 * l.vSquash) * PHYSICS_DT;
          l.squash += l.vSquash * PHYSICS_DT;
        });

        state.carry -= PHYSICS_DT;
        steps++;
      }

      if (steps === 16) state.carry = 0;

      let keepRunning = state.pointerX !== null && state.speed > 1;
      state.letters.forEach((l, idx) => {
        if (
          Math.abs(l.vy) > 0.05 ||
          (state.pointerX === null && l.y < 0) ||
          Math.abs(l.vAngle) > 0.01 ||
          Math.abs(l.vSquash) > 0.001 ||
          Math.abs(l.squash) > 0.001 ||
          l.launchAt !== null
        ) {
          keepRunning = true;
        }
        const el = state.els[idx];
        if (el) {
          const sx = (1 + 0.5 * l.squash).toFixed(4);
          const sy = (1 - l.squash).toFixed(4);
          el.style.transform = `translate3d(0, ${l.y.toFixed(2)}px, 0) rotate(${l.angle.toFixed(2)}deg) scale(${sx}, ${sy})`;
        }
      });

      if (keepRunning) {
        state.frame = requestAnimationFrame(tick);
      } else {
        state.frame = null;
        state.lastTime = null;
        state.carry = 0;
      }
    };

    state.frame = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const state = simRef.current;
    return () => {
      if (state.frame !== null) cancelAnimationFrame(state.frame);
    };
  }, []);

  const getSimX = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * SIM_WIDTH;
  };

  const handleWordmarkPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (
        e.pointerType !== 'mouse' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      const state = simRef.current;
      const x = getSimX(e);
      if (state.lastMove && e.timeStamp > state.lastMove.time) {
        const instantSpeed =
          Math.abs(x - state.lastMove.x) / ((e.timeStamp - state.lastMove.time) / 1000);
        state.speed = 0.7 * state.speed + 0.3 * instantSpeed;
      }
      state.lastMove = { x, time: e.timeStamp };
      state.pointerX = x;
      startLoop();
    },
    [startLoop]
  );

  const handleWordmarkPointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') return;
      const state = simRef.current;
      state.pointerX = null;
      state.lastMove = null;
      startLoop();
    },
    [startLoop]
  );

  const handleWordmarkPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const state = simRef.current;
      const x = getSimX(e);
      const now = performance.now();
      state.pointerX = null;
      WORDMARK_LETTERS.forEach((item, idx) => {
        const dx = item.cx - x;
        const l = state.letters[idx];
        l.launchAt = now + (Math.abs(dx) / 2200) * 1000;
        l.launchSpeed = 780 * (1 - 0.45 * Math.min(1, Math.abs(dx) / SIM_WIDTH));
        l.launchSpin = 60 * Math.sign(dx || 1);
      });
      startLoop();
    },
    [startLoop]
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onNotify?.('Please enter a valid email address.');
      return;
    }
    onNotify?.(`Subscribed ${email.trim()} to Colon’s quarterly dispatch.`);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />

      <div className="main-container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-mark">
                <ColonLogo />
              </span>
              <span className="footer__logo-text">Colon</span>
            </Link>

            <div className="footer__offices">
              <div className="footer__office">
                <p className="footer__office-title">Headquarters</p>
                <p className="footer__office-addr">
                  560 Mission St, Suite 1800, San Francisco, CA 94105
                </p>
              </div>
              <div className="footer__office">
                <p className="footer__office-title">Design &amp; Advisory Studio</p>
                <p className="footer__office-addr">14 Bourdillon Road, Ikoyi, Lagos</p>
              </div>
            </div>

            <form className="footer__email-box" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="footer__email-input"
                placeholder="Email for quarterly dispatches"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email for quarterly dispatches"
              />
              <button
                type="submit"
                className="footer__email-submit"
                aria-label="Subscribe with email"
              >
                <Send size={16} strokeWidth={ICON_STROKE} aria-hidden="true" />
              </button>
            </form>

            <div className="footer__socials">
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on Facebook');
                }}
                className="footer__social-btn"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} strokeWidth={ICON_STROKE} />
              </a>
              <span className="footer__social-sep" aria-hidden="true" />
              <a
                href="#linkedin"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on LinkedIn');
                }}
                className="footer__social-btn"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={16} strokeWidth={ICON_STROKE} />
              </a>
              <span className="footer__social-sep" aria-hidden="true" />
              <a
                href="#twitter"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on X');
                }}
                className="footer__social-btn"
                aria-label="Twitter"
              >
                <TwitterIcon size={16} strokeWidth={ICON_STROKE} />
              </a>
              <span className="footer__social-sep" aria-hidden="true" />
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify?.('Opening Colon on YouTube');
                }}
                className="footer__social-btn"
                aria-label="YouTube"
              >
                <YoutubeIcon size={16} strokeWidth={ICON_STROKE} />
              </a>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__col">
              <p className="footer__col-title">Navigation</p>
              <div className="footer__col-links">
                <Link to="/" className="footer__col-link">
                  Home
                </Link>
                <Link to="/projects" className="footer__col-link">
                  Properties
                </Link>
                <Link to="/about#testimonials" className="footer__col-link">
                  Testimonials
                </Link>
                <Link to="/#faq" className="footer__col-link">
                  FAQs
                </Link>
                <Link to="/privacy-policy" className="footer__col-link">
                  Privacy &amp; Terms
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <p className="footer__col-title">Company</p>
              <div className="footer__col-links">
                <Link to="/about#story" className="footer__col-link">
                  Our Story
                </Link>
                <Link to="/about#story" className="footer__col-link">
                  Our Values
                </Link>
                <Link to="/about#team" className="footer__col-link">
                  Leadership Team
                </Link>
                <Link to="/blog" className="footer__col-link">
                  Studio Journal
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <p className="footer__col-title">Services</p>
              <div className="footer__col-links">
                <Link to="/services" className="footer__col-link">
                  Residential Construction
                </Link>
                <Link to="/services" className="footer__col-link">
                  Commercial Development
                </Link>
                <Link to="/services" className="footer__col-link">
                  Property Management
                </Link>
                <Link to="/projects" className="footer__col-link">
                  Portfolio Map
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <p className="footer__col-title">Contact</p>
              <div className="footer__col-links">
                <Link to="/contact#inquiry" className="footer__col-link">
                  Project Inquiry
                </Link>
                <Link to="/contact#office" className="footer__col-link">
                  Our Offices
                </Link>
                <a href="mailto:hello@colon.studio" className="footer__col-link">
                  hello@colon.studio
                </a>
                <a href="tel:+11234567890" className="footer__col-link">
                  +1 (123) 456-7890
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom-bar">
          <p className="footer__copyright">© 2026 Colon. All Rights Reserved.</p>
          <p className="footer__legal-note">
            Integrated architecture, engineering, and turnkey development across North America, the
            UK, and West Africa.
          </p>
        </div>
      </div>

      {/* Monumental Physics-Driven Bottom Brand Wordmark (COLON) */}
      <div
        className="footer__wordmark-stage"
        onPointerMove={handleWordmarkPointerMove}
        onPointerLeave={handleWordmarkPointerLeave}
        onPointerDown={handleWordmarkPointerDown}
        aria-label="COLON"
      >
        <div className="footer__wordmark-glow" aria-hidden="true" />
        <div className="footer__wordmark" role="presentation">
          {WORDMARK_LETTERS.map((item, idx) => (
            <span
              key={`${item.char}-${idx}`}
              ref={(el) => {
                simRef.current.els[idx] = el;
              }}
              className="footer__wordmark-char"
            >
              {item.char}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};
