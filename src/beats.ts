// The demo script. Each beat is one press of →. Steps, titles and notes all come from the data file.
import demo from './data/kiteDemo.json';

export interface StepDef { id: string; title: string; short: string; say: string; status: string; notes: string[] }

export const STEPS: StepDef[] = demo.steps;

export interface Beat { step: number; local: number; note: string }

export const BEATS: Beat[] = STEPS.flatMap((s, step) => s.notes.map((note, local) => ({ step, local, note })));

export const firstBeatOf = (step: number) => BEATS.findIndex(b => b.step === step);

export const clampBeat = (i: number) => Math.max(0, Math.min(BEATS.length - 1, i));

/** Target talk time in seconds (used by the presenter timer). */
export const TARGET_SECONDS = demo.meta.targetMinutes * 60;
