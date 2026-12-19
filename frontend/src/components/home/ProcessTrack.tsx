import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Compass, Hammer, LifeBuoy, PenTool, Rocket, TestTubeDiagonal } from 'lucide-react';

import { SectionHead } from '../ui/SectionHead';
import { Reveal } from '../ui/Reveal';

const icons = [Compass, PenTool, Hammer, TestTubeDiagonal, Rocket, LifeBuoy];

export function ProcessTrack({
  steps,
  eyebrow = 'How we deliver',
  title = 'Development process',
  intro,
}: {
  steps: { title: string; text: string }[];
  eyebrow?: string;
  title?: string;
  intro?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="section process" aria-label={title}>
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} split>
          {intro}
        </SectionHead>

        <div className="process__track" ref={ref} style={{ '--steps': steps.length } as CSSProperties}>
          <div className="process__rail" aria-hidden>
            <motion.div className="process__fill" style={{ scaleY: progress }} />
          </div>
          <ol className="process__list">
            {steps.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal as="li" key={s.title} className="process__step" delay={0.04 * i}>
                  <span className="process__marker">
                    <Icon aria-hidden />
                  </span>
                  <div className="process__content">
                    <span className="pv-mono process__idx">step 0{i + 1}</span>
                    <h3 className="h3">{s.title}</h3>
                    <p className="muted">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
