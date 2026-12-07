import { create } from 'zustand';
import { clampBeat, firstBeatOf } from './beats';

export interface DemoState {
  beat: number;
  deepDive: boolean;
  /** David's email consent (what-if, C key). Affects the caregiver kit and his Marketing Cloud journey. */
  consent: boolean;
  /** Presenter notes panel in the main window (N key). Local to this window. */
  notesOpen: boolean;
  /** Platforms the Patient 360 recap is highlighting in the navigation. Local to this window. */
  focus: string[] | null;
  startedAt: number | null;
}

export interface DemoActions {
  next: () => void;
  prev: () => void;
  jumpStep: (step: number) => void;
  toggleDeepDive: () => void;
  toggleConsent: () => void;
  toggleNotes: () => void;
  setFocus: (f: string[] | null) => void;
  reset: () => void;
  /** Apply state received from another window (presenter sync). */
  hydrate: (s: Partial<DemoState>) => void;
}

export const initialState: DemoState = { beat: 0, deepDive: false, consent: true, notesOpen: false, focus: null, startedAt: null };

const started = (s: DemoState) => s.startedAt ?? Date.now();

export const useDemo = create<DemoState & DemoActions>(set => ({
  ...initialState,
  next: () => set(s => ({ beat: clampBeat(s.beat + 1), startedAt: started(s) })),
  prev: () => set(s => ({ beat: clampBeat(s.beat - 1) })),
  jumpStep: step => { const i = firstBeatOf(step); if (i >= 0) set(s => ({ beat: i, startedAt: started(s) })); },
  toggleDeepDive: () => set(s => ({ deepDive: !s.deepDive })),
  toggleConsent: () => set(s => ({ consent: !s.consent })),
  toggleNotes: () => set(s => ({ notesOpen: !s.notesOpen })),
  setFocus: focus => set({ focus }),
  reset: () => set(s => ({ ...initialState, notesOpen: s.notesOpen })),
  hydrate: s => set(s),
}));
