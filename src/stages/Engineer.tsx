import { motion } from 'framer-motion';
import { useState } from 'react';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win, useSequence } from '../components/ui';

const E = demo.engineer;

/** Step 2: Glue → Bronze → Silver → Gold; the quality check catches the duplicate; Unity Catalog and time travel. */
export function Engineer({ local, deep }: StageProps) {
  const { n, replay } = useSequence(E.stages.length, 800);
  const [masked, setMasked] = useState(true);
  return (
    <>
      <Head title={E.title} sub={E.sub} meta={<span className="tag">{E.pipelineName}</span>} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: -8 }}>
        <button className="btn small" onClick={replay}>Replay pipeline</button>
      </div>
      <div className="strip">
        {E.stages.map((s, i) => (
          <motion.div key={s.key} className={`strip-box ${n > i ? 'done' : ''} ${n === i + 1 && n < E.stages.length ? 'live' : ''} ${local === 1 && s.key === 'silver' ? 'alert' : ''}`}
            initial={false} animate={{ opacity: n > i ? 1 : 0.3 }} transition={{ duration: 0.3 }}>
            <span className="strip-title">{s.label}</span>
            <span style={{ fontSize: 14 }}>{s.desc}</span>
            <span className="strip-foot">{s.rows}</span>
            {i < E.stages.length - 1 && <span className="strip-arrow" aria-hidden>→</span>}
          </motion.div>
        ))}
      </div>

      {local === 1 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Win name={E.dq.name} right="Bronze → Silver">
            <span className="tag alert" style={{ justifySelf: 'start' }}>{E.dq.found}</span>
            <table className="dt">
              <thead><tr><th>Kite Konnect ID</th><th>Enrollment</th><th>Result</th></tr></thead>
              <tbody>
                {E.dq.rows.map(([id, when, res], i) => (
                  <motion.tr key={id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.4 }}>
                    <td className="v">{id}</td><td>{when}</td>
                    <td><span className={`tag ${res === 'Kept' ? 'ok' : 'alert'}`} style={res !== 'Kept' ? { textDecoration: 'line-through' } : undefined}>{res}</span></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            <span style={{ fontSize: 14 }}>{E.dq.result}</span>
          </Win>
        </motion.div>
      )}

      {local === 2 && (
        <div className="grid2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'grid' }}>
            <Win name={`Unity Catalog: ${E.catalog.table}`} right={E.catalog.maskRule}>
              <div className="seg light" role="group" aria-label="Who is reading" style={{ justifySelf: 'start' }}>
                <button aria-pressed={!masked} onClick={() => setMasked(false)}>{E.catalog.viewAuthorized}</button>
                <button aria-pressed={masked} onClick={() => setMasked(true)}>{E.catalog.viewMasked}</button>
              </div>
              <table className="dt">
                <thead><tr><th>Column</th><th>Tag</th><th>Value</th></tr></thead>
                <tbody>
                  {E.catalog.columns.map(([col, val, phi, tag]) => (
                    <tr key={col as string}>
                      <td className="v">{col as string}</td>
                      <td>{phi ? <span className="tag alert">{tag as string}</span> : null}</td>
                      <td className="v">{phi && masked ? <span className="faint">{E.catalog.maskedAs}</span> : (val as string)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Win>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ display: 'grid' }}>
            <Win name="Delta time travel" right={E.timeTravel.label}>
              <code className="mono" style={{ fontSize: 12.5, color: 'var(--purple)', overflowWrap: 'anywhere' }}>{E.timeTravel.query}</code>
              <dl className="fields" style={{ gridTemplateColumns: '190px 1fr' }}>
                {E.timeTravel.rows.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt className="mono" style={{ fontSize: 13 }}>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <span className="muted" style={{ fontSize: 13.5 }}>{E.timeTravel.caption}</span>
            </Win>
          </motion.div>
        </div>
      )}
      <DeepDive show={deep} title="pipeline and governance">
        <p>{demo.tech.engineer}</p>
      </DeepDive>
    </>
  );
}
