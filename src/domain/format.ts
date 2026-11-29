/** Numbers, times and set values as the app shows them (German). */
import type { Exercise } from './exercises';
import { MONTH_LONG, WEEKDAY_SHORT } from './dates';

const pad = (n: number) => String(n).padStart(2, '0');

/** 82.5 → "82,5"; at most two decimals. */
export const fmt = (n: number): string => (Math.round(n * 100) / 100).toLocaleString('de-DE');
/** Typed input to a number: accepts "82,5" and "82.5"; anything else is 0. */
export const num = (s: string | number): number => {
  const v = parseFloat(String(s).replace(',', '.'));
  return Number.isFinite(v) ? v : 0;
};
/** Milliseconds as "1:05" or "1:02:05", rounded up to the second. */
export const clock = (ms: number): string => {
  const t = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};
export const hm = (d: Date): string => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
/** "Mo, 30. November" */
export const shortDate = (d: Date): string => `${WEEKDAY_SHORT[d.getDay()]}, ${d.getDate()}. ${MONTH_LONG[d.getMonth()]}`;
/** "1 Satz", "3 Sätze" */
export const pl = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

/** Whether the first field (kg, km) is shown for this exercise. */
export const showKg = (ex: Exercise): boolean =>
  ex.type === 'gew' || ex.type === 'koerper' || ex.type === 'min' || (ex.type === 'zeit' && ex.gear !== 'Körpergewicht');
export const kgLabel = (ex: Exercise): string => (ex.type === 'koerper' ? 'kg Zusatz' : ex.type === 'min' ? 'km' : 'kg');
export const amountLabel = (ex: Exercise): string => ({ gew: 'Wdh', koerper: 'Wdh', zeit: 'Sek.', min: 'Min.' })[ex.type];
/** Rest after a set when nothing else is chosen: longer for heavy barbell work. */
export const restFor = (ex: Exercise): number =>
  ex.type === 'koerper' || ex.type === 'zeit' || ex.type === 'min' ? 60 : ex.gear === 'Langhantel' ? 120 : 90;
/** The step of the − and + buttons. */
export const kgStep = (ex: Exercise): number =>
  ex.type === 'min' ? 0.5 : ({ Kurzhanteln: 2, Kettlebell: 4 } as Record<string, number>)[ex.gear] ?? 2.5;
export const amountStep = (ex: Exercise): number => (ex.type === 'zeit' ? 5 : 1);
export const roundTo = (v: number, step: number): number => Math.max(0, Math.round(v / step) * step);
/** Estimated one-repetition maximum (Epley). */
export const e1rm = (kg: number, reps: number): number => (reps <= 1 ? kg : kg * (1 + reps / 30));

/** A set as one line: "82,5 kg × 5", "12 Wdh + 10 kg", "45 s", "5 km · 30 Min." */
export function valText(ex: Exercise, s: { kg: number; reps: number }): string {
  if (ex.type === 'min') return `${s.kg ? fmt(s.kg) + ' km · ' : ''}${s.reps} Min.`;
  if (ex.type === 'zeit') return `${s.reps} s${s.kg ? ' · ' + fmt(s.kg) + ' kg' : ''}`;
  if (ex.type === 'koerper') return `${s.reps} Wdh${s.kg ? ' + ' + fmt(s.kg) + ' kg' : ''}`;
  return `${fmt(s.kg)} kg × ${s.reps}`;
}
