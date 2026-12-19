import { outcomes } from '../../data/company';
import { serviceByKey } from '../../data/services';
import { accent } from '../../lib/style';
import { SectionHead } from '../ui/SectionHead';
import { Reveal } from '../ui/Reveal';

export function Outcomes({ clients, title = 'Outcomes, not just output', eyebrow = 'Results' }: { clients?: string[]; title?: string; eyebrow?: string }) {
  const list = clients ? outcomes.filter((o) => clients.includes(o.client)) : outcomes;
  if (!list.length) return null;
  return (
    <section className="section outcomes" aria-label={title}>
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title}>
          Results published in our client case studies.
        </SectionHead>
        <div className={`outcomes__grid outcomes__grid--${list.length}`}>
          {list.map((o, i) => (
            <Reveal key={o.client} delay={i * 0.08} className="card outcome" style={accent(o.practice)}>
              <div className="outcome__head">
                <span className="chip">
                  <span className="dot" aria-hidden /> {serviceByKey[o.practice].name}
                </span>
                <span className="outcome__client">{o.client}</span>
              </div>
              <h3 className="h3">{o.title}</h3>
              <p className="muted outcome__context">{o.context}</p>
              <dl className="outcome__metrics">
                {o.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.value}</dt>
                    <dd>{m.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
