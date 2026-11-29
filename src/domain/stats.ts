/** What a workout amounts to, for the summary after training and in the history. */
import { exerciseById, type Exercise } from './exercises';
import type { DoneSet } from './model';

export interface Summary {
  minutes: number;
  sets: number;
  /** Weight moved (kg × reps), weighted and bodyweight extra load. */
  kg: number;
  /** Repetitions of bodyweight exercises. */
  reps: number;
  km: number;
  /** Endurance minutes, for the pace. */
  runMinutes: number;
}

export function summarize(sets: readonly DoneSet[], start: number, end: number, own: readonly Exercise[] = []): Summary {
  const out: Summary = { minutes: Math.max(1, Math.round((end - start) / 60000)), sets: sets.length, kg: 0, reps: 0, km: 0, runMinutes: 0 };
  for (const s of sets) {
    const t = exerciseById(s.ex, own).type;
    if (t === 'gew' || t === 'koerper') out.kg += s.kg * s.reps;
    if (t === 'koerper') out.reps += s.reps;
    if (t === 'min') {
      out.km += s.kg;
      out.runMinutes += s.reps;
    }
  }
  return out;
}

/** ISO week number (Monday first), for grouping the history. */
export function isoWeek(d: Date): number {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t.getTime() - y0.getTime()) / 864e5 + 1) / 7);
}
