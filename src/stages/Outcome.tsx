import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { Head, Win } from '../components/ui';

const O = demo.outcome;

/** Step 14: Maria's next days, the illustrative pilot dashboard, and the loop back to Databricks. */
export function Outcome({ local }: StageProps) {
  return (
    <>
      <Head title={O.title} sub={O.sub} />
      <Win name={P.maria.name} right={O.timelineLabel}>
        <div className="journey">
          {O.timeline.map(([day, what], i) => (
            <motion.div key={day} className="jm done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.45 }}>
              <span className="pin" /><b className="lbl" style={{ fontSize: 14 }}>{day}</b><span className="when" style={{ fontSize: 13 }}>{what}</span>
            </motion.div>
          ))}
        </div>
      </Win>
      {local >= 1 && (
        <>
          <Win name={O.dashboardTitle} right={<><span className="tag amber">{O.illustrative}</span>&nbsp;<span className="tag">{O.method}</span></>}>
            <div className="grid3">
              {O.kpis.map((k, i) => (
                <motion.div key={k.name} className="seg-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.3 }}>
                  <span style={{ fontWeight: 600 }}>{k.name}</span>
                  {'before' in k ? (
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                      <span className="num" style={{ textDecoration: 'line-through' }}>{k.before}{k.unit === '%' ? '%' : ''}</span>
                      <span className="flow-arrow">→</span>
                      <span className="big" style={{ fontSize: 48, color: 'var(--ok)' }}>{k.after}{k.unit === '%' ? '%' : ''}</span>
                      {k.unit !== '%' && <span className="muted">{k.unit}</span>}
                    </span>
                  ) : <span className="big" style={{ fontSize: 40, color: 'var(--ok)' }}>{k.change}</span>}
                </motion.div>
              ))}
            </div>
          </Win>
          <motion.div className="legend" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            {O.loop.map((x, i) => (
              <span key={x} style={{ display: 'contents' }}>
                <span className={`tag ${x === 'Databricks' || x.startsWith('Retrain') ? 'alert' : x === 'Data 360' ? 'd360' : 'ok'}`} style={{ fontSize: 14 }}>{x}</span>
                {i < O.loop.length - 1 && <span className="flow-arrow">→</span>}
              </span>
            ))}
            <span style={{ color: 'var(--ink)' }}>{O.loopNote}</span>
          </motion.div>
        </>
      )}
    </>
  );
}
