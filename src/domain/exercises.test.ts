import { describe, expect, it } from 'vitest';
import { EXERCISES, GEARS, GROUPS, HOW, exerciseById, slug } from './exercises';

describe('exercise library', () => {
  it('has unique ids that never contain spaces or capitals', () => {
    const ids = EXERCISES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it('gives every exercise a known group, equipment and a how-to of three steps', () => {
    for (const e of EXERCISES) {
      expect(GROUPS as readonly string[]).toContain(e.group);
      expect(GEARS as readonly string[]).toContain(e.gear);
      expect(HOW[e.id], e.id).toHaveLength(3);
    }
    expect(Object.keys(HOW).filter((k) => !EXERCISES.some((e) => e.id === k))).toEqual([]);
  });

  it('finds own exercises and stands in for unknown ones', () => {
    expect(exerciseById('kniebeuge').name).toBe('Kniebeuge');
    const own = [{ id: 'x', name: 'Meine Übung', group: 'Beine' as const, gear: 'Sonstiges', type: 'gew' as const, own: true }];
    expect(exerciseById('x', own).name).toBe('Meine Übung');
    expect(exerciseById('weg').own).toBe(true);
  });

  it('makes ids from names', () => {
    expect(slug('Schrägbankdrücken mit Kurzhanteln')).toBe('schraegbankdruecken-mit-kurzhanteln');
  });
});
