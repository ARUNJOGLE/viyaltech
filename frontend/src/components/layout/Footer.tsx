import { Link } from 'react-router-dom';
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';

import { Logo } from '../ui/Logo';
import { SocialIcon } from '../ui/SocialIcon';
import { company } from '../../data/company';
import { services } from '../../data/services';
import { accent } from '../../lib/style';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo className="site-footer__logo" />
            <p className="muted">{company.mission}</p>
            <div className="site-footer__social">
              <span className="eyebrow">Follow us on</span>
              <div>
                {company.social.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={`${company.name} on ${s.label}`}>
                    <SocialIcon name={s.label} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Our Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.key}>
                  <Link to={`/services/${s.slug}`} style={accent(s.key)}>
                    <span className="dot" aria-hidden /> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Our Links</h2>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/products/knockdok">KnockDok HIS</Link>
              </li>
              <li>
                <Link to="/about#life">Life @ Viyal</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col site-footer__offices">
            <h2 className="site-footer__heading">Office Location</h2>
            {company.offices.map((o) => (
              <address key={o.id}>
                <strong>{o.country}</strong>
                <a href={o.map} target="_blank" rel="noreferrer" className="site-footer__line">
                  <MapPin aria-hidden />
                  <span>
                    {o.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </a>
                {o.phones.map((p) => (
                  <a key={p.href} href={p.href} className="site-footer__line">
                    <Phone aria-hidden />
                    <span>
                      {p.label}
                      {'alt' in p && p.alt ? <span className="muted"> / {p.alt}</span> : null}
                    </span>
                  </a>
                ))}
              </address>
            ))}
            <a href={`mailto:${company.email}`} className="site-footer__line">
              <Mail aria-hidden /> {company.email}
            </a>
            <p className="site-footer__line">
              <Clock aria-hidden /> {company.hours}
            </p>
          </div>
        </div>

        <div className="site-footer__wordmark" aria-hidden>
          viyal
        </div>

        <div className="site-footer__bottom">
          <p>{company.copyright}</p>
          <ul>
            {company.legal.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="to-top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <ArrowUp aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
