import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { accent } from '../../lib/style';

const ease = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
  accentKey,
  aside,
  children,
}: {
  crumbs: { label: string; to?: string }[];
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  accentKey?: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={`page-hero${aside ? ' page-hero--split' : ''}`} style={accent(accentKey)}>
      <div className="grid-backdrop" />
      <div className="page-hero__aurora" aria-hidden />
      <div className="container page-hero__inner">
        <div className="page-hero__copy">
          <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <ol className="crumbs">
              {crumbs.map((c, i) => (
                <li key={c.label}>
                  {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  {i < crumbs.length - 1 && <ChevronRight aria-hidden />}
                </li>
              ))}
            </ol>
          </motion.nav>
          <motion.span className="eyebrow accent-text" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease }}>
            {eyebrow}
          </motion.span>
          <motion.h1
            className="page-hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
          >
            {title}
          </motion.h1>
          {lede && (
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease }}>
              {lede}
            </motion.p>
          )}
          {children && (
            <motion.div className="page-hero__actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease }}>
              {children}
            </motion.div>
          )}
        </div>
        {aside && (
          <motion.div className="page-hero__aside" initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease }}>
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
