import { Quote } from 'lucide-react';
import { testimonial } from '../../data/company';
import { initials } from '../../lib/style';
import { Reveal } from '../ui/Reveal';

export function Testimonial() {
  return (
    <section className="section testimonial" aria-labelledby="testimonial-title">
      <div className="container">
        <Reveal className="testimonial__card">
          <h2 className="sr-only" id="testimonial-title">
            Our Client Testimonials
          </h2>
          <span className="eyebrow">Our Client Testimonials</span>
          <Quote className="testimonial__mark" aria-hidden />
          <figure>
          <blockquote>
            <p>{testimonial.quote}</p>
          </blockquote>
          <figcaption className="testimonial__by">
            <span className="avatar" aria-hidden>
              {initials(testimonial.name)}
            </span>
            <span>
              <strong>{testimonial.name}</strong>
              <span className="muted">
                {testimonial.role}, {testimonial.company}
              </span>
            </span>
          </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
