import { motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { Head, useSequence } from '../components/ui';
import { Journey } from '../components/Journey';
import { useDemo } from '../store';

const X = demo.patient360;
type Sec = (typeof X.sections)[number];
const STEP_MS = 1300;

/** Step 14: Maria's Patient 360 on day 21. Ten sections build in demo order, each tagged with its step and platform colour. */
export function Patient360(_: StageProps) {
  const [run, setRun] = useState(0);
  const { n, done, replay } = useSequence(X.sections.length, STEP_MS, run, 400);
  const setFocus = useDemo(s => s.setFocus);
  const live = done ? null : X.sections[n - 1] ?? null;
  // Light up the section's platform group(s) in the navigation while it builds.
  useEffect(() => { setFocus(live && live.platforms.length ? live.platforms : null); }, [live, setFocus]);
  useEffect(() => () => setFocus(null), [setFocus]);

  const sec = (k: string) => X.sections.find(s => s.key === k)!;
  const shown = (s: Sec) => n >= s.n;
  // A plain function (not a component) so sections are not remounted on every tick.
  const box = (s: Sec, children: ReactNode) => <Section key={s.key} s={s} shown={shown(s)} live={live?.n === s.n}>{children}</Section>;
  const closeRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (n >= X.sections.length) closeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [n]);
  const pr = sec('profile'), sg = sec('segments'), dc = sec('decisions'), oc = sec('outcome'), cl = sec('closing');

  return (
    <>
      <Head title={X.title} sub={X.sub} meta={<button className="btn small" onClick={() => { setRun(r => r + 1); replay(); }}>{X.replay}</button>} />
      <div className="p360">
        <div className="p360-col">
          {box(sec('sources'), <><span className="muted" style={{ fontSize: 13 }}>{sec('sources').lead}</span><div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>{sec('sources').lines!.map(l => <span key={l} className="src-tag">{l}</span>)}</div></>)}
          {box(sec('signals'), <><List s={sec('signals')} /></>)}
          {box(sec('identity'), <><List s={sec('identity')} /></>)}
        </div>
        <div className="p360-col">
          <div className="p360-center">
            <div className="avatar" style={{ width: 52, height: 52, fontSize: 18 }}>{P.maria.initials}</div>
            <span style={{ display: 'grid' }}><b style={{ fontSize: 20 }}>{X.center.name}</b><span className="muted" style={{ fontSize: 13.5 }}>{X.center.line}</span></span>
            <span className="tag d360" style={{ marginLeft: 'auto' }}>{X.center.badge}</span>
          </div>
          {box(pr, <>
            <span style={{ fontSize: 14 }}>{pr.who}</span>
            <dl className="fields plain" style={{ gridTemplateColumns: '150px 1fr' }}>
              {pr.careTeam!.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <span className="muted" style={{ fontSize: 12.5, fontStyle: 'italic' }}>{pr.careNote}</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{pr.consent!.map(([k, ok]) => <span key={k as string} className={`tag ${ok ? 'ok' : 'alert'}`}>{k as string} {ok ? '✓' : '✗'}</span>)}</div>
          </>)}
        </div>
        <div className="p360-col">
          {box(sec('insights'), <><List s={sec('insights')} /></>)}
          {box(sg, <>
            <table className="dt" style={{ fontSize: 13 }}><tbody>{sg.rows!.map(([a, b, c]) => <tr key={a}><td>{a}</td><td className="muted">{b}</td><td>{c}</td></tr>)}</tbody></table>
          </>)}
          {box(dc, <>
            <table className="dt" style={{ fontSize: 13 }}><tbody>{dc.rows!.map(([a, b]) => <tr key={a}><td style={{ whiteSpace: 'nowrap' }}><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
          </>)}
        </div>
      </div>
      {box(sec('actions'), <><List s={sec('actions')} /></>)}
      {box(oc, <>
        <Journey done={oc.done!} here={oc.here!} future={oc.future!} futureLabel={oc.futureLabel} />
        <span style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
          <span className="muted">Drop-off risk</span>
          <span className="num" style={{ textDecoration: 'line-through' }}>{oc.risk!.before.toFixed(2)}</span>
          <span className="flow-arrow">→</span>
          <span className="big" style={{ fontSize: 40, color: 'var(--ok)' }}>{oc.risk!.after.toFixed(2)}</span>
          <span className="pf-tag pf-dbx">{oc.risk!.note}</span>
        </span>
      </>)}
      <motion.p className="closing" initial={false} animate={{ opacity: shown(cl) ? 1 : 0 }} transition={{ duration: 0.4 }}>{cl.text}</motion.p>
      <motion.div ref={closeRef} className="p360-strip" initial={false} animate={{ opacity: done ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <span className="tag amber">{X.strip.label}</span>
        {X.strip.items.map(([k, a, b]) => <span key={k}>{k}: {a && <><s className="muted">{a}</s> → </>}<b>{b}</b></span>)}
        <span className="muted">{X.strip.method}</span>
      </motion.div>
    </>
  );
}

function Section({ s, shown, live, children }: { s: Sec; shown: boolean; live: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // Keep the section being built in view on a projector.
  useEffect(() => { if (live) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [live]);
  return (
    <motion.div ref={ref} className={`p360-sec ${s.platforms.length ? 'pf-' + s.platforms[0] : ''} ${s.platforms.length > 1 ? 'multi' : ''} ${live ? 'live' : ''}`}
      initial={false} animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 10 }} transition={{ duration: 0.35 }} aria-hidden={!shown}>
      <div className="p360-head">
        <b>{s.n}. {s.title}</b>
        <span style={{ display: 'flex', gap: 4 }}>{s.platforms.map((p, i) => <span key={p} className={`pf-tag pf-${p}`}>{s.fromParts?.[i] ?? s.from}</span>)}</span>
      </div>
      {children}
    </motion.div>
  );
}

function List({ s }: { s: Sec }) {
  return <ul>{(s.lines ?? []).map(l => <li key={l}>{l}</li>)}</ul>;
}
