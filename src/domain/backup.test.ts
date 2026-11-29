import { describe, expect, it } from 'vitest';
import { BackupError, exportMarkdown, makeBackup, parseBackup } from './backup';
import { DEFAULT_SETTINGS, type Workout } from './model';

const w: Workout = {
  id: 'w1', name: 'Freies Training', start: Date.UTC(2026, 10, 30, 17), end: Date.UTC(2026, 10, 30, 18), updatedAt: 1,
  sets: [{ ex: 'kniebeuge', kg: 82.5, reps: 5 }, { ex: 'laufen', kg: 5, reps: 31 }], note: 'Knie gut',
};

describe('backup', () => {
  it('restores what it saved', () => {
    const data = { settings: { ...DEFAULT_SETTINGS, theme: 'dark' as const }, workouts: [w], custom: [] };
    expect(parseBackup(makeBackup(data))).toEqual(data);
  });

  it('refuses what is not ours, and backups from a newer version', () => {
    expect(() => parseBackup('{"app":"tagzeiten","data":{}}')).toThrow(BackupError);
    expect(() => parseBackup('kein json')).toThrow(BackupError);
    expect(() => parseBackup('{"app":"henoch-streiter","version":99,"data":{}}')).toThrow(/neueren Version/);
  });

  it('fills settings that an older backup does not know', () => {
    expect(parseBackup('{"app":"henoch-streiter","version":1,"data":{"settings":{"sound":false}}}').settings).toEqual({ ...DEFAULT_SETTINGS, sound: false });
  });

  it('exports trainings as Markdown', () => {
    const md = exportMarkdown([w], []);
    expect(md).toContain('- Kniebeuge: 82,5 kg × 5');
    expect(md).toContain('- Laufen: 5 km · 31 Min.');
    expect(md).toContain('> Knie gut');
  });
});
