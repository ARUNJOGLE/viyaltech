import { Mail, Phone } from 'lucide-react';
import { company } from '../../data/company';
import { Reveal } from '../ui/Reveal';
import { ContactForm } from './ContactForm';

export function ContactCta({ defaultTopic, title = 'Ready to Innovate With viyal?' }: { defaultTopic?: string; title?: string }) {
  return (
    <section className="section cta" id="connect" aria-labelledby="cta-title">
      <div className="cta__glow" aria-hidden />
      <div className="container cta__grid">
        <Reveal className="cta__copy">
          <span className="eyebrow">Connect With Us</span>
          <h2 className="h2" id="cta-title">
            {title}
          </h2>
          <p className="lede">Give us your contact details, and our team will get in touch with you for further discussions.</p>
          <ul className="cta__direct">
            <li>
              <a href={`mailto:${company.email}`}>
                <Mail aria-hidden /> {company.email}
              </a>
            </li>
            {company.offices.map((o) => (
              <li key={o.id}>
                <a href={o.phones[0].href}>
                  <Phone aria-hidden /> {o.phones[0].label} <span className="muted">· {o.country}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="muted cta__hours">{company.hours}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm defaultTopic={defaultTopic} title="Tell us what you need" />
        </Reveal>
      </div>
    </section>
  );
}
