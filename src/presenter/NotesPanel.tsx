import { BEATS, STEPS } from '../beats';
import { useDemo } from '../store';

/** Presenter notes inside the main window (N). The "Say" line and the beat's talk track; never part of the stage. */
export function NotesPanel() {
  const { beat, toggleNotes } = useDemo();
  const b = BEATS[beat];
  const s = STEPS[b.step];
  return (
    <aside className="notes-panel" aria-label="Presenter notes">
      <div className="notes-head">
        <span className="muted">{String(b.step).padStart(2, '0')} {s.title}, beat {b.local + 1} of {s.notes.length}</span>
        <button className="btn" onClick={toggleNotes} aria-label="Close notes">Close</button>
      </div>
      <p className="say"><span className="say-label">Say</span>{s.say}</p>
      <p className="note">{b.note}</p>
    </aside>
  );
}
