import { ArrowRight, Compass, Leaf, Mail, Target, Zap } from 'lucide-react';

import { about, company, team } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { accent } from '../lib/style';
import { PageHero } from '../components/ui/PageHero';
import { SectionHead } from '../components/ui/SectionHead';
import { Reveal } from '../components/ui/Reveal';
import { TeamGrid } from '../components/ui/TeamGrid';
import { Stats } from '../components/home/Stats';

export function AboutPage() {
  useDocumentTitle('About Us', company.mission);
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        eyebrow="Who We Are"
        title="Get to Know Us"
        lede={company.mission}
      >
        <a href="#team" className="btn btn--primary">
          Meet the team <ArrowRight className="arrow" aria-hidden />
        </a>
        <a href="#careers" className="btn btn--ghost">
          Careers
        </a>
      </PageHero>

      <section className="section overview" aria-labelledby="story-title">
        <div className="container overview__grid">
          <Reveal>
            <span className="eyebrow">Corporate Profile</span>
            <h2 className="h2" id="story-title" style={{ marginTop: 16 }}>
              Story of Viyal
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="overview__body">
            <p>{about.story}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" aria-label="Vision and mission">
        <div className="container vm">
          <Reveal className="card vm__card" style={accent('brand')}>
            <span className="icon-tile">
              <Compass aria-hidden />
            </span>
            <h3 className="h3">Our Vision</h3>
            <p>{about.vision}</p>
          </Reveal>
          <Reveal delay={0.08} className="card vm__card" style={accent('app')}>
            <span className="icon-tile">
              <Target aria-hidden />
            </span>
            <h3 className="h3">Our Mission</h3>
            <p>{about.missionLong}</p>
          </Reveal>
        </div>
      </section>

      <Stats />

      <section className="section" id="team" aria-labelledby="team-title">
        <div className="container">
          <SectionHead eyebrow="People" title="The Core Team of Viyal" id="team-title" />
          <TeamGrid members={team} />
        </div>
      </section>

      <section className="section infra" aria-labelledby="infra-title">
        <div className="container infra__grid">
          <Reveal>
            <span className="eyebrow">Infrastructure</span>
            <h2 className="h2" id="infra-title" style={{ marginTop: 16 }}>
              Our Infrastructure
            </h2>
            <ul className="infra__tags">
              {about.infraTags.map((t, i) => (
                <li key={t} className="chip">
                  {[<Zap key="z" aria-hidden />, <Leaf key="l" aria-hidden />, <Compass key="c" aria-hidden />][i]} {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="overview__body">
            <p>{about.infrastructure}</p>
            <div className="infra__stat">
              <span className="infra__big">100%</span>
              <span className="muted">power backup to remain operational day and night</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="life" aria-labelledby="life-title">
        <div className="container">
          <SectionHead eyebrow="Culture" title="Life @ Viyal" id="life-title" />
          <div className="life">
            {about.life.map((l, i) => (
              <Reveal key={l.title} delay={(i % 2) * 0.08} className="card life__card">
                <span className="pv-mono life__idx">0{i + 1}</span>
                <h3 className="h3">{l.title}</h3>
                <p className="muted">{l.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section careers" id="careers" aria-labelledby="careers-title">
        <div className="container">
          <Reveal className="careers__card">
            <span className="eyebrow">Careers</span>
            <h2 className="h2" id="careers-title">
              Be a Part of Viyal
            </h2>
            <p className="lede">{about.careers}</p>
            <p className="careers__tagline gradient-text">{about.careersTagline}</p>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent('Resume — Careers at Viyal')}`} className="btn btn--primary">
              <Mail aria-hidden /> SEND YOUR RESUME
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
