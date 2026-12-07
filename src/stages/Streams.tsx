import { motion } from 'framer-motion';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, useSequence } from '../components/ui';

const S = demo.streams;

/** Step 4: Gold tables arrive as data streams with zero copy; the patient space is separate from the HCP space. */
export function Streams({ local, deep }: StageProps) {
  const { n } = useSequence(S.tables.length, 300);
  return (
    <>
      <Head title={S.title} sub={S.sub} meta={<span className="tag d360">Data 360</span>} />
      <div className="split" style={{ gridTemplateColumns: 'minmax(0, 1fr) 120px minmax(0, 1.2fr)', alignItems: 'stretch' }}>
        <div className="src-box">
          <span className="strip-title">Databricks Gold (Delta Lake)</span>
          {S.tables.map(t => <span key={t} className="table-chip" style={{ justifySelf: 'start' }}>{t}</span>)}
        </div>
        <div className="bridge"><span>{S.bridge}</span><span className="line" /><span aria-hidden>→</span></div>
        <div className={`space`}>
          <span className="strip-title">{S.spaces[0].name}</span>
          <span className="muted" style={{ fontSize: 13.5 }}>Data streams</span>
          {S.tables.map((t, i) => (
            <motion.span key={t} className="table-chip" style={{ justifySelf: 'start', borderColor: 'var(--purple)' }}
              initial={false} animate={{ opacity: n > i ? 1 : 0, x: n > i ? 0 : -30 }} transition={{ duration: 0.35 }}>
              {t.replace('gold.', '')} <span className="tag ok" style={{ fontSize: 10.5, padding: '0 6px' }}>streaming</span>
            </motion.span>
          ))}
        </div>
      </div>
      {local >= 1 && (
        <div className="grid2">
          {S.spaces.map((sp, i) => (
            <motion.div key={sp.name} className={`space ${sp.state === 'locked' ? 'locked' : ''}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.4 }}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="strip-title">{sp.state === 'locked' ? '🔒 ' : ''}{sp.name}</span>
                <span className={`tag ${sp.state === 'locked' ? '' : 'd360'}`}>{sp.state === 'locked' ? S.lockNote : 'Active'}</span>
              </span>
              <span style={{ fontSize: 14 }}>{sp.desc}</span>
              <span className="muted" style={{ fontSize: 13 }}>Users: {sp.who}</span>
            </motion.div>
          ))}
        </div>
      )}
      <DeepDive show={deep} title="zero copy and data spaces">
        <p>{demo.tech.streams}</p>
      </DeepDive>
    </>
  );
}
