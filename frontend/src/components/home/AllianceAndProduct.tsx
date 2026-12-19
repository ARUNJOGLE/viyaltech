import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse } from 'lucide-react';

import { alliance } from '../../data/company';
import { knockdok } from '../../data/services';
import { Reveal } from '../ui/Reveal';

export function AllianceAndProduct() {
  return (
    <section className="section duo" aria-label="Our alliance and our product">
      <div className="container duo__grid">
        <Reveal className="card duo__card duo__alliance">
          <span className="eyebrow">Our Alliance</span>
          <p className="muted">{alliance.intro}</p>
          {alliance.partners.map((p) => (
            <div key={p.name} className="partner">
              <div className="partner__logo">
                <img src={p.logo} alt={p.name} width={820} height={153} loading="lazy" />
              </div>
              <p>{p.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="card duo__card duo__product">
          <div className="duo__product-glow" aria-hidden />
          <span className="eyebrow">Our product</span>
          <div className="duo__product-head">
            <span className="icon-tile">
              <HeartPulse aria-hidden />
            </span>
            <h3 className="h3">KnockDok HIS</h3>
          </div>
          <p className="duo__product-lede">{knockdok.lede}</p>
          <p className="muted">{knockdok.summary}</p>
          <ul className="duo__features">
            {knockdok.features.slice(0, 4).map((f) => (
              <li key={f.title} className="chip">
                {f.title}
              </li>
            ))}
          </ul>
          <Link to="/products/knockdok" className="link-arrow">
            Know More <span className="sr-only">about KnockDok</span> <ArrowRight aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
