import { motion } from 'framer-motion';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win, useSequence } from '../components/ui';

const M = demo.model;

/** Step 5: standard mapping, three custom objects, and how they connect Maria, her journey and David. */
export function DataModel({ local, deep }: StageProps) {
  const { n } = useSequence(M.mappings.length, 450);
  return (
    <>
      <Head title={M.title} sub={M.sub} meta={<span className="tag d360">Data 360</span>} />
      <div className="split" style={{ gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)' }}>
        <Win name="Field mapping" right="Gold tables → Data 360 data model" flush>
          <table className="dt">
            <thead><tr><th>Source field</th><th style={{ width: 30 }}></th><th>Data 360 object</th></tr></thead>
            <tbody>
              {M.mappings.map(([from, to], i) => (
                <motion.tr key={from} initial={false} animate={{ opacity: n > i ? 1 : 0.2 }} transition={{ duration: 0.3 }}>
                  <td className="v">{from}</td><td className="muted">→</td>
                  <td><span className="tag d360 wrap">{to}</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Win>
        <div style={{ display: 'grid', gap: 10 }}>
          {M.custom.map((c, i) => (
            <motion.div key={c.name} initial={false} animate={{ opacity: local >= 1 ? 1 : 0.15, x: local >= 1 ? 0 : 16 }} transition={{ delay: local >= 1 ? i * 0.3 : 0, duration: 0.35 }}>
              <Win name={c.name} right="Custom object">
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{c.fields.map(f => <span key={f} className="tag">{f}</span>)}</div>
              </Win>
            </motion.div>
          ))}
        </div>
      </div>
      {local >= 2 && (
        <Win name="How it connects" right="Relationships">
          <div className="mini-timeline" style={{ gap: 10 }}>
            {M.relations.map(([a, b, rel], i) => (
              <motion.span key={a + b} className="mt-step" style={{ padding: '8px 12px', fontSize: 14 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.35 }}>
                <span><b>{a}</b> <span className="muted">{rel} →</span> <b style={{ color: 'var(--purple)' }}>{b}</b></span>
              </motion.span>
            ))}
          </div>
        </Win>
      )}
      <DeepDive show={deep} title="data model"><p>{demo.tech.model}</p></DeepDive>
    </>
  );
}
