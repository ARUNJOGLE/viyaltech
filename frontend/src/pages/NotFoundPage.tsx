import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '../data/services';
import { accent } from '../lib/style';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <section className="section notfound">
      <div className="grid-backdrop" />
      <div className="container notfound__inner">
        <span className="eyebrow">Error 404</span>
        <h1 className="display notfound__code">
          Lost in <span className="gradient-text">orbit</span>
        </h1>
        <p className="lede">The page you were looking for has moved or never existed. Try one of these instead:</p>
        <ul className="notfound__links">
          {services.map((s) => (
            <li key={s.key}>
              <Link to={`/services/${s.slug}`} className="chip" style={accent(s.key)}>
                <span className="dot" aria-hidden /> {s.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/" className="btn btn--primary">
          Back to home <ArrowRight className="arrow" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
