import { motion } from 'framer-motion';
import demo from '../data';

const J = demo.journey;

export interface JourneyProps {
  done: number[];
  here?: number[];
  future?: number[];
  hereLabel?: string;
  futureLabel?: string;
  pins?: string[];
  /** Delay before the line draws, in seconds. */
  delay?: number;
}

const span = (steps: number[]) => (steps.length ? { gridColumn: `${steps[0]} / ${steps[steps.length - 1] + 1}` } : undefined);

/** The 11-step CAR-T journey in four phases. Used on step 0 (day 12) and step 14 (day 21). */
export function Journey({ done, here = [], future = [], hereLabel, futureLabel, pins = [], delay = 0 }: JourneyProps) {
  const state = (n: number) => (done.includes(n) ? 'done' : here.includes(n) ? 'here' : future.includes(n) ? 'future' : '');
  return (
    <div className="cj-scroll">
      <div className="cj" role="list" aria-label="CAR-T journey">
        {J.phases.map(p => (
          <div key={p.key} className="cj-phase" style={span(p.steps)}><b>{p.key}</b> {p.label}</div>
        ))}
        {here.length > 0 && hereLabel && <div className="cj-band here" style={{ ...span(here), gridRow: 2 }}>{hereLabel}</div>}
        {future.length > 0 && futureLabel && <div className="cj-band future" style={{ ...span(future), gridRow: 2 }}>{futureLabel}</div>}
        {J.steps.map((_, i) => {
          const n = i + 1;
          return (
            <motion.div key={n} role="listitem" className={`cj-node ${state(n)} ${n === 1 ? "first" : ""}`} style={{ gridColumn: n, gridRow: 3 }}
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: delay + i * 0.08 }}>
              <span className="cj-dot">{n}</span>
            </motion.div>
          );
        })}
        {J.steps.map((label, i) => (
          <div key={'l' + i} className={`cj-label ${state(i + 1)}`} style={{ gridColumn: i + 1, gridRow: 4 }}>{label}</div>
        ))}
        {pins.length > 0 && (
          <div className="cj-pins" style={{ ...span(here), gridRow: 5 }}>
            {pins.map((p, i) => (
              <motion.span key={p} className="tag amber" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: delay + 1 + i * 0.3 }}>📍 {p}</motion.span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
