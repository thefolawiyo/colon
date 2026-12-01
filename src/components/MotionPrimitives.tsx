import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  '.section-header-split',
  '.section-header-center',
  '.testimonials-sec__header',
  '.faq-sec__header',
  '.property-card',
  '.service-card',
  '.blog-card',
  '.team-card',
  '.why-glass-panel__intro',
  '.why-glass-card',
  '.testimonial-card',
  '.faq-item',
  '.value-bento-card',
  '.stat-card',
  '.services-sub-card',
  '.contact-bento-card',
  '.inquiry-card',
  '.detail-article-card',
  '.detail-sidebar__card',
  '.detail-sidebar__share',
  '.detail-sidebar__readtime',
  '.detail-sidebar__cta',
  '.privacy-card',
  '.cta-photo-island',
].join(', ');

const SPOTLIGHT_SELECTOR = [
  '.property-card',
  '.service-card',
  '.blog-card',
  '.team-card',
  '.why-glass-card',
  '.hero-glass-widget',
  '.projects-directory-card',
  '.blog-featured-card--glass',
  '.testimonial-card',
  '.faq-item',
  '.value-bento-card',
  '.stat-card',
  '.services-sub-card',
  '.contact-bento-card',
  '.cta-photo-island__card',
  '.detail-sidebar__cta',
].join(', ');

/**
 * Global route-aware motion & micro-interaction engine:
 * 1. Scroll-linked hero parallax CSS variable (--hero-parallax)
 * 2. IntersectionObserver scroll-reveal with sibling stagger indices (--stagger-i)
 * 3. Delegated pointer-tracked specular radial glow (--mx, --my) on glass cards
 */
export const usePageMotionEngine = (): void => {
  const { pathname } = useLocation();

  // 1. Scroll-linked subtle hero parallax (GPU-composited via rAF)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 900);
      document.documentElement.style.setProperty('--hero-parallax', `${(y * 0.16).toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // 2. Delegated cursor-tracked specular glass spotlight (--mx, --my)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let activeCard: HTMLElement | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        SPOTLIGHT_SELECTOR
      ) as HTMLElement | null;
      if (!target) {
        if (activeCard) {
          activeCard.removeAttribute('data-spotlight-active');
          activeCard = null;
        }
        return;
      }
      if (activeCard && activeCard !== target) {
        activeCard.removeAttribute('data-spotlight-active');
      }
      activeCard = target;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      target.style.setProperty('--mx', `${x.toFixed(0)}px`);
      target.style.setProperty('--my', `${y.toFixed(0)}px`);
      target.setAttribute('data-spotlight-active', 'true');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // 3. Route-aware IntersectionObserver scroll reveal + sibling stagger
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add('is-revealed');
            io.unobserve(el);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const bindTargets = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const parentCounts = new Map<Element, number>();

      for (const el of nodes) {
        if (el.dataset.motionBound === '1') continue;
        el.dataset.motionBound = '1';

        const parent = el.parentElement;
        if (parent) {
          const idx = parentCounts.get(parent) ?? 0;
          parentCounts.set(parent, idx + 1);
          el.style.setProperty('--stagger-i', String(idx % 6));
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          // Already in initial viewport: reveal immediately with gentle stagger
          el.classList.add('motion-reveal', 'is-revealed');
        } else {
          el.classList.add('motion-reveal');
          io.observe(el);
        }
      }
    };

    const timer = window.setTimeout(bindTargets, 24);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [pathname]);
};

/**
 * Razor-thin luminous scroll progress bar pinned at the very top of the viewport.
 */
export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!barRef.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 40 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      barRef.current.style.opacity = ratio > 0.01 ? '1' : '0';
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  );
};

/**
 * Live scroll-linked reading progress percentage (12%–100%) for DetailSidebar.
 */
export const useLiveReadingProgress = (): number => {
  const [pct, setPct] = useState(18);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 80) {
        setPct(100);
        return;
      }
      const raw = Math.round(Math.min(100, Math.max(12, (window.scrollY / max) * 100)));
      setPct(raw);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return pct;
};

/**
 * Crisp easeOutExpo count-up number when scrolled into view (SSR-safe: renders target value initially).
 */
export const CountUpStat: React.FC<{
  end: number;
  suffix?: string;
  durationMs?: number;
}> = ({ end, suffix = '', durationMs = 1350 }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(`${end}${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let started = false;
    let raf = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          io.disconnect();
          const t0 = performance.now();

          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - t0) / durationMs);
            // easeOutExpo
            const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
            const current = Math.round(eased * end);
            setDisplay(`${current}${suffix}`);
            if (elapsed < 1) {
              raf = window.requestAnimationFrame(tick);
            }
          };

          setDisplay(`0${suffix}`);
          raf = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [end, suffix, durationMs]);

  return <span ref={ref}>{display}</span>;
};
