/**
 * Warm-up sets: only a hint before the first set of heavy barbell lifts; nothing is recorded.
 * Empty bar, then about 50, 75 and (from 100 kg) 90 percent, rounded to 5 kg.
 */
import { roundTo } from './format';

export const WARM_UP_EXERCISES: readonly string[] = [
  'kniebeuge', 'frontkniebeuge', 'kreuzheben', 'rkh', 'sumo-kreuzheben', 'hip-thrust', 'bank', 'schraegbankdruecken',
  'negativbankdruecken', 'enges-bankdruecken', 'rudern', 'pendlay-rudern', 'schulter', 'rack-pulls',
];

export const BAR_KG = 20;

export function warmups(exId: string, kg: number): { kg: number; reps: number }[] {
  if (!WARM_UP_EXERCISES.includes(exId) || kg < 40) return [];
  const out = [{ kg: BAR_KG, reps: 10 }];
  for (const [f, reps, min] of [[0.5, 5, 0], [0.75, 3, 60], [0.9, 1, 100]] as const) {
    if (kg < min) continue;
    const w = roundTo(kg * f, 5);
    if (w > out[out.length - 1]!.kg && w < kg) out.push({ kg: w, reps });
  }
  return out;
}
