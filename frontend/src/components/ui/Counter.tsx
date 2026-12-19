import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';

/** Counts up to `value` once visible. `plain` skips thousands separators (e.g. a year). */
export function Counter({ value, suffix = '', plain = false, from }: { value: number; suffix?: string; plain?: boolean; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const start = from ?? (plain ? Math.max(0, value - 60) : 0);
  const [display, setDisplay] = useState(start);

  useEffect(() => {
    if (!inView) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const controls = animate(start, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, start, value]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      <span aria-hidden>
        {plain ? display : display.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  );
}
