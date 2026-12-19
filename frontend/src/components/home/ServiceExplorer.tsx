import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { services } from '../../data/services';
import { accent } from '../../lib/style';
import { SectionHead } from '../ui/SectionHead';
import { PracticeVisual } from '../visuals/PracticeVisual';

export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      const next = (active + keys[e.key] + services.length) % services.length;
      setActive(next);
      tabsRef.current[next]?.focus();
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : services.length - 1;
      setActive(next);
      tabsRef.current[next]?.focus();
    }
  };

  return (
    <section className="section explorer" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead eyebrow="What we do" title="Personalized Strategies for Your Varied Needs" id="services-title" split>
          Four practices, one team. Pick a discipline to see how we help — or combine them, the way most of our clients do.
        </SectionHead>

        <div className="explorer__body">
          <div className="explorer__tabs" role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {services.map((svc, i) => (
              <button
                key={svc.key}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                role="tab"
                id={`tab-${svc.key}`}
                aria-selected={i === active}
                aria-controls={`panel-${svc.key}`}
                tabIndex={i === active ? 0 : -1}
                className={`explorer__tab${i === active ? ' is-active' : ''}`}
                style={accent(svc.key)}
                onClick={() => setActive(i)}
              >
                <span className="explorer__num">0{i + 1}</span>
                <span className="explorer__tab-text">
                  <span className="explorer__tab-name">{svc.name}</span>
                  <span className="explorer__tab-tag">{svc.tagline}</span>
                </span>
                <svc.icon className="explorer__tab-icon" aria-hidden />
                {i === active && <motion.span layoutId="explorer-indicator" className="explorer__indicator" />}
              </button>
            ))}
          </div>

          <div className="explorer__stage card" style={accent(s.key)}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.key}
                id={`panel-${s.key}`}
                role="tabpanel"
                aria-labelledby={`tab-${s.key}`}
                className="explorer__panel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="explorer__panel-copy">
                  <div className="explorer__panel-head">
                    <span className="icon-tile">
                      <s.icon aria-hidden />
                    </span>
                    <h3 className="h3">{s.name}</h3>
                  </div>
                  <p className="muted">{s.summary}</p>
                  <ul className="explorer__points">
                    {s.points.map((p) => (
                      <li key={p} className="chip">
                        <span className="dot" aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services/${s.slug}`} className="link-arrow">
                    Know More <span className="sr-only">about {s.name}</span>
                    <ArrowRight aria-hidden />
                  </Link>
                </div>
                <PracticeVisual practice={s.key} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
