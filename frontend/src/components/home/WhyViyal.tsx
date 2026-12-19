import { Award, Handshake, Layers, Target } from 'lucide-react';
import { industries, whyViyal } from '../../data/company';
import { SectionHead } from '../ui/SectionHead';
import { Reveal } from '../ui/Reveal';

const icons = [Layers, Award, Handshake, Target];

export function WhyViyal() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container">
        <SectionHead eyebrow="Why Viyal" title="Built on depth, delivered with care" id="why-title" />
        <div className="why__grid">
          {whyViyal.map((w, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={w.title} delay={i * 0.07} className="card why__card">
                <span className="icon-tile">
                  <Icon aria-hidden />
                </span>
                <h3 className="h3">{w.title}</h3>
                <p className="muted">{w.text}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="industries">
          <span className="eyebrow">Industries we serve</span>
          <ul>
            {industries.map((x) => (
              <li key={x} className="chip">
                {x}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
