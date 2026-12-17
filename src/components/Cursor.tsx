import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Soft follower cursor. Grows into a "View" disc over work tiles.
 * Only on devices with a fine pointer; the native cursor stays visible.
 */
export const Cursor: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !prefersReducedMotion()
  );

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const el = ref.current;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add('is-visible');
      const target = e.target as HTMLElement | null;
      const overTile = !!target?.closest('#s-work .block');
      const overLink = !overTile && !!target?.closest('a, button, .location, input, select, label');
      el.classList.toggle('is-view', overTile);
      el.classList.toggle('is-link', overLink);
    };
    const onLeave = () => el.classList.remove('is-visible');

    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className="c-cursor" ref={ref} aria-hidden="true">
      <span className="c-cursor__dot" />
      <span className="c-cursor__label">View</span>
    </div>
  );
};
