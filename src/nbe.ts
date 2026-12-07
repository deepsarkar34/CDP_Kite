// Next best experience logic for Maria: rules first, then rank, then a dated decision. Data from the content file.
import demo from './data';

const N = demo.nbe;

export interface Row { id: string; name: string; who: string; short: string; ruleOk: boolean; ruleText: string; rank: number | null; chance: string; when: string; reason: string }

const SHORT: Record<string, string> = Object.fromEntries(N.candidates.map(c => [c.id, c.short]));

/** consent = David's email consent. Without it the caregiver kit cannot be emailed and is held for the call. */
export function decide(consent: boolean): Row[] {
  return N.candidates.map(c => {
    const held = c.id === 'edu';
    const noConsent = c.id === 'kit' && !consent;
    const rankIdx = N.rank.findIndex(r => r.id === c.id);
    const dec = noConsent ? N.kitNoConsent : N.decision.find(x => x.id === c.id)!;
    return {
      id: c.id, name: c.name, who: c.who, short: SHORT[c.id],
      ruleOk: !held && !noConsent,
      ruleText: held ? N.ruleResults.held : noConsent ? N.ruleResults.noConsent : c.id === 'call' ? N.ruleResults.personFirst : N.ruleResults.allowed,
      rank: held || noConsent || rankIdx < 0 ? null : rankIdx + 1,
      chance: rankIdx >= 0 ? N.rank[rankIdx].chance : '',
      when: dec.when, reason: dec.reason,
    };
  });
}
