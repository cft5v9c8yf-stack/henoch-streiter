/**
 * Backup and export (rule 11: the data belongs to the user). The JSON backup restores everything;
 * the Markdown export is for reading and keeping.
 */
import { exerciseById } from './exercises';
import { shortDate, valText, hm } from './format';
import { DEFAULT_SETTINGS, type CustomExercise, type Settings, type Workout } from './model';

/** Never renamed (CLAUDE.md): old backups would no longer load. */
export const BACKUP_FORMAT = 'henoch-streiter';
export const BACKUP_VERSION = 1;

export interface BackupData {
  settings: Settings;
  workouts: Workout[];
  custom: CustomExercise[];
}

export interface Backup {
  app: typeof BACKUP_FORMAT;
  version: number;
  savedAt: string;
  data: BackupData;
}

export function makeBackup(data: BackupData, now = new Date()): string {
  const b: Backup = { app: BACKUP_FORMAT, version: BACKUP_VERSION, savedAt: now.toISOString(), data };
  return JSON.stringify(b, null, 1);
}

export class BackupError extends Error {}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

/** Reads a backup; throws BackupError with a sentence for the user if it is not one of ours. */
export function parseBackup(text: string): BackupData {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new BackupError('Das ist keine Sicherung von Henoch Streiter.');
  }
  if (!isObj(raw) || raw.app !== BACKUP_FORMAT || !isObj(raw.data)) throw new BackupError('Das ist keine Sicherung von Henoch Streiter.');
  if (typeof raw.version === 'number' && raw.version > BACKUP_VERSION)
    throw new BackupError('Diese Sicherung stammt aus einer neueren Version. Bitte zuerst die App aktualisieren.');
  const d = raw.data;
  const workouts = (Array.isArray(d.workouts) ? d.workouts : []).filter(
    (w): w is Workout => isObj(w) && typeof w.id === 'string' && typeof w.start === 'number' && Array.isArray(w.sets),
  );
  const custom = (Array.isArray(d.custom) ? d.custom : []).filter(
    (c): c is CustomExercise => isObj(c) && typeof c.id === 'string' && typeof c.name === 'string',
  );
  const settings = { ...DEFAULT_SETTINGS, ...(isObj(d.settings) ? (d.settings as Partial<Settings>) : {}) };
  return { settings, workouts, custom };
}

/** All trainings as Markdown, newest first. */
export function exportMarkdown(workouts: readonly Workout[], custom: readonly CustomExercise[]): string {
  const lines = ['# Henoch Streiter: Trainings', ''];
  for (const w of [...workouts].sort((a, b) => b.start - a.start)) {
    const d = new Date(w.start);
    lines.push(`## ${shortDate(d)} ${d.getFullYear()}, ${hm(d)}–${hm(new Date(w.end))} · ${w.name}`, '');
    const ids = [...new Set(w.sets.map((s) => s.ex))];
    for (const id of ids) {
      const ex = exerciseById(id, custom);
      lines.push(`- ${ex.name}: ${w.sets.filter((s) => s.ex === id).map((s) => valText(ex, s)).join(', ')}`);
    }
    if (w.note) lines.push('', `> ${w.note.replace(/\n/g, '\n> ')}`);
    lines.push('');
  }
  return lines.join('\n');
}
