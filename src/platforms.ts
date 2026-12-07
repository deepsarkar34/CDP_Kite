// Which platform each step belongs to, derived from the navigation groups in the data file.
import demo from './data';

export type Zone = { key: string; platform: string; label: string; steps: number[] };
export const ZONES: Zone[] = demo.zones.flatMap(z => (z.attached ? [z, z.attached] : [z]) as Zone[]);

export const platformOfStep = (step: number) => ZONES.find(z => z.steps.includes(step))?.platform ?? 'story';
export const platformLabel = (key: string) => (demo.platforms as Record<string, { label: string }>)[key]?.label ?? key;
