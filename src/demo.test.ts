import { beforeEach, describe, expect, it } from 'vitest';
import { BEATS, STEPS, firstBeatOf } from './beats';
import { useDemo } from './store';
import { decide } from './nbe';
import demo from './data/kiteDemo.json';

beforeEach(() => useDemo.getState().reset());

describe('beat engine', () => {
  it('has the 15 screens from the spec, steps 0 to 14, in order', () => {
    expect(STEPS.map(s => s.id)).toEqual(['scene', 'capture', 'engineer', 'models', 'streams', 'model', 'identity', 'profile', 'insights', 'segments', 'nbe', 'activation', 'acts', 'safety', 'patient360']);
    expect(BEATS).toHaveLength(STEPS.reduce((a, s) => a + s.notes.length, 0));
    STEPS.forEach(s => { expect(s.say.length).toBeGreaterThan(10); expect(s.notes.length).toBeGreaterThan(0); });
  });

  it('never moves past the first or last beat', () => {
    useDemo.getState().prev();
    expect(useDemo.getState().beat).toBe(0);
    for (let i = 0; i < BEATS.length + 5; i++) useDemo.getState().next();
    expect(useDemo.getState().beat).toBe(BEATS.length - 1);
  });

  it('jumps to the first beat of a step and starts the timer', () => {
    useDemo.getState().jumpStep(6);
    const st = useDemo.getState();
    expect(BEATS[st.beat]).toMatchObject({ step: 6, local: 0 });
    expect(st.beat).toBe(firstBeatOf(6));
    expect(st.startedAt).not.toBeNull();
  });

  it('gives Data 360 roughly 60% of the beats', () => {
    const d360 = new Set(demo.zones.find(z => z.key === 'd360')!.steps);
    const share = BEATS.filter(b => d360.has(b.step)).length / BEATS.length;
    expect(share).toBeGreaterThanOrEqual(0.55);
    expect(share).toBeLessThanOrEqual(0.65);
  });

  it('opens with the line from the spec', () => {
    expect(STEPS[0].say).toBe("Maria has been referred, and she's about to stall.");
  });
});

describe('numbers match the spec', () => {
  it('persona', () => {
    expect(demo.persona.maria).toMatchObject({ age: 64, referredDaysAgo: 12, atcMiles: 140, therapy: 'anito-cel' });
    expect(demo.persona.tom.daysAfterInfusion).toBe(9);
  });
  it('model and insights', () => {
    expect(demo.models.model.score).toBe(0.78);
    expect(demo.profile.risk.score).toBe(0.78);
    expect(demo.insights.tiles.map(t => [t.value, t.compare])).toEqual([['12', 'usual 7'], ['No', 'David named, not confirmed'], ['12', 'Insurance approval'], ['Low', '1 open in 14 days']]);
    expect(demo.profile.engagement.days.reduce((a, b) => a + b, 0)).toBe(1);
    expect(demo.profile.engagement.days).toHaveLength(14);
  });
  it('identity: 4 records for Maria, 2 for David, three rules', () => {
    const recs = demo.identity.records;
    expect(recs.filter(r => r.who === 'maria')).toHaveLength(demo.identity.before.maria);
    expect(recs.filter(r => r.who === 'david')).toHaveLength(demo.identity.before.david);
    expect([demo.identity.before.maria, demo.identity.before.david]).toEqual([4, 2]);
    expect(demo.identity.rules.map(r => r.n)).toEqual([1, 2, 3]);
    recs.forEach(r => expect(r.rule).toBeLessThanOrEqual(3));
  });
  it('segments', () => {
    expect(demo.segments.base).toBe(240);
    expect(demo.segments.list.map(s => [s.name, s.n])).toEqual([
      ['Approval pending too long', 31], ['No caregiver confirmed', 18], ['Waiting for cells', 64], ['Infusion scheduled', 22], ['Home after the 2 week watch', 47],
    ]);
    expect(demo.segments.builder.result).toBe(31);
    expect(demo.segments.overlap.n).toBe(9);
    expect(demo.segments.list.filter(s => s.maria).map(s => s.name)).toEqual(['Approval pending too long', 'No caregiver confirmed']);
  });
  it('step 14: Patient 360 on day 21', () => {
    const x = demo.patient360;
    expect(x.sections.map(sec => sec.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const oc = x.sections.find(sec => sec.key === 'outcome')!;
    expect(oc.risk).toMatchObject({ before: 0.78, after: 0.31 });
    expect(oc.done).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(x.strip.items).toEqual([['Drop-off before infusion', '28%', '19%'], ['Typical approval days', '11', '7'], ['Case manager routine update time', '', 'down 30%']]);
    expect(x.sections.find(sec => sec.key === 'segments')!.rows).toEqual([
      ['Approval pending too long', 'Entered day 8', 'Left day 15'], ['No caregiver confirmed', 'Entered day 3', 'Left day 16'], ['Waiting for cells', 'From day 21', 'Now'],
    ]);
    expect(x.sections.find(sec => sec.key === 'decisions')!.rows!.map(r => r[0])).toEqual(['Day 12', 'Day 13', 'Day 16']);
  });
});

describe('journey and navigation', () => {
  it('has 11 journey steps in four phases', () => {
    expect(demo.journey.steps).toHaveLength(11);
    expect(demo.journey.phases.flatMap(p => p.steps)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    expect(demo.journey.phases.map(p => p.key)).toEqual(['A', 'B', 'C', 'D']);
  });
  it('step 0: steps 1-5 done, 6-7 here, 8-11 ahead', () => {
    expect([demo.scene.done, demo.scene.here, demo.scene.future]).toEqual([[1, 2, 3, 4, 5], [6, 7], [8, 9, 10, 11]]);
    expect(demo.scene.pins).toEqual(['Approval pending 12 days', 'No caregiver confirmed']);
  });
  it('groups steps by platform, every step exactly once, NBE attached to Data 360', () => {
    const all = demo.zones.flatMap(z => [...z.steps, ...(z.attached?.steps ?? [])]).sort((a, b) => a - b);
    expect(all).toEqual(Array.from({ length: 15 }, (_, i) => i));
    const d = demo.zones.find(z => z.key === 'd360')!;
    expect(d.steps).toEqual([4, 5, 6, 7, 8, 9, 11]);
    expect(d.attached!.steps).toEqual([10]);
    expect(d.attached!.label).toBe('Next best experience layer (proposed)');
    expect(demo.zones.find(z => z.key === 'outcome')!.steps).toEqual([13, 14]);
  });
});

describe('step 05 data model', () => {
  const M = demo.model;
  it('every mapped field names its Gold table', () => {
    expect(M.mappings).toHaveLength(6);
    for (const { tables, field, object: to } of M.mappings) { expect(tables.length).toBeGreaterThan(0); expect(field).toBeTruthy(); expect(to).toBeTruthy(); }
    expect(M.mappings[M.individualRow].object).toBe('Individual');
  });
  it('four custom objects, each with a Gold table, fields and Maria\'s row', () => {
    expect(M.custom.map(c => c.name)).toEqual(['Journey Milestone', 'Caregiver Relationship', 'Case Manager Assignment', 'Risk Score']);
    for (const c of M.custom) { expect(c.from).toMatch(/^gold\./); expect(c.fields).toHaveLength(4); expect(c.example).toBeTruthy(); }
    expect(M.custom.flatMap(c => c.fields)).not.toContain('Open tasks');
  });
  it('every Gold table from step 04 appears on step 05', () => {
    const shown = new Set([...M.mappings.flatMap(m => m.tables.map(t => `gold.${t}`)), ...M.custom.map(c => c.from)]);
    for (const t of demo.streams.tables) expect(shown.has(t)).toBe(true);
    expect(demo.streams.tables).toEqual(expect.arrayContaining(['gold.mc_subscribers', 'gold.web_and_program_contacts']));
  });
});

describe('next best experience', () => {
  it('today call, tomorrow caregiver kit, education held', () => {
    const d = decide(true);
    const when = Object.fromEntries(d.map(r => [r.id, r.when]));
    expect(when).toMatchObject({ call: 'Today', kit: 'Tomorrow', edu: 'Held' });
    expect(d.find(r => r.id === 'edu')!.rank).toBeNull();
    expect(d.find(r => r.id === 'call')!.rank).toBe(1);
  });
  it('without David\'s email consent the caregiver kit is held for the call', () => {
    const kit = decide(false).find(r => r.id === 'kit')!;
    expect(kit.when).toBe('Held');
    expect(kit.ruleOk).toBe(false);
    expect(decide(false).find(r => r.id === 'call')!.when).toBe('Today');
  });
});
