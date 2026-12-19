import { useEffect } from 'react';

/**
 * Feeds the pointer position into `--mx` / `--my` on the hovered `.card`,
 * which drives the radial spotlight defined in base.css.
 * One delegated listener for the whole page.
 */
export function usePointerSpotlight() {
  useEffect(() => {
    if (matchMedia('(hover: none)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.card') as HTMLElement | null;
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
}
