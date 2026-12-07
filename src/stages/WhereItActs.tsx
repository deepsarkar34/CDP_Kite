import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { Head, Win } from '../components/ui';

const W = demo.acts;
const T = W.tableau;

/** Step 12: Kite Konnect task, David's journey, Tableau view, side by side. */
export function WhereItActs({ consent }: StageProps) {
  const maxF = T.funnel[0][1] as number;
  const maxS = Math.max(...T.stalled.map(s => s[1] as number));
  const maxD = Math.max(...T.daysPerStage.map(s => s[1] as number));
  return (
    <>
      <Head title={W.title} sub={W.sub} />
      <div className="grid3">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ display: 'grid' }}>
          <Win name={W.konnect.app} right={`Task for ${P.maria.caseManager}`}>
            <span className="tag alert" style={{ justifySelf: 'start' }}>{W.konnect.badge}</span>
            <b style={{ fontSize: 18, lineHeight: 1.3 }}>{W.konnect.taskTitle}</b>
            <dl className="fields plain" style={{ gridTemplateColumns: '80px 1fr' }}>
              {W.konnect.fields.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <button className="btn primary small" style={{ justifySelf: 'start' }}>{W.konnect.button}</button>
          </Win>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ display: 'grid' }}>
          <Win name={W.journey.app} right={W.journey.name}>
            {consent ? W.journey.steps.map(([day, what], i) => (
              <motion.div key={day} className="notif" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.3 }}>
                <span className="app-name"><span>{day}</span><span>to {P.david.name}</span></span><span>{what}</span>
              </motion.div>
            )) : <span className="tag alert wrap">{W.journey.consentOff}</span>}
          </Win>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} style={{ display: 'grid' }}>
          <Win name={T.app} right={<span className="tag amber">{T.illustrative}</span>}>
            <span className="muted" style={{ fontSize: 13 }}>{T.name}</span>
            <b style={{ fontSize: 13.5 }}>{T.charts[0]}</b>
            {T.funnel.map(([k, v], i) => <Bar key={k as string} label={k as string} v={v as number} max={maxF} i={i} />)}
            <b style={{ fontSize: 13.5, marginTop: 4 }}>{T.charts[1]}</b>
            {T.stalled.map(([k, v], i) => <Bar key={k as string} label={k as string} v={v as number} max={maxS} i={i} cls="mag" />)}
            <b style={{ fontSize: 13.5, marginTop: 4 }}>{T.charts[2]}</b>
            {T.daysPerStage.map(([k, v], i) => <Bar key={k as string} label={k as string} v={v as number} max={maxD} i={i} cls="purple" />)}
          </Win>
        </motion.div>
      </div>
    </>
  );
}

function Bar({ label, v, max, i, cls = '' }: { label: string; v: number; max: number; i: number; cls?: string }) {
  return (
    <div className="bar-row" style={{ gridTemplateColumns: 'minmax(110px, 1fr) 1.4fr 30px' }}>
      <span style={{ fontSize: 12.5 }}>{label}</span>
      <div className="bar-track"><motion.div className={`bar-fill ${cls}`} initial={{ width: 0 }} animate={{ width: `${(v / max) * 100}%` }} transition={{ delay: 1.1 + i * 0.12, duration: 0.5 }} /></div>
      <span className="mono" style={{ fontSize: 12.5, textAlign: 'right' }}>{v}</span>
    </div>
  );
}
