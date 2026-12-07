import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { Head, Win } from '../components/ui';

const S = demo.scene;

/** Step 0: Maria's story card, then the map of the flow. */
export function Scene({ local }: StageProps) {
  if (local === 0) return (
    <>
      <Head title={S.storyTitle} sub={S.storySub} meta={<span className="tag amber">{demo.meta.banner}</span>} />
      <div className="split">
        <Win name={`${P.maria.name}, patient story`} right={`${P.maria.referredDaysAgo} days since referral`}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div className="avatar" style={{ width: 64, height: 64, fontSize: 22 }}>{P.maria.initials}</div>
            <div style={{ display: 'grid' }}>
              <span style={{ fontSize: 24, fontWeight: 700 }}>{P.maria.name}, {P.maria.age}</span>
              <span className="muted">{P.maria.condition}</span>
            </div>
          </div>
          <dl className="fields plain" style={{ gridTemplateColumns: '150px 1fr', marginTop: 6 }}>
            {S.facts.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </Win>
        <div style={{ display: 'grid', gap: 10 }}>
          {S.risks.map((r, i) => (
            <motion.div key={r} className="notif" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.35 }}>
              <span className="app-name"><span>Signal {i + 1}</span><span className="tag alert" style={{ fontSize: 11 }}>Stalling</span></span>
              <span style={{ fontWeight: 500 }}>{r}</span>
            </motion.div>
          ))}
          <motion.div className="win" style={{ padding: '10px 14px', flexDirection: 'row', gap: 10, alignItems: 'center' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
            <div className="avatar d">{P.david.initials}</div>
            <span><b>{P.david.name}</b> <span className="muted">{P.david.relation}. {P.david.lives}.</span></span>
          </motion.div>
        </div>
      </div>
    </>
  );
  return (
    <>
      <Head title={S.flowTitle} sub={S.flowSub} />
      <div className="strip" style={{ gap: 26 }}>
        {S.flow.map((z, i) => (
          <motion.div key={z.key} className={`strip-box done ${z.key === 'nbe' ? 'amber' : ''}`}
            style={z.key === 'd360' ? { borderColor: 'var(--purple)', borderWidth: 2, background: 'color-mix(in srgb, var(--purple-soft) 60%, var(--surface))' } : undefined}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.3 }}>
            <span className="strip-title">{z.label}</span>
            <div style={{ display: 'grid', gap: 5 }}>
              {z.items.map(it => <span key={it} className={`tag ${z.key === 'd360' ? 'd360' : z.key === 'nbe' ? 'amber' : z.key === 'databricks' ? 'alert' : 'blue'} wrap`} style={{ justifySelf: 'start', opacity: it.startsWith('Veeva') ? 0.5 : 1 }}>{it}</span>)}
            </div>
            {i < S.flow.length - 1 && <span className="strip-arrow" aria-hidden>→</span>}
          </motion.div>
        ))}
      </div>
      <motion.div className="legend" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        style={{ justifyContent: 'center', borderTop: '2px dashed var(--line-2)', paddingTop: 10 }}>
        <span style={{ color: 'var(--ink)', fontWeight: 600 }}>↺ {S.loopBack}</span>
      </motion.div>
    </>
  );
}
