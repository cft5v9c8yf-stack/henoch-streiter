import { describe, expect, it } from 'vitest';
import type { Workout } from './model';
import {
  addExercise, addSet, completeSet, current, finishTraining, liveMinutes, newExercise, pinSet, progress, setValue, skipSet,
  startTraining, beginSet,
} from './training';

const DAY = 864e5;
const T0 = Date.UTC(2026, 10, 30, 17);
const squat = (start: number, kg: number[], reps = 5): Workout => ({
  id: `w${start}`, name: 'Freies Training', start, end: start + 3600e3, updatedAt: start,
  sets: kg.map((k) => ({ ex: 'kniebeuge', kg: k, reps })),
});

describe('a new exercise in the training', () => {
  it('starts from last time (the Vorwert)', () => {
    const E = newExercise('kniebeuge', { workouts: [squat(T0 - 10 * DAY, [60, 60]), squat(T0 - 3 * DAY, [80, 82.5, 82.5])], own: [], now: T0 });
    expect(E.sets.map((s) => [s.kg, s.reps, s.prev])).toEqual([[80, 5, '80 kg × 5'], [82.5, 5, '82,5 kg × 5'], [82.5, 5, '82,5 kg × 5']]);
    expect(E.sets.every((s) => !s.down)).toBe(true);
    expect(E.rest).toBe(120);
  });

  it('suggests ten percent less after more than two weeks away, never more', () => {
    const E = newExercise('kniebeuge', { workouts: [squat(T0 - 20 * DAY, [100, 100])], own: [], now: T0 });
    expect(E.sets.map((s) => s.kg)).toEqual([90, 90]);
    expect(E.sets[0]!.down).toBe(true);
  });

  it('has three empty sets the first time, one for endurance', () => {
    const ctx = { workouts: [], own: [], now: T0 };
    expect(newExercise('bank', ctx).sets).toHaveLength(3);
    expect(newExercise('bank', ctx).sets[0]).toMatchObject({ kg: 0, reps: 8, prev: '' });
    expect(newExercise('laufen', ctx).sets).toHaveLength(1);
    expect(newExercise('plank', ctx).sets[0]!.reps).toBe(30);
  });
});

describe('a running training', () => {
  const ctx = { workouts: [], own: [], now: T0 };
  const start = () => addExercise(addExercise(startTraining('t', T0), 'kniebeuge', ctx), 'bank', ctx);

  it('goes set by set and rests in between', () => {
    let t = start();
    expect(current(t)).toEqual({ e: 0, s: 0 });
    t = setValue(t, { e: 0, s: 0 }, 'kg', 60);
    t = completeSet(t, T0 + 1000);
    expect(t.rest).toEqual({ until: T0 + 1000 + 120e3, total: 120e3 });
    expect(current(t)).toEqual({ e: 0, s: 1 });
    expect(progress(t)).toEqual({ done: 1, total: 6 });
  });

  it('skips, corrects a done set without a rest, and adds a set', () => {
    let t = completeSet(start(), T0);
    t = skipSet(t);
    expect(current(t)).toEqual({ e: 0, s: 2 });
    t = pinSet(t, { e: 0, s: 0 });
    expect(current(t)).toEqual({ e: 0, s: 0, edit: true });
    t = setValue(t, { e: 0, s: 0 }, 'reps', 6);
    t = completeSet(t, T0 + 5000);
    expect(t.rest).toBeNull();
    expect(current(t)).toEqual({ e: 0, s: 2 });
    t = addSet(t, 1);
    expect(t.exercises[1]!.sets).toHaveLength(4);
  });

  it('carries a new value to the following open sets, but not when correcting', () => {
    let t = completeSet(setValue(start(), { e: 0, s: 0 }, 'kg', 60), T0);
    t = setValue(t, { e: 0, s: 1 }, 'kg', 65);
    expect(t.exercises[0]!.sets.map((s) => s.kg)).toEqual([60, 65, 65]);
    t = setValue(pinSet(t, { e: 0, s: 0 }), { e: 0, s: 0, edit: true }, 'kg', 62.5);
    expect(t.exercises[0]!.sets.map((s) => s.kg)).toEqual([62.5, 65, 65]);
  });

  it('stores only the sets that were done', () => {
    let t = setValue(start(), { e: 0, s: 0 }, 'kg', 60);
    expect(finishTraining(t, T0)).toBeNull();
    t = completeSet(t, T0);
    const w = finishTraining({ ...t, note: '  gut  ' }, T0 + 3600e3)!;
    expect(w.sets).toEqual([{ ex: 'kniebeuge', kg: 60, reps: 8 }]);
    expect(w.note).toBe('gut');
  });

  it('counts the minutes of a run while it lasts', () => {
    let t = addExercise(startTraining('r', T0), 'laufen', ctx);
    t = beginSet(t, { e: 0, s: 0 }, T0);
    expect(liveMinutes(t.exercises[0]!.sets[0]!, T0 + 31 * 60e3)).toBe(31);
    t = completeSet(t, T0 + 31 * 60e3 + 5000);
    expect(t.exercises[0]!.sets[0]!.reps).toBe(31);
    expect(t.rest).toBeNull();
  });
});
