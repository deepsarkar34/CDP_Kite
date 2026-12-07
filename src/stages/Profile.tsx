import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Reveal, Win } from '../components/ui';

const F = demo.profile;

/** Step 7 (key screen): the unified profile builds up beat by beat. */
export function Profile({ local, deep, consent }: StageProps) {
  const e = F.engagement;
  return (
    <>
      <Head title={F.title} sub={F.sub} meta={<span className="tag d360">Unified profile</span>} />
      <Win name={P.maria.name} right={`${P.maria.age} · ${P.maria.condition}`}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {F.header.map(([k, v]) => <span key={k} className="tag"><span className="muted">{k}</span>&nbsp;<b style={{ color: 'var(--ink)', fontWeight: 500 }}>{v}</b></span>)}
        </div>
        <div className="journey" style={{ marginTop: 10 }}>
          {F.timeline.map(([label, when, state], i) => (
            <motion.div key={label} className={`jm ${state}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.12 }}>
              <span className="pin" /><span className="lbl">{label}</span><span className="when">{when}</span>
            </motion.div>
          ))}
        </div>
      </Win>
      <div className="grid3">
        <Reveal when={local >= 1}>
          <Win name="Consent and caregiver" right="Checked before every send">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {F.consent.map(([ch, ok]) => <span key={ch as string} className={`tag ${ok ? 'ok' : 'alert'}`}>{ch as string} {ok ? '✓' : '✗'}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 6 }}>
              <span className="avatar d">{P.david.initials}</span>
              <span style={{ display: 'grid' }}><b>{F.caregiver.name}</b><span className="muted" style={{ fontSize: 13 }}>{F.caregiver.relation} · {F.caregiver.lives}</span></span>
            </div>
            <span className="tag amber" style={{ justifySelf: 'start' }}>{F.caregiver.status}</span>
            <span className={`tag ${consent ? 'ok' : 'alert'}`} style={{ justifySelf: 'start' }}>David email {consent ? '✓' : '✗ (no consent)'}</span>
          </Win>
        </Reveal>
        <Reveal when={local >= 2}>
          <Win name={e.label} right={`${e.sent} sent`}>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 48 }}>
              {e.days.map((d, i) => <span key={i} style={{ flex: 1, height: d ? 44 : 6, borderRadius: 3, background: d ? 'var(--blue-bright)' : 'var(--line-2)' }} />)}
            </div>
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--muted)' }}><span>14 days ago</span><span>today</span></span>
            <b style={{ fontSize: 20 }}>{e.summary}</b>
            <span className="muted" style={{ fontSize: 13.5 }}>{e.opens} open, {e.clicks} clicks</span>
          </Win>
        </Reveal>
        <Reveal when={local >= 3}>
          <Win name="Drop-off risk" right={F.risk.from}>
            <span style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <span className="gauge">{F.risk.score.toFixed(2)}</span><span className="tag alert">{F.risk.band}</span>
            </span>
            <ul className="box-list">{F.risk.drivers.map(d => <li key={d}>{d}</li>)}</ul>
          </Win>
        </Reveal>
      </div>
      <DeepDive show={deep} title="unified profile"><p>{demo.tech.profile}</p></DeepDive>
    </>
  );
}
