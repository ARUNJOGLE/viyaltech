import { stats } from '../../data/company';
import { Counter } from '../ui/Counter';
import { Reveal } from '../ui/Reveal';

export function Stats() {
  return (
    <section className="stats" aria-label="Viyal in numbers">
      <div className="container">
        <ul className="stats__grid">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.08} className="stats__item">
              <span className="stats__value">
                <Counter value={s.value} suffix={s.suffix} plain={s.plain} />
              </span>
              <span className="stats__label">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
