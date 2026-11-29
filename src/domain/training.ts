/**
 * A running training as pure functions: every change returns a new ActiveTraining, so the store
 * can save it as it is and the screens never hold state of their own that could get lost.
 */
import { exerciseById, type Exercise } from './exercises';
import { kgStep, restFor, roundTo, valText } from './format';
import type { ActiveExercise, ActiveTraining, DoneSet, Pin, SetEntry, Workout } from './model';

const DAY = 864e5;
/** After this many days without an exercise, the app suggests ten percent less. */
export const LONG_BREAK_DAYS = 14;

export interface Context {
  workouts: readonly Workout[];
  own: readonly Exercise[];
  now: number;
}

/** The most recent workout with this exercise, and its sets of it. */
export function lastSets(workouts: readonly Workout[], exId: string): { start: number; sets: DoneSet[] } | null {
  let best: Workout | null = null;
  for (const w of workouts) if (w.sets.some((s) => s.ex === exId) && (!best || w.start > best.start)) best = w;
  return best ? { start: best.start, sets: best.sets.filter((s) => s.ex === exId) } : null;
}

const isOpen = (s: SetEntry) => !s.done && !s.skipped;

const defaultAmount = (ex: Exercise): number => (ex.type === 'zeit' ? 30 : ex.type === 'min' ? 20 : 8);

/**
 * A new exercise in the training, filled with last time's values (the "Vorwert").
 * After a long break a weighted exercise starts ten percent lighter instead of where it stopped.
 */
export function newExercise(exId: string, ctx: Context): ActiveExercise {
  const ex = exerciseById(exId, ctx.own);
  const last = lastSets(ctx.workouts, exId);
  const prev = last?.sets ?? [];
  const longBreak = !!last && ctx.now - last.start > LONG_BREAK_DAYS * DAY;
  const base = prev.length ? Math.max(...prev.map((p) => p.kg)) : 0;
  const down = ex.type === 'gew' && longBreak && base > 0;
  const count = prev.length || (ex.type === 'min' ? 1 : 3);
  const sets: SetEntry[] = Array.from({ length: count }, (_, i) => {
    const p = prev[i] ?? prev[prev.length - 1];
    return {
      kg: down ? roundTo(base * 0.9, kgStep(ex)) : p ? p.kg : 0,
      reps: p ? p.reps : defaultAmount(ex),
      done: false,
      skipped: false,
      prev: p ? valText(ex, p) : '',
      down,
    };
  });
  return { ex: exId, rest: restFor(ex), sets };
}

export function startTraining(id: string, now: number, name = 'Freies Training'): ActiveTraining {
  return { id, name, start: now, note: '', exercises: [], pin: null, begun: false, rest: null };
}

export function addExercise(t: ActiveTraining, exId: string, ctx: Context): ActiveTraining {
  return { ...t, exercises: [...t.exercises, newExercise(exId, ctx)] };
}

/** The set to do now: a pinned one, otherwise the first open set, exercise by exercise. */
export function current(t: ActiveTraining): Pin | null {
  if (t.pin) {
    const s = t.exercises[t.pin.e]?.sets[t.pin.s];
    if (s && (t.pin.edit || isOpen(s))) return t.pin;
  }
  for (let e = 0; e < t.exercises.length; e++) {
    const sets = t.exercises[e]!.sets;
    for (let s = 0; s < sets.length; s++) if (isOpen(sets[s]!)) return { e, s };
  }
  return null;
}

function mapSet(t: ActiveTraining, at: Pin, f: (s: SetEntry) => SetEntry): ActiveTraining {
  return {
    ...t,
    exercises: t.exercises.map((E, e) => (e !== at.e ? E : { ...E, sets: E.sets.map((s, i) => (i === at.s ? f(s) : s)) })),
  };
}

/**
 * Sets kg or reps of a set. The following open sets of the exercise take the new value too, so a weight
 * is typed once, not three times; a corrected set (edit) changes only itself.
 */
export function setValue(t: ActiveTraining, at: Pin, field: 'kg' | 'reps', value: number): ActiveTraining {
  const v = Math.max(0, field === 'reps' ? Math.round(value) : Math.round(value * 100) / 100);
  const patch = (s: SetEntry): SetEntry => ({ ...s, [field]: v, ...(field === 'reps' ? { manual: true } : {}) });
  return {
    ...t,
    exercises: t.exercises.map((E, e) =>
      e !== at.e ? E : { ...E, sets: E.sets.map((s, i) => (i === at.s || (!at.edit && i > at.s && isOpen(s)) ? patch(s) : s)) },
    ),
  };
}

/** Endurance: the minutes count from when the set is first shown. */
export function beginSet(t: ActiveTraining, at: Pin, now: number): ActiveTraining {
  const s = t.exercises[at.e]?.sets[at.s];
  return s && s.startedAt === undefined ? mapSet(t, at, (x) => ({ ...x, startedAt: now })) : t;
}

/** Minutes of an endurance set: counted from startedAt unless typed by hand. */
export function liveMinutes(s: SetEntry, now: number): number {
  return s.startedAt !== undefined && !s.manual ? Math.floor((now - s.startedAt) / 60000) : s.reps;
}

/**
 * Finishes the current set. If another set is open, the rest of this exercise starts; a corrected
 * set (edit) starts no rest.
 */
export function completeSet(t: ActiveTraining, now: number, own: readonly Exercise[] = []): ActiveTraining {
  const c = current(t);
  if (!c) return t;
  const E = t.exercises[c.e]!;
  const ex = exerciseById(E.ex, own);
  const edit = !!c.edit;
  let next = mapSet(t, c, (s) => ({ ...s, reps: ex.type === 'min' ? liveMinutes(s, now) : s.reps, done: true, skipped: false }));
  next = { ...next, pin: null, rest: null };
  if (!edit && current(next)) next.rest = { until: now + E.rest * 1000, total: E.rest * 1000 };
  return next;
}

export function skipSet(t: ActiveTraining): ActiveTraining {
  const c = current(t);
  if (!c) return t;
  return { ...mapSet(t, c, (s) => ({ ...s, skipped: true })), pin: null, rest: null };
}

/** Choose a set out of order; a done set opens for correction. */
export function pinSet(t: ActiveTraining, at: Pin): ActiveTraining {
  const s = t.exercises[at.e]?.sets[at.s];
  if (!s) return t;
  return { ...t, pin: { e: at.e, s: at.s, edit: s.done || undefined }, rest: null };
}

export function endRest(t: ActiveTraining): ActiveTraining {
  return { ...t, rest: null };
}

/** One more set like the last one of this exercise. */
export function addSet(t: ActiveTraining, e: number): ActiveTraining {
  const E = t.exercises[e];
  if (!E) return t;
  const last = E.sets[E.sets.length - 1];
  const set: SetEntry = { kg: last?.kg ?? 0, reps: last?.reps ?? 8, done: false, skipped: false, prev: '', down: false };
  return { ...t, exercises: t.exercises.map((x, i) => (i === e ? { ...x, sets: [...x.sets, set] } : x)) };
}

export function removeExercise(t: ActiveTraining, e: number): ActiveTraining {
  return { ...t, pin: null, exercises: t.exercises.filter((_, i) => i !== e) };
}

export function progress(t: ActiveTraining): { done: number; total: number } {
  const all = t.exercises.flatMap((E) => E.sets);
  return { done: all.filter((s) => !isOpen(s)).length, total: all.length };
}

export function doneSets(t: ActiveTraining): DoneSet[] {
  return t.exercises.flatMap((E) => E.sets.filter((s) => s.done).map((s) => ({ ex: E.ex, kg: s.kg, reps: s.reps })));
}

/** The workout to store: only the sets that were done. Nothing done, nothing stored. */
export function finishTraining(t: ActiveTraining, now: number): Workout | null {
  const sets = doneSets(t);
  if (!sets.length) return null;
  const note = t.note.trim();
  return { id: t.id, name: t.name, start: t.start, end: now, sets, ...(note ? { note } : {}), updatedAt: now };
}
