import { motion } from 'framer-motion';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win, useSequence } from '../components/ui';

const M = demo.models;

/** Step 3: AI Functions read the case note; the MLflow model scores drop-off risk. */
export function Models({ local, deep }: StageProps) {
  const { n } = useSequence(M.functions.length, 1100, local);
  const m = M.model;
  return (
    <>
      <Head title={M.title} sub={M.sub} meta={<span className="tag alert">Databricks</span>} />
      {local === 0 ? (
        <div className="split" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.3fr)' }}>
          <Win name={M.noteLabel} right="Health data">
            <p style={{ fontSize: 22, lineHeight: 1.4, fontStyle: 'italic' }}>"{M.note}"</p>
          </Win>
          <div style={{ display: 'grid', gap: 12 }}>
            {M.functions.map((f, i) => (
              <motion.div key={f.fn} initial={false} animate={{ opacity: n > i ? 1 : 0.25, x: n > i ? 0 : -8 }} transition={{ duration: 0.35 }}>
                <Win name={f.fn} right="Databricks AI Functions">
                  <code className="mono" style={{ fontSize: 12.5, color: 'var(--purple)', overflowWrap: 'anywhere' }}>{f.call}</code>
                  {f.out.map(([k, v]) => (
                    <span key={k} style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
                      <span className="muted">{k}</span><b style={{ fontSize: 20 }}>{n > i ? v : '…'}</b>
                    </span>
                  ))}
                </Win>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="split" style={{ gridTemplateColumns: 'minmax(260px, 0.8fr) minmax(0, 1.4fr)' }}>
          <Win name={m.name} right={m.registry}>
            <span className="muted">Drop-off risk</span>
            <motion.span className="gauge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>{m.score.toFixed(2)}</motion.span>
            <span className="tag alert" style={{ justifySelf: 'start' }}>{m.band}</span>
          </Win>
          <Win name="Top drivers" right={m.note}>
            {m.drivers.map(([label, w], i) => (
              <div key={label as string} className="bar-row">
                <span>{label as string}</span>
                <div className="bar-track"><motion.div className="bar-fill mag" initial={{ width: 0 }} animate={{ width: `${(w as number) * 100}%` }} transition={{ delay: 0.3 + i * 0.3, duration: 0.6 }} /></div>
                <span />
              </div>
            ))}
          </Win>
        </div>
      )}
      <DeepDive show={deep} title="where the AI and the model run">
        <p>{demo.tech.models}</p>
      </DeepDive>
    </>
  );
}
