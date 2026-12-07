import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { Head, Win } from '../components/ui';
import { Journey } from '../components/Journey';

const S = demo.scene;

/** Step 0: Maria's header, the CAR-T journey line with "You are here", and what Kite can see today. */
export function Scene(_: StageProps) {
  return (
    <>
      <Head title={S.title} sub={S.sub} meta={<span className="tag amber">{demo.meta.banner}</span>} />
      <div className="win" style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: '10px 14px', flexWrap: 'wrap' }}>
        <div className="avatar" style={{ width: 46, height: 46, fontSize: 16 }}>{P.maria.initials}</div>
        {S.header.map(([k, v]) => (
          <span key={k} style={{ display: 'grid', lineHeight: 1.25 }}><span className="muted" style={{ fontSize: 12.5 }}>{k}</span><b style={{ fontWeight: 600 }}>{v}</b></span>
        ))}
      </div>
      <Win name={S.journeyLabel}>
        <Journey done={S.done} here={S.here} future={S.future} hereLabel={S.hereLabel} futureLabel={S.futureLabel} pins={S.pins} delay={0.2} />
      </Win>
      <div style={{ display: 'grid', gap: 8 }}>
        <b style={{ fontSize: 16 }}>{S.seeTitle}</b>
        <div className="grid4">
          {S.see.map((x, i) => (
            <motion.div key={x.source} className={`see-box ${x.dim ? 'dim' : ''}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 + i * 0.3 }}>
              <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><span className="src-tag">{x.source}</span>{x.steps && <span className="muted" style={{ fontSize: 12 }}>{x.steps}</span>}</span>
              <span style={{ fontSize: 14.5 }}>{x.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.p className="closing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}>{S.closing}</motion.p>
    </>
  );
}
