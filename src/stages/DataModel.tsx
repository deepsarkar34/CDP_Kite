import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import demo from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win, useSequence } from '../components/ui';

const M = demo.model;

type Line = { d: string };
type Geo = { w: number; h: number; lines: Line[]; label: { x: number; y: number } } | null;

/** Step 5: Gold table → field → Data 360 object, four custom objects, each linked to Individual. */
export function DataModel({ local, deep }: StageProps) {
  const { n } = useSequence(M.mappings.length, 450);
  const wrap = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLTableRowElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState<Geo>(null);

  // Measure the Individual row and each custom object card so the connectors follow the layout.
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const a = anchor.current;
      const gutter = el.querySelector<HTMLElement>('.dm-gutter');
      if (!a || !gutter || gutter.offsetWidth === 0) { setGeo(null); return; }
      const box = el.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      const x0 = r.right - box.left;
      const y0 = r.top + r.height / 2 - box.top;
      const lines: Line[] = [];
      let x1 = x0;
      cards.current.forEach(c => {
        if (!c) return;
        const cr = c.getBoundingClientRect();
        x1 = cr.left - box.left;
        const y1 = cr.top + 22 - box.top;
        const mid = (x0 + x1) / 2;
        lines.push({ d: `M ${x0} ${y0} C ${mid} ${y0}, ${mid} ${y1}, ${x1} ${y1}` });
      });
      setGeo({ w: box.width, h: box.height, lines, label: { x: (x0 + x1) / 2, y: y0 } });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const linked = local >= 2;

  return (
    <>
      <Head title={M.title} sub={M.sub} meta={<span className="tag d360">Data 360</span>} />
      <div className="dm-wrap" ref={wrap}>
        <Win name="Field mapping" right="Gold tables → Data 360 data model" flush>
          <table className="dt dm-table">
            <thead><tr><th>{M.tableHead[0]}</th><th>{M.tableHead[1]}</th><th style={{ width: 24 }}></th><th>{M.tableHead[2]}</th></tr></thead>
            <tbody>
              {M.mappings.map(({ tables, field, object: to }, i) => (
                <motion.tr
                  key={field + to}
                  ref={i === M.individualRow ? anchor : undefined}
                  className={linked && i === M.individualRow ? 'hl' : undefined}
                  initial={false}
                  animate={{ opacity: n > i ? 1 : 0.2 }}
                  transition={{ duration: 0.3 }}
                >
                  <td><div className="dm-gold">{tables.map(t => <span key={t} className="tag mono">{t}</span>)}</div></td>
                  <td className="v">{field}</td>
                  <td className="muted">→</td>
                  <td><span className="tag d360 wrap">{to}</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Win>

        <div className="dm-gutter" aria-hidden="true" />

        <div className="dm-custom">
          <motion.p className="dm-caption" initial={false} animate={{ opacity: local >= 1 ? 1 : 0.15 }} transition={{ duration: 0.3 }}>{M.customCaption}</motion.p>
          {M.custom.map((c, i) => (
            <div key={c.name} ref={el => { cards.current[i] = el; }}>
              <motion.div initial={false} animate={{ opacity: local >= 1 ? 1 : 0.15, x: local >= 1 ? 0 : 16 }} transition={{ delay: local >= 1 ? i * 0.3 : 0, duration: 0.35 }}>
                <Win className="dm-card" name={<span className="dm-name">{c.name}<small className="dm-from">from {c.from}</small></span>} right={M.customLabel}>
                  <div className="dm-fields">{c.fields.map(f => <span key={f} className="tag">{f}</span>)}</div>
                  <div className="dm-example"><span className="dm-ex-label">{M.exampleLabel}</span><span className="dm-ex-row">{c.example}</span></div>
                  <div className="dm-link-note">↳ {M.connectorLabel} → {M.mappings[M.individualRow].object}</div>
                </Win>
              </motion.div>
            </div>
          ))}
        </div>

        {geo && (
          <svg className="dm-lines" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
            {geo.lines.map((l, i) => (
              <motion.path
                key={i}
                d={l.d}
                fill="none"
                stroke="var(--purple)"
                strokeWidth={1.5}
                initial={false}
                animate={{ pathLength: linked ? 1 : 0, opacity: linked ? 0.85 : 0 }}
                transition={{ delay: linked ? i * 0.2 : 0, duration: 0.6 }}
              />
            ))}
          </svg>
        )}
        {geo && (
          <motion.div
            className="dm-connector-label"
            style={{ left: geo.label.x, top: geo.label.y }}
            initial={false}
            animate={{ opacity: linked ? 1 : 0 }}
            transition={{ delay: linked ? 0.6 : 0, duration: 0.3 }}
          >
            {M.connectorLabel}
          </motion.div>
        )}
      </div>
      <DeepDive show={deep} title="data model"><p>{demo.tech.model}</p></DeepDive>
    </>
  );
}
