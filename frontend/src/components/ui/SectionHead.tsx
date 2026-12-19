import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

export function SectionHead({
  eyebrow,
  title,
  children,
  split = false,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  split?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-head${split ? ' section-head--split' : ''}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2" id={id} style={{ marginTop: 16 }}>
          {title}
        </h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <div className="lede">{children}</div>
        </Reveal>
      )}
    </div>
  );
}
