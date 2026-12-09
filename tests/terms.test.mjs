// Done-when check 3: forbidden words must not appear anywhere outside DEMO_SPEC.md.
// The word list is read from DEMO_SPEC.md itself, so this file never contains the words.
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const spec = readFileSync(join(root, 'DEMO_SPEC.md'), 'utf8');
const terms = spec.match(/code search for (.+?) returns nothing/)[1].split(/,| and /).map(t => t.trim()).filter(Boolean);
const SKIP = new Set(['node_modules', 'dist', '.git', 'artifacts', 'DEMO_SPEC.md', 'package-lock.json']);

function files(dir) {
  return readdirSync(dir).flatMap(name => {
    if (SKIP.has(name)) return [];
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : /\.(png|jpe?g|ico)$/.test(name) ? [] : [p];
  });
}

describe('forbidden words', () => {
  it('reads the list from DEMO_SPEC.md', () => expect(terms.length).toBeGreaterThanOrEqual(7));
  it('none appear in the code, data, docs or scripts', () => {
    const hits = [];
    for (const f of files(root)) {
      const text = readFileSync(f, 'utf8').toLowerCase();
      for (const t of terms) if (text.includes(t.toLowerCase())) hits.push(`${f.replace(root, '')}: ${t}`);
    }
    expect(hits).toEqual([]);
  });
  it('uses the right product names', () => {
    const wrong = ['Kite ' + 'Connect', 'Data ' + 'Cloud'];
    const hits = files(root).flatMap(f => wrong.filter(w => readFileSync(f, 'utf8').includes(w)).map(w => `${f}: ${w}`));
    expect(hits).toEqual([]);
  });
  it('uses the current diagnosis and the kk_patient_id label', () => {
    const old = 'Relapsed ' + 'multiple myeloma';
    const label = new RegExp('(^|[^_a-z])patient' + '_id');
    const hits = files(root).flatMap(f => {
      const text = readFileSync(f, 'utf8');
      return [text.toLowerCase().includes(old.toLowerCase()) && `${f}: ${old}`, label.test(text) && `${f}: old ID label`].filter(Boolean);
    });
    expect(hits).toEqual([]);
  });
});
