import { useEffect, useState } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

import { company, contactIntro } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ContactForm } from '../components/contact/ContactForm';

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function ContactPage() {
  useDocumentTitle('Contact', contactIntro);
  const now = useClock();

  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} eyebrow="Get in Touch With Us" title="Connect with us" lede={contactIntro} />

      <section className="section section--flush-top" aria-label="Offices and enquiry form">
        <div className="container contact">
          <div className="contact__offices">
            {company.offices.map((o, i) => (
              <Reveal key={o.id} delay={i * 0.08} className="card office">
                <div className="office__head">
                  <span className="eyebrow">{o.country}</span>
                  <span className="office__time" title={`Local time in ${o.city}`}>
                    <Clock aria-hidden />
                    {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: o.timeZone })}
                    <span className="muted"> local</span>
                  </span>
                </div>
                <h2 className="h3">{o.city}</h2>
                <address>
                  <a href={o.map} target="_blank" rel="noreferrer" className="office__line">
                    <MapPin aria-hidden />
                    <span>
                      {o.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                      <span className="office__map">Open in Google Maps ↗</span>
                    </span>
                  </a>
                  {o.phones.map((p) => (
                    <a key={p.href} href={p.href} className="office__line">
                      <Phone aria-hidden />
                      <span>
                        {p.label}
                        {'alt' in p && p.alt ? <span className="muted"> ({p.alt})</span> : null}
                      </span>
                    </a>
                  ))}
                </address>
              </Reveal>
            ))}
            <Reveal delay={0.16} className="card office office--mail">
              <a href={`mailto:${company.email}`} className="office__line">
                <Mail aria-hidden /> <span>{company.email}</span>
              </a>
              <p className="office__line">
                <Clock aria-hidden /> <span>{company.hours}</span>
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
