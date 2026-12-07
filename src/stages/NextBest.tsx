import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win } from '../components/ui';
import { decide } from '../nbe';

const N = demo.nbe;
// Boxes revealed by the end of each beat: inputs; rules and rank; decide and write back.
const TARGET = [1, 3, 5];

/** Step 10 (key screen): rules first, then rank, then a decision with reasons, written back to Data 360. */
export function NextBest({ local, deep, consent }: StageProps) {
  const reduced = useReducedMotion();
  const target = TARGET[local] ?? 5;
  const [n, setN] = useState(reduced ? target : 0);
  const [run, setRun] = useState(0);
  useEffect(() => { if (reduced) setN(target); }, [reduced, target]);
  useEffect(() => {
    if (n >= target) { if (n > target) setN(target); return; }
    const t = setTimeout(() => setN(x => x + 1), n === 0 ? 300 : 1000);
    return () => clearTimeout(t);
  }, [n, target, run]);
  const outRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (local >= 2) setTimeout(() => outRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' }), 400); }, [local, reduced]);

  const d = decide(consent);
  const today = d.find(x => x.when === 'Today')?.short ?? '';
  const summaries = N.boxSummaries.map(t => t.replace('{inputs}', String(N.inputs.length)).replace('{candidates}', String(N.candidates.length)).replace('{rules}', String(N.rules.length)).replace('{today}', today));

  return (
    <>
      <Head title={N.title} sub={N.sub} meta={<><span className="tag amber">{N.layer}</span><span className="tag">{N.illustrative}</span></>} />
      <div className="space" style={{ borderColor: 'var(--amber)', background: 'color-mix(in srgb, var(--amber-soft) 45%, var(--surface))' }}>
        <span style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="strip-title">{N.layer}</span><span className="muted" style={{ fontSize: 13.5 }}>{N.layerNote}</span>
          <button className="btn small" style={{ marginLeft: 'auto' }} onClick={() => { setN(reduced ? target : 0); setRun(r => r + 1); }}>Replay</button>
        </span>
        <div className="strip" role="list" aria-label="Inside the next best experience layer">
          {N.boxes.map((title, i) => {
            const shown = n > i;
            const live = n === i + 1 && n < target;
            return (
              <motion.div key={title} role="listitem" className={`strip-box amber ${shown ? 'done' : ''} ${live ? 'live' : ''}`} initial={false} animate={{ opacity: shown ? 1 : 0.3 }} transition={{ duration: 0.3 }}>
                <span className="strip-title">{i + 1}. {title}</span>
                <span style={{ fontSize: 13.5, minHeight: 38 }}>{shown ? summaries[i] : '…'}</span>
                {i < N.boxes.length - 1 && <span className="strip-arrow" aria-hidden>→</span>}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {N.inputs.map(([from, what]) => <span key={what} className={`tag ${from.includes('Databricks') ? 'alert' : 'd360'} wrap`}>{from}: {what}</span>)}
      </div>

      <div className="split" style={{ gridTemplateColumns: 'minmax(0, 1.7fr) minmax(260px, 1fr)' }}>
        <Win name={`Candidate actions for ${P.maria.short}`} flush>
          <table className="dt">
            <thead><tr><th>Candidate</th><th>Rules</th><th>Rank</th><th>Decision</th></tr></thead>
            <tbody>
              {d.map(row => (
                <tr key={row.id} className={n >= 4 && row.when === 'Today' ? 'hl' : ''}>
                  <td><b style={{ fontWeight: 500 }}>{row.name}</b><br /><span className="muted" style={{ fontSize: 12.5 }}>{row.who}</span></td>
                  <td>{n >= 2 ? <span className={`tag ${row.ruleOk ? 'ok' : 'amber'} wrap`}>{row.ruleText}</span> : <span className="faint">…</span>}</td>
                  <td>{n >= 3 ? (row.rank ? <span className="tag blue">#{row.rank} {row.chance}</span> : <span className="faint">–</span>) : <span className="faint">…</span>}</td>
                  <td>{n >= 4 ? <span style={{ display: 'grid' }}><b>{row.when}</b><span className="muted" style={{ fontSize: 12.5 }}>{row.reason}</span></span> : <span className="faint">…</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Win>
        <Win name="Rules, in order" right="Applied before ranking">
          {N.rules.map((r, i) => (
            <motion.div key={r.id} className={`cond ${n >= 2 ? 'on' : ''}`} initial={false} animate={{ opacity: n >= 2 ? 1 : 0.3 }} transition={{ delay: n >= 2 ? i * 0.12 : 0 }} style={{ alignItems: 'start' }}>
              <span className="check">✓</span>
              <span style={{ display: 'grid' }}><b style={{ fontWeight: 500 }}>{r.text}</b><span className="muted" style={{ fontSize: 12.5 }}>{r.id === 'consent' && !consent ? demo.nbe.kitNoConsent.reason : r.effect}</span></span>
              <span />
            </motion.div>
          ))}
        </Win>
      </div>

      <div ref={outRef}>
        {n >= 5 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Win name="Written back" right="Data 360 profile">
              <span className="mono" style={{ fontSize: 13.5, color: 'var(--purple)' }}>{consent ? N.writeBack : N.writeBackNoConsent}</span>
            </Win>
          </motion.div>
        )}
      </div>
      <DeepDive show={deep} title="next best experience"><p>{demo.tech.nbe}</p></DeepDive>
    </>
  );
}
