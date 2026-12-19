import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/layout/CommandPalette';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { usePointerSpotlight } from './hooks/usePointerSpotlight';

import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Inner pages load on demand to keep the first (home) download small.
const ServicePage = lazy(() => import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const KnockDokPage = lazy(() => import('./pages/KnockDokPage').then((m) => ({ default: m.KnockDokPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));

/** Scroll to `#id` once it exists (lazy pages render a moment after navigation). */
function scrollToHash(id: string) {
  const started = performance.now();
  const tick = () => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (performance.now() - started < 2000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function App() {
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);

  usePointerSpotlight();

  // New page: start at the top, or at the #hash target once it has rendered.
  useEffect(() => {
    if (location.hash) {
      scrollToHash(location.hash.slice(1));
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  // Ctrl/Cmd + K opens quick navigation anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <div className="noise" aria-hidden />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/products/knockdok" element={<KnockDokPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </MotionConfig>
  );
}
