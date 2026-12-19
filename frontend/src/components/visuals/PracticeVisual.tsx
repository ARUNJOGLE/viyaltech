import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { CircleCheck, Lock } from 'lucide-react';
import type { PracticeKey } from '../../data/services';
import { accent } from '../../lib/style';

/**
 * Small illustrative scenes, one per practice. Purely decorative (aria-hidden):
 * numbers inside are illustrative, not client data.
 */
export function PracticeVisual({ practice, compact = false }: { practice: PracticeKey; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  return (
    <div
      ref={ref}
      className={`pv pv--${practice}${compact ? ' pv--compact' : ''}${inView ? ' is-live' : ''}`}
      style={accent(practice)}
      aria-hidden
    >
      {practice === 'spm' && <SpmScene live={inView} />}
      {practice === 'aws' && <CloudScene />}
      {practice === 'cyber' && <CyberScene />}
      {practice === 'app' && <AppScene />}
    </div>
  );
}

/* ------------------------------------------------------------------ SPM */

const reps = [
  { n: 'NA-East', a: 72 },
  { n: 'NA-West', a: 118 },
  { n: 'APAC', a: 94 },
  { n: 'EMEA', a: 136 },
  { n: 'LATAM', a: 88 },
  { n: 'Channel', a: 107 },
];

function SpmScene({ live }: { live: boolean }) {
  const [payout, setPayout] = useState(0);
  useEffect(() => {
    if (!live) return;
    const target = 482_640;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1800);
      setPayout(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [live]);

  return (
    <div className="pv-window">
      <div className="pv-window__bar">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pv-mono">payout-run · FY plan</span>
        <span className="pv-badge">
          <CircleCheck /> validated
        </span>
      </div>
      <div className="spm">
        <div className="spm__head">
          <div>
            <div className="pv-mono pv-faint">Commission payout</div>
            <div className="spm__total">${payout.toLocaleString('en-US')}</div>
          </div>
          <div className="spm__kpis">
            <span>
              <b>0</b> disputes
            </span>
            <span>
              <b>100%</b> audited
            </span>
          </div>
        </div>
        <div className="spm__chart">
          <div className="spm__quota">
            <span className="pv-mono">quota 100%</span>
          </div>
          {reps.map((r, i) => (
            <div key={r.n} className="spm__col">
              <div
                className={`spm__bar${r.a >= 100 ? ' is-over' : ''}`}
                style={{ height: `${(r.a / 140) * 100}%`, animationDelay: `${0.08 * i}s` }}
              >
                <span className="pv-mono">{r.a}%</span>
              </div>
              <span className="pv-mono pv-faint spm__label">{r.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ AWS */

function CloudScene() {
  const paths = ['M200 52 C200 90 90 90 90 128', 'M200 52 L200 128', 'M200 52 C200 90 310 90 310 128', 'M90 168 C90 214 200 206 200 238', 'M200 168 L200 238', 'M310 168 C310 214 200 206 200 238'];
  return (
    <div className="pv-window">
      <div className="pv-window__bar">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pv-mono">region · multi-AZ</span>
        <span className="pv-badge">
          <span className="pv-pulse" /> healthy
        </span>
      </div>
      <svg className="cloud" viewBox="0 0 400 290">
        <defs>
          <linearGradient id="cloud-line" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="40" y2="250">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--brand)" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {[40, 150, 260].map((x, i) => (
          <g key={x}>
            <rect x={x} y="104" width="100" height="88" rx="12" className="cloud__az" />
            <text x={x + 50} y="206" className="cloud__label" textAnchor="middle">
              AZ-{String.fromCharCode(97 + i)}
            </text>
          </g>
        ))}
        {paths.map((d, i) => (
          <path key={i} id={`cp-${i}`} d={d} className="cloud__path" stroke="url(#cloud-line)" />
        ))}
        {paths.map((d, i) => (
          <circle key={`p${i}`} r="3.2" className="cloud__packet">
            <animateMotion dur={`${2.2 + (i % 3) * 0.4}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
        <g className="cloud__node cloud__node--edge">
          <rect x="150" y="22" width="100" height="32" rx="16" />
          <text x="200" y="43" textAnchor="middle">
            Load balancer
          </text>
        </g>
        {[90, 200, 310].map((x, i) => (
          <g key={x} className="cloud__node">
            <rect x={x - 34} y="128" width="68" height="40" rx="10" />
            <text x={x} y="152" textAnchor="middle">
              {['ECS', 'Lambda', 'EKS'][i]}
            </text>
          </g>
        ))}
        <g className="cloud__node cloud__node--data">
          <rect x="150" y="238" width="100" height="34" rx="10" />
          <text x="200" y="260" textAnchor="middle">
            Aurora · S3
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- CYBER */

const events = [
  ['BLOCKED', 'brute-force login · 203.0.113.24'],
  ['PATCHED', 'critical CVE · 12 hosts'],
  ['ALERT', 'impossible travel · IAM user'],
  ['OK', 'MFA enforced · 100% of admins'],
  ['BLOCKED', 'SQL injection attempt · /api/pay'],
  ['OK', 'S3 buckets private · 48/48'],
  ['ISOLATED', 'endpoint · finance-laptop-07'],
  ['OK', 'backups verified · nightly'],
];

function CyberScene() {
  return (
    <div className="pv-window">
      <div className="pv-window__bar">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pv-mono">soc · live posture</span>
        <span className="pv-badge">
          <Lock /> protected
        </span>
      </div>
      <div className="cyber">
        <div className="radar">
          <div className="radar__rings" />
          <div className="radar__sweep" />
          {[
            [28, 34],
            [66, 26],
            [72, 70],
            [36, 74],
            [54, 48],
          ].map(([x, y], i) => (
            <span key={i} className="radar__blip" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.7}s` }} />
          ))}
          <div className="radar__core">
            <Lock />
          </div>
        </div>
        <div className="cyber__log">
          <div className="cyber__track">
            {[...events, ...events].map(([tag, msg], i) => (
              <div key={i} className="cyber__row">
                <span className={`cyber__tag cyber__tag--${tag.toLowerCase()}`}>{tag}</span>
                <span className="pv-mono">{msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ APP */

const code = [
  ['k', 'export function', 'f', ' ApprovalApp', 'p', '() {'],
  ['p', '  const ', 'v', 'requests', 'p', ' = useTrips();'],
  ['p', '  return ', 't', '<Flow', 'p', ' steps={3}>'],
  ['t', '    <Approve', 'p', ' level=', 's', '"manager"', 't', ' />'],
  ['t', '    <Approve', 'p', ' level=', 's', '"finance"', 't', ' />'],
  ['t', '  </Flow>', 'p', ';'],
  ['p', '}'],
];

function AppScene() {
  return (
    <div className="app-scene">
      <div className="pv-window app-scene__code">
        <div className="pv-window__bar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-mono">ApprovalApp.tsx</span>
        </div>
        <pre className="code">
          {code.map((line, i) => (
            <span key={i} className="code__line" style={{ animationDelay: `${0.25 * i}s` }}>
              <span className="code__no">{i + 1}</span>
              {chunk(line).map(([cls, txt], j) => (
                <span key={j} className={`code__${cls}`}>
                  {txt}
                </span>
              ))}
            </span>
          ))}
          <span className="code__caret" />
        </pre>
      </div>
      <div className="phone">
        <div className="phone__notch" />
        <div className="phone__screen">
          <div className="phone__title">Trip request</div>
          {['Manager', 'Finance', 'Travel desk'].map((s, i) => (
            <div key={s} className="phone__step" style={{ animationDelay: `${1.6 + i * 0.45}s` }}>
              <span className="phone__check">
                <CircleCheck />
              </span>
              <span>{s}</span>
              <span className="phone__pill">approved</span>
            </div>
          ))}
          <div className="phone__cta">Submit</div>
        </div>
      </div>
    </div>
  );
}

function chunk(line: string[]) {
  const out: [string, string][] = [];
  for (let i = 0; i < line.length; i += 2) out.push([line[i], line[i + 1]]);
  return out;
}
