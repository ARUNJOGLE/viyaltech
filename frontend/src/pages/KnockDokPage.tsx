import type { CSSProperties } from 'react';
import { Activity, ArrowRight, Boxes, Coins, Database, Network, Pill, Server } from 'lucide-react';

import { knockdok } from '../data/services';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/ui/PageHero';
import { SectionHead } from '../components/ui/SectionHead';
import { Reveal } from '../components/ui/Reveal';
import { ContactForm } from '../components/contact/ContactForm';

const featureIcons = [Server, Boxes, Network, Activity, Coins, Pill];

export function KnockDokPage() {
  useDocumentTitle('KnockDok HIS', knockdok.lede);
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }, { label: 'KnockDok HIS' }]}
        eyebrow="Our product · Healthcare"
        title={knockdok.title}
        lede={knockdok.lede}
        accentKey="brand"
        aside={<HospitalGraph />}
      >
        <a href="#knockdok-enquiry" className="btn btn--primary">
          Talk to our team <ArrowRight className="arrow" aria-hidden />
        </a>
      </PageHero>

      <section className="section overview" aria-label="About KnockDok">
        <div className="container overview__grid">
          <Reveal>
            <span className="eyebrow">Connecting the digital dots</span>
            <h2 className="h2" style={{ marginTop: 16 }}>
              Knockdok: Connected Care, Smarter Hospitals
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="overview__body">
            <p>{knockdok.intro}</p>
            <p>{knockdok.summary}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="challenges-title">
        <div className="container">
          <SectionHead eyebrow="The problem" title="A Medical Practitioners' Key Challenges" id="challenges-title">
            The KnockDok platform is designed to address most of the challenges associated with digital transformation. It caters to the following issues:
          </SectionHead>
          <ol className="challenges">
            {knockdok.challenges.map((c, i) => (
              <Reveal as="li" key={c} delay={(i % 4) * 0.05} className="challenge">
                <span className="pv-mono">{String(i + 1).padStart(2, '0')}</span>
                <p>{c}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="platform-title">
        <div className="container">
          <SectionHead eyebrow="The platform" title="KnockDok – Your Complete Digital Hospital Platform" id="platform-title">
            {knockdok.platform}
          </SectionHead>
          <div className="offerings__grid">
            {knockdok.features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <Reveal key={f.title} delay={(i % 3) * 0.07} className="card offering">
                  <span className="icon-tile">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="h3">{f.title}</h3>
                  <p className="muted">{f.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="Why KnockDok">
        <div className="container">
          <ul className="statements">
            {knockdok.closing.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.05}>
                {c}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section cta" id="knockdok-enquiry" aria-labelledby="kd-cta">
        <div className="cta__glow" aria-hidden />
        <div className="container cta__grid">
          <Reveal className="cta__copy">
            <span className="eyebrow">Get a demo</span>
            <h2 className="h2" id="kd-cta">
              Leverage Your Medical Practice With KnockDok
            </h2>
            <p className="lede">{knockdok.cta}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm defaultTopic="knockdok" showHospital title="Talk to the KnockDok team" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

/** Decorative hub-and-spoke diagram of the hospital modules KnockDok unifies. */
function HospitalGraph() {
  const nodes = ['Patients', 'Labs', 'Pharmacy', 'Billing', 'Insurance', 'EMR'];
  return (
    <div className="kd-graph" aria-hidden>
      <div className="kd-graph__ring" />
      <div className="kd-graph__core">
        <Database />
        <span>KnockDok</span>
      </div>
      {nodes.map((n, i) => (
        <span key={n} className="kd-graph__node" style={{ '--i': i, '--n': nodes.length } as CSSProperties}>
          {n}
        </span>
      ))}
    </div>
  );
}
