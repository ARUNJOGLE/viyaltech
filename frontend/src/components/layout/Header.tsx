import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';

import { Logo } from '../ui/Logo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { services, knockdok } from '../../data/services';
import { company } from '../../data/company';
import { accent } from '../../lib/style';

export function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef('');

  // Solid background once scrolled; hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 12);
      setHidden(y > 420 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    addEventListener('keydown', onKey);
    addEventListener('pointerdown', onDown);
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('pointerdown', onDown);
    };
  }, []);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const servicesActive = location.pathname.startsWith('/services');

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${hidden && !megaOpen && !mobileOpen ? ' is-hidden' : ''}`}
    >
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label={`${company.name} — home`}>
          <Logo />
        </Link>

        <nav className="nav" aria-label="Primary">
          <div
            className="nav__item"
            ref={megaRef}
            onPointerEnter={(e) => e.pointerType === 'mouse' && openMega()}
            onPointerLeave={(e) => e.pointerType === 'mouse' && closeMegaSoon()}
          >
            <button
              type="button"
              className={`nav__link${servicesActive ? ' is-active' : ''}`}
              aria-expanded={megaOpen}
              aria-controls="mega-services"
              onPointerDown={(e) => {
                lastPointer.current = e.pointerType;
              }}
              onClick={() => {
                // A mouse already opened it on hover: a click should keep it open, not close it.
                if (lastPointer.current === 'mouse') openMega();
                else setMegaOpen((o) => !o);
                lastPointer.current = '';
              }}
            >
              Services <ChevronDown className={`nav__chev${megaOpen ? ' is-open' : ''}`} aria-hidden />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  id="mega-services"
                  className="mega"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mega__grid">
                    {services.map((s) => (
                      <Link
                        key={s.key}
                        to={`/services/${s.slug}`}
                        className="mega__item"
                        style={accent(s.key)}
                      >
                        <span className="icon-tile">
                          <s.icon aria-hidden />
                        </span>
                        <span>
                          <span className="mega__title">{s.name}</span>
                          <span className="mega__desc">{s.tagline}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link to="/products/knockdok" className="mega__product">
                    <span>
                      <span className="eyebrow">Our product</span>
                      <span className="mega__title">KnockDok HIS</span>
                      <span className="mega__desc">{knockdok.lede}</span>
                    </span>
                    <ArrowUpRight aria-hidden />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/products/knockdok" className="nav__link">
            KnockDok
          </NavLink>
          <NavLink to="/about" className="nav__link">
            About Us
          </NavLink>
          <NavLink to="/contact" className="nav__link">
            Contact
          </NavLink>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="search-trigger" onClick={onOpenPalette} aria-label="Search the site (Ctrl+K)">
            <Search aria-hidden />
            <span className="search-trigger__label">Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <Link to="/contact" className="btn btn--primary btn--sm site-header__cta">
            Let&rsquo;s talk <ArrowRight className="arrow" aria-hidden />
          </Link>
          <button
            type="button"
            className="burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.ul
              className="mobile-menu__list container"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {services.map((s) => (
                <MobileItem key={s.key} to={`/services/${s.slug}`} accent={`var(--${s.key})`} label={s.name} />
              ))}
              <MobileItem to="/products/knockdok" label="KnockDok HIS" />
              <MobileItem to="/about" label="About Us" />
              <MobileItem to="/contact" label="Contact" />
            </motion.ul>
            <div className="container mobile-menu__foot">
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <a href={company.offices[0].phones[0].href}>{company.offices[0].phones[0].label}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const accentStyleFor = accent;

function MobileItem({ to, label, accent }: { to: string; label: string; accent?: string }) {
  return (
    <motion.li
      variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={to} className="mobile-menu__link" style={accentStyleFor(accent)}>
        {accent && <span className="dot" aria-hidden />}
        {label}
        <ArrowRight aria-hidden />
      </Link>
    </motion.li>
  );
}
