// Keeps the main (projector) window and the presenter window in lockstep via BroadcastChannel.
import { useDemo, type DemoState } from './store';

const KEYS: (keyof DemoState)[] = ['beat', 'deepDive', 'consent', 'startedAt'];

export function startSync() {
  if (typeof BroadcastChannel === 'undefined') return () => {};
  const ch = new BroadcastChannel('kite-patient-360-demo');
  let applying = false;

  ch.onmessage = e => {
    if (e.data?.type === 'state') { applying = true; useDemo.getState().hydrate(e.data.state); applying = false; }
    if (e.data?.type === 'hello') send();
  };

  function send() {
    const s = useDemo.getState();
    ch.postMessage({ type: 'state', state: Object.fromEntries(KEYS.map(k => [k, s[k]])) });
  }

  const unsub = useDemo.subscribe((s, prev) => {
    if (applying) return;
    if (KEYS.some(k => s[k] !== prev[k])) send();
  });

  ch.postMessage({ type: 'hello' });
  return () => { unsub(); ch.close(); };
}
