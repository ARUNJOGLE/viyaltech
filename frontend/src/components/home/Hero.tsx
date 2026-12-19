import { useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { company } from '../../data/company';
import { services } from '../../data/services';
import { accent } from '../../lib/style';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % services.length), 3200);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = services[active];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="grid-backdrop" />
      <div className="hero__aurora" style={accent(current.key)} aria-hidden />

      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="eyebrow">{company.name} · Chennai &amp; Georgia</span>
          </motion.div>

          <h1 id="hero-title" className="display hero__title">
            {company.heroTitle.map((line, i) => (
              <span key={line} className="hero__line">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}
                >
                  {i === 1 ? (
                    <>
                      Our <span className="gradient-text">Customised</span> solutions
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="hero__rotator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="muted">Engineered across</span>
            <span className="hero__word" style={accent(current.key)} aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current.key}
                  initial={{ y: 22, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -22, opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease }}
                >
                  <span className="dot" /> {current.name}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            className="lede hero__lede"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
          >
            Sales Performance Management, AWS cloud, cyber security and application development — one partner for the
            systems that pay your sellers, run your operations and protect your data.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease }}
          >
            <a href="#services" className="btn btn--primary">
              Explore services <ArrowRight className="arrow" aria-hidden />
            </a>
            <Link to="/contact" className="btn btn--ghost">
              Talk to an expert
            </Link>
          </motion.div>
        </div>

        <Orbit
          active={active}
          onHover={(i) => {
            setPaused(i !== null);
            if (i !== null) setActive(i);
          }}
        />
      </div>

      <div className="hero__scroll" aria-hidden>
        <span />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Orbit */

const ANGLES = [-62, 28, 118, 208];

function Orbit({ active, onHover }: { active: number; onHover: (i: number | null) => void }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotateX = useTransform(sy, (v) => v * -8);
  const rotateY = useTransform(sx, (v) => v * 8);

  return (
    <motion.div
      className="orbit"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.2, ease }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div className="orbit__stage" style={{ rotateX, rotateY }}>
        <div className="orbit__ring orbit__ring--1" />
        <div className="orbit__ring orbit__ring--2" />
        <div className="orbit__ring orbit__ring--3" />

        <div className="orbit__sat orbit__sat--a" aria-hidden>
          <i />
        </div>
        <div className="orbit__sat orbit__sat--b" aria-hidden>
          <i />
        </div>

        <div className="orbit__core">
          <div className="orbit__core-glow" />
          <img src={company.logo} alt="" width={576} height={211} />
        </div>

        <div className="orbit__spin">
          {services.map((s, i) => (
            <div
              key={s.key}
              className={`orbit__arm${i === active ? ' is-active' : ''}`}
              style={{ ...accent(s.key), '--angle': `${ANGLES[i]}deg` } as CSSProperties}
            >
              <span className="orbit__beam" />
              <Link
                to={`/services/${s.slug}`}
                className="orbit__node"
                onPointerEnter={() => onHover(i)}
                onPointerLeave={() => onHover(null)}
                onFocus={() => onHover(i)}
                onBlur={() => onHover(null)}
                aria-label={s.name}
              >
                <span className="orbit__node-inner">
                  <span className="orbit__icon">
                    <s.icon aria-hidden />
                  </span>
                  <span className="orbit__label">
                    {s.short}
                    <ArrowUpRight aria-hidden />
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
