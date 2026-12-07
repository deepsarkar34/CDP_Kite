import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { Counter, DeepDive, Head, Win, useSequence } from '../components/ui';

const S = demo.segments;
const B = S.builder;

/** Step 9 (key screen): the logic tree builds and the count falls; five segments; the overlap of 9 with Maria. */
export function Segments({ local, deep }: StageProps) {
  const { n, done, replay } = useSequence(B.conditions.length, 750);
  const count = done ? B.result : S.base;
  return (
    <>
      <Head title={S.title} sub={S.sub} meta={<span className="tag d360">Data 360 segments</span>} />
      {local === 0 && (
        <div className="split" style={{ gridTemplateColumns: 'minmax(0, 1.6fr) minmax(260px, 1fr)' }}>
          <div style={{ display: 'grid', gap: 10 }}>
            <Win name={`Segment: ${B.name}`} right={`${S.base} ${S.baseLabel}`}>
              <div className="logic">
                <span className="logic-label">INCLUDE all of</span>
                {B.conditions.map(([label, src], i) => (
                  <motion.div key={label} className={`cond ${n > i ? 'on' : ''}`} initial={false} animate={{ opacity: n > i ? 1 : 0.3, x: n > i ? 0 : -6 }} transition={{ duration: 0.3 }}>
                    <span className="check">✓</span><span>{label}</span><span className="tag d360" style={{ fontSize: 11.5 }}>{src}</span>
                  </motion.div>
                ))}
              </div>
            </Win>
            <div className="legend"><button className="btn small" onClick={replay}>Rebuild step by step</button></div>
          </div>
          <Win name="Result" right={done ? 'Ready to activate' : 'Building…'}>
            <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}><Counter value={count} className="big" /><span className="muted">patients</span></span>
            <span className="muted" style={{ fontSize: 14 }}>from {S.base} {S.baseLabel}, consent filter applied</span>
            {done && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tag blue" style={{ justifySelf: 'start' }}>Includes {P.maria.name}</motion.span>}
          </Win>
        </div>
      )}
      {local >= 1 && (
        <div className="grid5">
          {S.list.map((s, i) => (
            <motion.div key={s.name} className={`seg-card ${s.maria && local >= 2 ? 'maria' : ''}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: local >= 2 && !s.maria ? 0.5 : 1, y: 0 }} transition={{ delay: local === 1 ? i * 0.25 : 0 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>
              <Counter value={s.n} className="n" />
              <span className="muted" style={{ fontSize: 13 }}>patients</span>
              {s.maria && <span className="tag blue" style={{ justifySelf: 'start' }}>{P.maria.short} is in</span>}
            </motion.div>
          ))}
        </div>
      )}
      {local === 2 && <Overlap />}
      {local === 3 && (
        <Win name="Publish schedule" right={S.consentNote} flush>
          <table className="dt">
            <thead><tr><th>Segment</th><th>Refresh</th></tr></thead>
            <tbody>{S.publish.map(([s, r]) => <tr key={s} className={r.startsWith('Real') ? 'hl' : ''}><td>{s}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </Win>
      )}
      <DeepDive show={deep} title="segment definition"><p>{demo.tech.segments}</p></DeepDive>
    </>
  );
}

function Overlap() {
  const a = S.list[0], b = S.list[1], o = S.overlap;
  return (
    <Win name="Overlap" right={o.label}>
      <div style={{ display: 'grid', justifyItems: 'center' }}>
        <svg viewBox="0 0 520 250" style={{ width: '100%', maxWidth: 560 }} role="img" aria-label={o.label}>
          <motion.circle cx="200" cy="110" r="96" fill="var(--blue-bright)" fillOpacity="0.14" stroke="var(--blue-bright)" strokeWidth="2" initial={{ cx: 150 }} animate={{ cx: 200 }} transition={{ duration: 0.8 }} />
          <motion.circle cx="320" cy="110" r="80" fill="var(--purple)" fillOpacity="0.14" stroke="var(--purple)" strokeWidth="2" initial={{ cx: 370 }} animate={{ cx: 320 }} transition={{ duration: 0.8 }} />
          <text x="150" y="118" textAnchor="middle" fontSize="30" fontWeight="700" fill="var(--ink)">{a.n}</text>
          <text x="170" y="240" textAnchor="middle" fontSize="13" fill="var(--blue)">{a.name}</text>
          <text x="370" y="118" textAnchor="middle" fontSize="30" fontWeight="700" fill="var(--ink)">{b.n}</text>
          <text x="360" y="240" textAnchor="middle" fontSize="13" fill="var(--purple)">{b.name}</text>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <text x="260" y="102" textAnchor="middle" fontSize="38" fontWeight="700" fill="var(--magenta)">{o.n}</text>
            <rect x="228" y="118" width="64" height="22" rx="11" fill="var(--magenta)" />
            <text x="260" y="133" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">{P.maria.short}</text>
          </motion.g>
        </svg>
      </div>
    </Win>
  );
}
