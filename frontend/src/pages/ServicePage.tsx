import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

import { serviceBySlug, services } from '../data/services';
import { deliveryProcess, industries, team } from '../data/company';
import { accent } from '../lib/style';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

import { PageHero } from '../components/ui/PageHero';
import { SectionHead } from '../components/ui/SectionHead';
import { Reveal } from '../components/ui/Reveal';
import { TeamGrid } from '../components/ui/TeamGrid';
import { PracticeVisual } from '../components/visuals/PracticeVisual';
import { ProcessTrack } from '../components/home/ProcessTrack';
import { Outcomes } from '../components/home/Outcomes';
import { ContactCta } from '../components/contact/ContactCta';
import { NotFoundPage } from './NotFoundPage';

export function ServicePage() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  useDocumentTitle(service?.name, service?.hero.lede);
  if (!service) return <NotFoundPage />;

  const index = services.indexOf(service);
  const next = services[(index + 1) % services.length];
  const members = service.teamPractice ? team.filter((m) => m.practice === service.teamPractice) : [];

  return (
    <div style={accent(service.key)} key={service.key}>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/#services' }, { label: service.name }]}
        eyebrow={`Service 0${index + 1} · ${service.name}`}
        title={service.hero.title}
        lede={service.hero.lede}
        accentKey={service.key}
        aside={<PracticeVisual practice={service.key} />}
      >
        <a href="#connect" className="btn btn--primary">
          Start a conversation <ArrowRight className="arrow" aria-hidden />
        </a>
        <a href="#offerings" className="btn btn--ghost">
          What we offer
        </a>
      </PageHero>

      {service.platforms && (
        <section className="section section--tight" aria-label="Platform offerings">
          <div className="container">
            <div className="platforms">
              {service.platforms.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08} className="card platform">
                  <span className="pv-mono platform__idx">0{i + 1}</span>
                  <h3 className="h3">{p.name}</h3>
                  <p className="muted">{p.tagline}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.overview && (
        <section className="section overview" aria-labelledby="overview-title">
          <div className="container overview__grid">
            <Reveal>
              <span className="eyebrow">Overview</span>
              <h2 className="h2" id="overview-title" style={{ marginTop: 16 }}>
                {service.overview.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="overview__body">
              {service.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section className="section offerings" id="offerings" aria-labelledby="offerings-title">
        <div className="container">
          <SectionHead
            eyebrow={service.key === 'app' ? 'Power BI-Centric Microsoft Platform Suite' : 'Our Services'}
            title={service.key === 'app' ? 'Microsoft Power Platform Application' : `What we deliver in ${service.short}`}
            id="offerings-title"
          >
            {service.key === 'app'
              ? 'Turbocharge your business with Microsoft Power Platform. Establish scalable, robust, and enterprise-level applications with Viyal’s tech solutions.'
              : undefined}
          </SectionHead>
          <div className="offerings__grid">
            {service.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 0.07} className="card offering">
                <span className="icon-tile">
                  <o.icon aria-hidden />
                </span>
                <h3 className="h3">{o.title}</h3>
                <p className="muted">{o.desc}</p>
                {o.bullets && (
                  <ul className="tick-list">
                    {o.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {service.key === 'app' && (
        <ProcessTrack steps={deliveryProcess} intro="Ideate, design, develop, test, deploy and support — one team, end to end." />
      )}
      {service.steps && (
        <ProcessTrack steps={service.steps} eyebrow="Engagement path" title={`How a ${service.short} engagement runs`} />
      )}

      {service.stack && <StackExplorer stack={service.stack} />}

      <section className="section highlights" aria-labelledby="why-title">
        <div className="container">
          <SectionHead eyebrow="Why Choose Us?" title={`Why teams choose Viyal for ${service.short}`} id="why-title" />
          <div className="highlights__grid">
            {service.highlights.map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 0.06} className="highlight">
                <Sparkles className="highlight__icon" aria-hidden />
                <h3>{h.title}</h3>
                <p className="muted">{h.text}</p>
              </Reveal>
            ))}
          </div>
          {service.showIndustries && (
            <Reveal className="industries">
              <span className="eyebrow">Industries We Serve</span>
              <ul>
                {industries
                  .filter((x) => x !== 'Manufacturing')
                  .map((x) => (
                    <li key={x} className="chip">
                      {x}
                    </li>
                  ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {service.caseClients && <Outcomes clients={service.caseClients} title="User Stories" eyebrow="Case studies" />}

      {members.length > 0 && (
        <section className="section" aria-labelledby="team-title">
          <div className="container">
            <SectionHead eyebrow="People" title="Our Core Team" id="team-title" />
            <TeamGrid members={members} />
          </div>
        </section>
      )}

      <section className="section section--tight" aria-label="Explore other services">
        <div className="container">
          <Link to={`/services/${next.slug}`} className="next-service card" style={accent(next.key)}>
            <span className="eyebrow">Next service</span>
            <span className="next-service__name">
              {next.name} <ArrowRight aria-hidden />
            </span>
            <span className="muted">{next.tagline}</span>
          </Link>
          <Link to="/#services" className="back-link">
            <ArrowLeft aria-hidden /> All services
          </Link>
        </div>
      </section>

      <ContactCta defaultTopic={service.key} title={`Let's talk ${service.short}`} />
    </div>
  );
}

function StackExplorer({ stack }: { stack: { label: string; items: string[]; text?: string }[] }) {
  const [active, setActive] = useState(0);
  const g = stack[active];
  return (
    <section className="section stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionHead eyebrow="Technologies We use" title="The toolbox" id="stack-title" />
        <Reveal className="stack__box card">
          <div className="stack__tabs" role="tablist" aria-label="Technology groups">
            {stack.map((s, i) => (
              <button
                key={s.label}
                role="tab"
                id={`stack-tab-${i}`}
                aria-selected={i === active}
                aria-controls="stack-panel"
                className={`stack__tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                {i === active && <motion.span layoutId="stack-pill" className="stack__pill" />}
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={g.label}
              id="stack-panel"
              role="tabpanel"
              aria-labelledby={`stack-tab-${active}`}
              className="stack__panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="stack__items">
                {g.items.map((it, i) => (
                  <motion.li
                    key={it}
                    className="stack__item"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    {it}
                  </motion.li>
                ))}
              </ul>
              {g.text && <p className="muted stack__text">{g.text}</p>}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
