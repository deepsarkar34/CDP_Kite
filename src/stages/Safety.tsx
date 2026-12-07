import { motion } from 'framer-motion';
import demo, { P } from '../data';
import type { StageProps } from './types';
import { DeepDive, Head, Win } from '../components/ui';

const S = demo.safety;

/** Step 13: Tom's survey reply is flagged and routed to safety, never to marketing. */
export function Safety({ local, deep }: StageProps) {
  return (
    <>
      <Head title={S.title} sub={S.sub} meta={<span className="tag">{P.tom.name}</span>} />
      <div className="split" style={{ gridTemplateColumns: '320px minmax(0, 1fr)' }}>
        <div className="phone">
          <div className="clock">9:41</div>
          <div className="notif"><span className="app-name"><span>{S.survey.app}</span><span>now</span></span><span>{S.survey.question}</span></div>
          <motion.div className="bubble out" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>{S.survey.reply}</motion.div>
          <span style={{ color: '#C9C3F2', fontSize: 12, justifySelf: 'end' }}>{S.survey.from}</span>
        </div>
        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <motion.span className={`tag alert ${local >= 1 ? 'pulse-mag' : ''}`} style={{ justifySelf: 'start', fontSize: 15, padding: '4px 14px' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>⚠ {S.flag}</motion.span>
          {local >= 1 && (
            <>
              <div className="strip">
                {S.route.map(([title, detail], i) => (
                  <motion.div key={title} className="strip-box done alert" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.5 }}>
                    <span className="strip-title">{title}</span><span style={{ fontSize: 13.5 }}>{detail}</span>
                    {i < S.route.length - 1 && <span className="strip-arrow" aria-hidden>→</span>}
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
                <Win name={`🔒 ${S.lock}`} right="Marketing Cloud, segments, next best experience"><span>{S.lockDetail}</span></Win>
              </motion.div>
            </>
          )}
        </div>
      </div>
      <DeepDive show={deep} title="safety routing"><p>{demo.tech.safety}</p></DeepDive>
    </>
  );
}
