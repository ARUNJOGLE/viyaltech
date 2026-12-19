import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import type { TeamMember } from '../../data/company';
import { accent, initials } from '../../lib/style';
import { Reveal } from './Reveal';

export function TeamGrid({ members }: { members: TeamMember[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="team">
      {members.map((m, i) => {
        const isOpen = open === m.name;
        const bioId = `bio-${m.name.replace(/\W+/g, '-').toLowerCase()}`;
        return (
          <Reveal as="li" key={m.name} delay={(i % 4) * 0.06} className={`card team__card${isOpen ? ' is-open' : ''}`} style={accent(m.practice)}>
            <div className="team__top">
              <span className="avatar avatar--lg" aria-hidden>
                {initials(m.name)}
              </span>
              <div>
                <h3 className="team__name">{m.name}</h3>
                <p className="team__role">{m.role}</p>
              </div>
            </div>
            <button type="button" className="team__toggle" aria-expanded={isOpen} aria-controls={bioId} onClick={() => setOpen(isOpen ? null : m.name)}>
              {isOpen ? <Minus aria-hidden /> : <Plus aria-hidden />}
              {isOpen ? 'Hide bio' : 'Read bio'}
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={bioId}
                  className="team__bio"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="muted">{m.bio}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        );
      })}
    </ul>
  );
}
