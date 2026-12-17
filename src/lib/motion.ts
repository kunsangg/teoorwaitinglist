import Lenis from 'lenis';

/**
 * Site-wide motion layer.
 * - Lenis weighted smooth scrolling (skipped for reduced-motion users)
 * - Scroll-driven CSS variables for hero parallax and in-tile video parallax
 * - One IntersectionObserver for every [data-reveal] / .reveal-* element
 */

let lenis: Lenis | null = null;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollToTarget(target: string | number) {
  const el = typeof target === 'string' ? document.getElementById(target) : null;
  if (lenis) {
    lenis.scrollTo(el ?? (target as number), {
      duration: 1.6,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
}

export function lockScroll(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

function updateScrollVars() {
  const vh = window.innerHeight;
  const y = window.scrollY;

  // Hero: 0 at top → 1 once scrolled one viewport
  const hero = document.getElementById('h-hero');
  if (hero) {
    const p = Math.min(Math.max(y / vh, 0), 1);
    hero.style.setProperty('--hero-p', p.toFixed(4));
  }

  // Work tiles: -1 (entering bottom) → 1 (leaving top)
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const center = r.top + r.height / 2;
    const p = (vh / 2 - center) / (vh / 2 + r.height / 2);
    el.style.setProperty('--par', Math.max(-1, Math.min(1, p)).toFixed(4));
  });
}

export function initMotion(): () => void {
  const reduced = prefersReducedMotion();
  const cleanups: Array<() => void> = [];

  if (!reduced) {
    lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    lenis.on('scroll', updateScrollVars);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    });
  } else {
    window.addEventListener('scroll', updateScrollVars, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', updateScrollVars));
  }

  window.addEventListener('resize', updateScrollVars);
  cleanups.push(() => window.removeEventListener('resize', updateScrollVars));
  updateScrollVars();

  // Reveal-on-scroll for everything on the page
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  const observeAll = () =>
    document
      .querySelectorAll('.reveal-up:not(.is-revealed), .reveal-mask:not(.is-revealed), .reveal-clip:not(.is-revealed)')
      .forEach((el) => io.observe(el));
  observeAll();
  const mo = new MutationObserver(observeAll);
  mo.observe(document.body, { childList: true, subtree: true });
  cleanups.push(() => {
    io.disconnect();
    mo.disconnect();
  });

  // Signal that the intro curtain can lift
  requestAnimationFrame(() => document.documentElement.classList.add('is-loaded'));

  return () => cleanups.forEach((fn) => fn());
}
