import { useEffect, useState } from 'react';
import { useDemo } from '../store';
import { BEATS, STEPS, TARGET_SECONDS } from '../beats';
import { useKeyboard } from '../keyboard';
import demo from '../data';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Laptop-only view: the step's Say line, the beat's notes, what comes next, and a timer. */
export default function Presenter() {
  useKeyboard({ presenterWindow: true });
  const { beat, deepDive, consent, startedAt, next, prev } = useDemo();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { document.title = 'Presenter notes'; }, []);

  const b = BEATS[beat];
  const nb = BEATS[beat + 1];
  const elapsed = startedAt ? (now - startedAt) / 1000 : 0;
  const expected = (beat / (BEATS.length - 1)) * TARGET_SECONDS;
  const pace = startedAt ? elapsed - expected : 0;

  return (
    <div className="presenter">
      <header style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div className={`timer ${elapsed > TARGET_SECONDS ? 'over' : ''}`}>{fmt(elapsed)}</div>
        <div style={{ display: 'grid', gap: 4, flex: 1, minWidth: 220 }}>
          <span className="muted" style={{ fontSize: 14 }}>
            Target {fmt(TARGET_SECONDS)}, {startedAt ? (Math.abs(pace) < 20 ? 'on pace' : pace > 0 ? `${fmt(pace)} behind` : `${fmt(-pace)} ahead`) : 'starts on first →'}
          </span>
          <div className="bar"><div style={{ width: `${((beat + 1) / BEATS.length) * 100}%` }} /></div>
        </div>
        <span className="tag">{demo.meta.banner}</span>
        {deepDive && <span className="tag blue">Technical on</span>}
        {!consent && <span className="tag alert">David consent off</span>}
      </header>

      <main style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
        <span className="muted">{String(b.step).padStart(2, '0')} {STEPS[b.step].title}, beat {b.local + 1} of {STEPS[b.step].notes.length}</span>
        <p className="say"><span className="say-label">Say</span>{STEPS[b.step].say}</p>
        <p className="now">{b.note}</p>
        <div className="win" style={{ padding: '12px 16px', gap: 4 }}>
          <span className="muted" style={{ fontSize: 13 }}>Next</span>
          <p className="next">{nb ? `${STEPS[nb.step].title}: ${nb.note}` : 'End of demo. Open for questions.'}</p>
        </div>
      </main>

      <footer style={{ display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <span className="muted" style={{ fontSize: 13 }}>Arrows move, 0 to 9 jump, D technical, C David's consent, N notes, R reset</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={prev}>← Back</button>
          <button className="btn primary" onClick={next}>Next →</button>
        </div>
      </footer>
    </div>
  );
}
