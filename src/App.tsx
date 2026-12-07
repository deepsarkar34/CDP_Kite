import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, type ComponentType } from 'react';
import { useDemo } from './store';
import { BEATS, STEPS } from './beats';
import { useKeyboard, openPresenter } from './keyboard';
import demo, { P } from './data';
import { Logo } from './components/Logo';
import type { StageProps } from './stages/types';
import { Scene } from './stages/Scene';
import { Capture } from './stages/Capture';
import { Engineer } from './stages/Engineer';
import { Models } from './stages/Models';
import { Streams } from './stages/Streams';
import { DataModel } from './stages/DataModel';
import { Identity } from './stages/Identity';
import { Profile } from './stages/Profile';
import { Insights } from './stages/Insights';
import { Segments } from './stages/Segments';
import { NextBest } from './stages/NextBest';
import { Activation } from './stages/Activation';
import { WhereItActs } from './stages/WhereItActs';
import { Safety } from './stages/Safety';
import { Outcome } from './stages/Outcome';
import { NotesPanel } from './presenter/NotesPanel';

export const STAGES: ComponentType<StageProps>[] = [Scene, Capture, Engineer, Models, Streams, DataModel, Identity, Profile, Insights, Segments, NextBest, Activation, WhereItActs, Safety, Outcome];

export default function App() {
  useKeyboard();
  const { beat, deepDive, consent, next, prev, jumpStep, toggleDeepDive, toggleConsent, toggleNotes, notesOpen } = useDemo();
  const b = BEATS[beat];
  const Stage = STAGES[b.step];
  const stepBeats = STEPS[b.step].notes.length;
  const reduced = useReducedMotion();
  useEffect(() => { document.documentElement.classList.toggle('calm', !!reduced); }, [reduced]);
  // Each step starts at the top, whatever the previous step scrolled to.
  const stageRef = useRef<HTMLElement>(null);
  useEffect(() => { stageRef.current?.scrollTo({ top: 0 }); }, [b.step]);
  const maria = P.maria;

  return (
    <div className="app">
      <div className="chrome">
        <header className="topbar">
          <div className="brand">
            <Logo />
            <span className="divider" aria-hidden />
            <span className="title"><b>{demo.meta.title}</b> for {demo.meta.client}</span>
          </div>
          <span className="synthetic" title={demo.meta.bannerLong}>{demo.meta.banner}</span>
          <span className="stack-label">{demo.meta.stackLabel}</span>
          <button className={`tog ${deepDive ? 'on' : ''}`} onClick={toggleDeepDive} aria-pressed={deepDive}><span className="dot" />Technical <kbd>D</kbd></button>
          <button className={`tog ${consent ? '' : 'alert'}`} onClick={toggleConsent} aria-pressed={!consent}><span className="dot" />{demo.meta.consentLabel} {consent ? 'on' : 'off'} <kbd>C</kbd></button>
          <button className={`tog ${notesOpen ? 'on' : ''}`} onClick={toggleNotes} aria-pressed={notesOpen}><span className="dot" />Notes <kbd>N</kbd></button>
          <button className="tog" onClick={openPresenter}>Presenter <kbd>P</kbd></button>
        </header>

        <nav className="map" aria-label="Flow">
          {demo.zones.map(z => (
            <div key={z.key} className={`zone z-${z.key}`} style={{ flexGrow: z.steps.length }}>
              <div className="zone-name" title={z.label}>{z.label}</div>
              <div className="zone-steps">
                {z.steps.map(i => (
                  <button key={i} className={`step ${i < b.step ? 'done' : ''}`} aria-current={i === b.step ? 'step' : undefined} onClick={e => { jumpStep(i); e.currentTarget.blur(); }} title={STEPS[i].title}>
                    <span className="n">{String(i).padStart(2, '0')}</span>
                    <span className="t">{STEPS[i].short}</span>
                    {i === b.step && <span className="prog" style={{ width: `${((b.local + 1) / stepBeats) * 100}%` }} />}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <main ref={stageRef} className="stage" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={b.step} className="stage-inner"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : 0.3, ease: 'easeOut' }}>
            <Stage local={b.local} deep={deepDive} consent={consent} />
          </motion.div>
        </AnimatePresence>
      </main>

      {notesOpen && <NotesPanel />}

      <footer className="foot">
        <div className="who">
          <div className="avatar" aria-hidden>{b.step === 13 ? P.tom.initials : maria.initials}</div>
          <span><b style={{ fontWeight: 600 }}>{b.step === 13 ? P.tom.name : maria.name}</b> <span className="muted">{STEPS[b.step].status}</span></span>
        </div>
        <span className="disclaimer" title={demo.meta.bannerLong}>{demo.meta.banner}</span>
        <div className="dots" aria-label={`Beat ${beat + 1} of ${BEATS.length}`}>
          {Array.from({ length: stepBeats }, (_, i) => <span key={i} className={i <= b.local ? 'on' : ''} />)}
        </div>
        <button className="btn" onClick={prev} disabled={beat === 0}>Back</button>
        <button className="btn primary" onClick={next} disabled={beat === BEATS.length - 1}>Next ↗</button>
      </footer>
    </div>
  );
}
