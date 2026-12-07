import { motion } from 'framer-motion';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win } from '../components/ui';

const C = demo.capture;

/** Step 1: four sources arrive; health data fields are flagged on beat 2. */
export function Capture({ local, deep }: StageProps) {
  const flag = local >= 1;
  return (
    <>
      <Head title={C.title} sub={C.sub} meta={flag ? <span className="tag alert">{C.phiLabel} flagged</span> : undefined} />
      <div className="grid4">
        {C.sources.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.35, duration: 0.4 }} style={{ display: 'grid' }}>
            <Win name={s.system} right={s.cadence}>
              <span className="muted" style={{ fontSize: 13 }}>{s.kind}</span>
              <dl className="fields" style={{ gridTemplateColumns: '1fr', gap: 2 }}>
                {s.fields.map(([k, v, phi], j) => (
                  <div key={j} style={{ display: 'grid', paddingBottom: 4 }}>
                    <dt style={{ fontSize: 12.5 }}>{k as string}{flag && phi ? <span className="phi-tag">{C.phiLabel}</span> : null}</dt>
                    <dd><span className={flag && phi ? 'phi' : ''}>{v as string}</span></dd>
                  </div>
                ))}
              </dl>
            </Win>
          </motion.div>
        ))}
      </div>
      <DeepDive show={deep} title="how the sources arrive">
        <p>{demo.tech.capture}</p>
      </DeepDive>
    </>
  );
}
