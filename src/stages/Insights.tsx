import { motion } from 'framer-motion';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win, useSequence } from '../components/ui';

const I = demo.insights;
const RT = I.realtime;

/** Step 8: calculated insights, how they are computed, and one real-time insight. */
export function Insights({ local, deep }: StageProps) {
  const sim = useSequence(RT.steps.length, 700, local === 2 ? 'rt' : 'off');
  return (
    <>
      <Head title={I.title} sub={I.sub} meta={<span className="tag d360">{I.refresh}</span>} />
      <div className="grid4">
        {I.tiles.map((t, i) => (
          <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.25 }} style={{ display: 'grid' }}>
            <Win name={t.name} right={t.alert ? <span className="tag alert" style={{ fontSize: 11 }}>Watch</span> : undefined}>
              <span className="big" style={{ fontSize: 52, color: t.alert ? 'var(--magenta)' : 'var(--ink)' }}>{t.value}</span>
              <span className="muted">{t.compare}</span>
              {local >= 1 && <motion.code className="mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: 12, color: 'var(--purple)', borderTop: '1px solid var(--line)', paddingTop: 6 }}>{t.formula}</motion.code>}
            </Win>
          </motion.div>
        ))}
      </div>
      {local >= 2 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Win name={`${RT.kind}: ${RT.name}`} right={RT.example}>
            <span style={{ fontSize: 14 }}><span className="muted">Fires when</span> {RT.trigger}</span>
            <div className="mini-timeline">
              {RT.steps.map(([what, t], i) => (
                <span key={what} style={{ display: 'contents' }}>
                  <motion.span className="mt-step" initial={false} animate={{ opacity: sim.n > i ? 1 : 0.25, borderColor: sim.n > i ? 'var(--blue-bright)' : 'var(--line)' }} style={{ padding: '8px 12px' }}>
                    <b className="mono">{t}</b><span style={{ fontSize: 13.5 }}>{what}</span>
                  </motion.span>
                  {i < RT.steps.length - 1 && <span className="flow-arrow" aria-hidden>→</span>}
                </span>
              ))}
            </div>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn small" onClick={sim.replay}>{RT.button}</button>
              <span className="muted" style={{ fontSize: 13.5 }}>{RT.forMaria}</span>
            </span>
          </Win>
        </motion.div>
      )}
      <DeepDive show={deep} title="insights"><p>{demo.tech.insights}</p></DeepDive>
    </>
  );
}
