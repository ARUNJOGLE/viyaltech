import { techMarquee } from '../../data/company';

export function Marquee({ items = techMarquee, label = 'Platforms and technologies we work with' }: { items?: string[]; label?: string }) {
  const row = [...items, ...items];
  return (
    <section className="marquee" aria-label={label}>
      <ul className="sr-only">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="marquee__track" aria-hidden>
        {row.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <span className="marquee__sep">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
