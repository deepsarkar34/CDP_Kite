import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win } from '../components/ui';

const A = demo.activation;
const FOCUS = ['kk', 'mc', 'tab'];

/** Step 11: data action into Kite Konnect, Marketing Cloud journey with consent check, Tableau; Veeva greyed out. */
export function Activation({ local, deep, consent }: StageProps) {
  const focus = FOCUS[local];
  return (
    <>
      <Head title={A.title} sub={A.sub} meta={<span className="tag d360">Data 360</span>} />
      <div className="grid4">
        {A.targets.map((t, i) => {
          const off = t.state === 'off';
          const hl = t.id === focus || (local === 2 && off);
          return (
            <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: off ? 0.5 : hl ? 1 : 0.6, y: 0 }} transition={{ delay: i * 0.15 }}
              className="seg-card" style={{ borderColor: hl && !off ? 'var(--purple)' : undefined, borderStyle: off ? 'dashed' : undefined, filter: off ? 'grayscale(1)' : undefined }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}><b>{t.name}</b><span className={`tag ${off ? '' : 'd360'}`}>{t.how}</span></span>
              <span style={{ fontSize: 13.5 }}>{t.what}</span>
              {t.id === 'mc' && !consent && <span className="tag alert wrap">{demo.acts.journey.consentOff}</span>}
            </motion.div>
          );
        })}
      </div>
      {local === 0 && (
        <motion.div className="split" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <Win name="Data action" right="Fires on a profile change">
            <span className="tag d360 wrap" style={{ justifySelf: 'start' }}>{A.dataAction.event}</span>
            <span className="muted" style={{ fontSize: 13.5 }}>{A.dataAction.target}</span>
          </Win>
          <Win name="Kite Konnect task created" right={P.maria.caseManager}>
            <dl className="fields plain" style={{ gridTemplateColumns: '90px 1fr' }}>
              {A.dataAction.payload.map(([k, v], i) => (
                <motion.div key={k} style={{ display: 'contents' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.15 }}><dt>{k}</dt><dd>{v}</dd></motion.div>
              ))}
            </dl>
          </Win>
        </motion.div>
      )}
      {local === 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Win name={`Marketing Cloud journey: ${A.journey.name}`} right="Activation target">
            <div className="mini-timeline">
              <span className="mt-step" style={{ padding: '8px 12px' }}><b>Entry</b><span>{A.journey.entry}</span></span>
              <span className="flow-arrow">→</span>
              <span className="mt-step" style={{ padding: '8px 12px', borderColor: consent ? 'var(--ok)' : 'var(--magenta)' }}>
                <b style={{ color: consent ? 'var(--ok)' : 'var(--magenta)' }}>Consent check {consent ? '✓' : '✗'}</b><span>{A.journey.consentCheck}</span>
              </span>
              <span className="flow-arrow">→</span>
              <span className="mt-step" style={{ padding: '8px 12px', opacity: consent ? 1 : 0.4 }}><b>{consent ? 'Entered' : 'Not entered'}</b><span>{P.david.name}</span></span>
            </div>
            <span className="muted" style={{ fontSize: 13.5 }}>{A.consentHint}</span>
          </Win>
        </motion.div>
      )}
      {local === 2 && (
        <motion.div className="grid2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Win name="Tableau" right="Data 360 connector"><span>{A.targets[2].what}</span></Win>
          <div className="space locked"><b>🔒 Veeva CRM</b><span style={{ color: 'var(--ink)' }}>{A.targets[3].what}</span></div>
        </motion.div>
      )}
      <DeepDive show={deep} title="activation"><p>{demo.tech.activation}</p></DeepDive>
    </>
  );
}
