import { Hero } from '../components/home/Hero';
import { Stats } from '../components/home/Stats';
import { Marquee } from '../components/home/Marquee';
import { ServiceExplorer } from '../components/home/ServiceExplorer';
import { ProcessTrack } from '../components/home/ProcessTrack';
import { Outcomes } from '../components/home/Outcomes';
import { WhyViyal } from '../components/home/WhyViyal';
import { AllianceAndProduct } from '../components/home/AllianceAndProduct';
import { Testimonial } from '../components/home/Testimonial';
import { ContactCta } from '../components/contact/ContactCta';
import { deliveryProcess } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <Stats />
      <Marquee />
      <ServiceExplorer />
      <WhyViyal />
      <ProcessTrack
        steps={deliveryProcess}
        intro="From the first workshop to long-term support, one accountable team takes your product from idea to impact."
      />
      <Outcomes />
      <AllianceAndProduct />
      <Testimonial />
      <ContactCta />
    </>
  );
}
