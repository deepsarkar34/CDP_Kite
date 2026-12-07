import { AnimatePresence, motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win } from '../components/ui';

const I = demo.identity;
type Rec = (typeof I.records)[number];

/** Step 6 (key screen): records link rule by rule, then reconcile into two profiles linked as patient and caregiver. */
export function Identity({ local, deep }: StageProps) {
  const rulesOn = Math.min(local, 3);
  const merged = local >= 4;
  const linked = (r: Rec) => r.rule === 0 ? rulesOn >= 1 : r.rule <= rulesOn;
  const people = [
    { who: 'maria', label: P.maria.name, cls: '' },
    { who: 'david', label: P.david.name, cls: 'david' },
  ] as const;
  return (
    <>
      <Head title={I.title} sub={I.sub}
        meta={<><span className="tag">Before: {I.before.maria} + {I.before.david} records</span>{merged && <span className="tag ok">After: 1 profile each</span>}</>} />
      <div className="legend">
        {I.rules.map(r => (
          <span key={r.n} className={`rule-chip ${rulesOn >= r.n ? 'on' : ''}`}><span className="rn">Rule {r.n}</span>{r.name}</span>
        ))}
        <span className={`rule-chip ${merged ? 'on' : ''}`} style={merged ? { borderColor: 'var(--purple)', color: 'var(--purple)', background: 'var(--purple-soft)' } : undefined}>
          <span className="rn">Reconcile</span>{I.reconcile}
        </span>
      </div>

      <div className="grid2" style={{ gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 1fr)', alignItems: 'start' }}>
        {people.map(p => {
          const recs = I.records.filter(r => r.who === p.who);
          const nLinked = recs.filter(linked).length;
          return (
            <div key={p.who} style={{ display: 'grid', gap: 10 }}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                <b style={{ fontSize: 18 }}>{p.label}</b>
                <span className="muted">{merged ? '1 profile' : `${recs.length} records${nLinked > 1 ? `, ${nLinked} linked` : ''}`}</span>
              </span>
              <AnimatePresence mode="popLayout">
                {merged && (
                  <motion.div key="profile" layout className={`profile-card ${p.cls}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
                    <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span className={`avatar ${p.who === 'david' ? 'd' : ''}`}>{p.who === 'maria' ? P.maria.initials : P.david.initials}</span>
                      <span style={{ display: 'grid' }}>
                        <b style={{ fontSize: 18 }}>{I.after[p.who].name}</b>
                        <span className="muted" style={{ fontSize: 13 }}>Unified profile, from {I.after[p.who].sources}</span>
                      </span>
                    </span>
                    {p.who === 'maria' && (
                      <dl className="fields plain" style={{ gridTemplateColumns: '90px 1fr' }}>
                        <dt>Name</dt><dd>{I.after.maria.name} <span className="tag d360" style={{ fontSize: 11 }}>{I.after.maria.nameFrom}</span></dd>
                        <dt>Address</dt><dd>{I.after.maria.address} <span className="tag d360" style={{ fontSize: 11 }}>{I.after.maria.addressFrom}</span></dd>
                      </dl>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              <div style={{ display: 'grid', gap: 8 }}>
                {recs.map(r => {
                  const on = linked(r);
                  return (
                    <motion.div key={r.id} layout className={`idrec ${on && !merged ? 'lit' : ''} ${r.rule === 0 ? 'anchor' : ''}`}
                      animate={{ opacity: merged ? 0.55 : 1, scale: merged ? 0.97 : 1 }} transition={{ duration: 0.4 }}>
                      <span className="sys">{r.system}</span>
                      <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'baseline' }}>
                        <b>{r.name}</b><span className="mono muted" style={{ fontSize: 12.5 }}>{r.detail}</span>
                      </span>
                      <AnimatePresence>
                        {on && r.rule > 0 && (
                          <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0 }} style={{ fontSize: 12.5, color: 'var(--blue)' }}>
                            ✓ Rule {r.rule}: <span className="mono">{r.key}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {merged && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Win name="Linked" right="Caregiver Relationship">
            <span style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', fontSize: 16 }}>
              <span className="avatar">{P.maria.initials}</span><b>{P.maria.name}</b><span className="tag blue">Patient</span>
              <span style={{ flex: '0 1 80px', height: 2, background: 'var(--purple)' }} />
              <span className="tag d360">{I.after.link}</span>
              <span style={{ flex: '0 1 80px', height: 2, background: 'var(--purple)' }} />
              <span className="tag d360">Caregiver</span><b>{P.david.name}</b><span className="avatar d">{P.david.initials}</span>
            </span>
          </Win>
        </motion.div>
      )}
      <DeepDive show={deep} title="identity ruleset"><p>{I.tech}</p></DeepDive>
    </>
  );
}
