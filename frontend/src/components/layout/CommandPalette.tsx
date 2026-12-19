import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Building2, Copy, CornerDownLeft, Hospital, Mail, Phone, Search, SunMoon, Users } from 'lucide-react';

import { services } from '../../data/services';
import { company } from '../../data/company';
import { useTheme } from '../../hooks/useTheme';
import { accent } from '../../lib/style';

type Command = {
  id: string;
  label: string;
  hint: string;
  group: 'Pages' | 'Services' | 'Actions';
  icon: LucideIcon;
  accentKey?: string;
  keywords?: string;
  run: () => void;
};

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { toggle, theme } = useTheme();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Command[]>(() => {
    const go = (to: string) => () => {
      navigate(to);
      onClose();
    };
    return [
      ...services.map<Command>((s) => ({
        id: s.key,
        label: s.name,
        hint: s.tagline,
        group: 'Services',
        icon: s.icon,
        accentKey: s.key,
        keywords: `${s.short} ${s.points.join(' ')}`,
        run: go(`/services/${s.slug}`),
      })),
      { id: 'knockdok', label: 'KnockDok HIS', hint: 'The Digital Hospital Platform', group: 'Pages', icon: Hospital, keywords: 'healthcare hospital product', run: go('/products/knockdok') },
      { id: 'about', label: 'About Us', hint: 'Story, vision, team and life @ Viyal', group: 'Pages', icon: Building2, keywords: 'team careers mission vision', run: go('/about') },
      { id: 'team', label: 'Core team', hint: 'Meet the people behind Viyal', group: 'Pages', icon: Users, keywords: 'people consultants', run: go('/about#team') },
      { id: 'contact', label: 'Contact', hint: 'Offices, phone and enquiry form', group: 'Pages', icon: Mail, keywords: 'enquiry address office', run: go('/contact') },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
        hint: 'Appearance',
        group: 'Actions',
        icon: SunMoon,
        keywords: 'dark light mode appearance',
        run: () => {
          onClose();
          toggle();
        },
      },
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: company.email,
        group: 'Actions',
        icon: Copy,
        keywords: 'mail',
        run: () => {
          navigator.clipboard?.writeText(company.email).then(
            () => setToast('Email copied'),
            () => setToast(company.email),
          );
        },
      },
      {
        id: 'call',
        label: 'Call India office',
        hint: company.offices[0].phones[0].label,
        group: 'Actions',
        icon: Phone,
        keywords: 'phone chennai',
        run: () => {
          location.href = company.offices[0].phones[0].href;
        },
      },
      {
        id: 'call-us',
        label: 'Call USA office',
        hint: company.offices[1].phones[0].label,
        group: 'Actions',
        icon: Phone,
        keywords: 'phone georgia america',
        run: () => {
          location.href = company.offices[1].phones[0].href;
        },
      },
    ];
  }, [navigate, onClose, toggle, theme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const terms = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.hint} ${c.keywords ?? ''}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      setToast('');
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      results[active]?.run();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onPointerDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="palette__search">
              <Search aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Where would you like to go?"
                aria-label="Search pages and actions"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
              />
              <kbd>Esc</kbd>
            </div>
            <ul className="palette__list" id="palette-list" role="listbox" ref={listRef}>
              {results.length === 0 && <li className="palette__empty">No matches for “{query}”.</li>}
              {results.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <li key={c.id} role="presentation">
                    {header && <div className="palette__group">{header}</div>}
                    <button
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      type="button"
                      className={`palette__item${i === active ? ' is-active' : ''}`}
                      style={accent(c.accentKey)}
                      onPointerMove={() => setActive(i)}
                      onClick={c.run}
                    >
                      <span className="icon-tile">
                        <c.icon aria-hidden />
                      </span>
                      <span className="palette__text">
                        <span>{c.label}</span>
                        <span className="muted">{c.hint}</span>
                      </span>
                      {i === active ? <CornerDownLeft className="palette__enter" aria-hidden /> : <ArrowRight className="palette__enter" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="palette__foot" aria-live="polite">
              {toast || (
                <>
                  <span>
                    <kbd>↑</kbd> <kbd>↓</kbd> to move
                  </span>
                  <span>
                    <kbd>Enter</kbd> to open
                  </span>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
