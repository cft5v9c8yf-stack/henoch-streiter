/**
 * The data model. Stored in IndexedDB (src/data/db.ts) and in backups (src/domain/backup.ts);
 * fields are only ever added, never renamed, so old backups keep loading.
 */
import type { Exercise } from './exercises';

export type Theme = 'system' | 'light' | 'dark';

export interface Settings {
  theme: Theme;
  /** Show the prayer before the first set. */
  before: boolean;
  /** Two soft tones when a rest ends. */
  sound: boolean;
  /** Warm-up sets as a hint before heavy barbell exercises. */
  warmup: boolean;
}

export const DEFAULT_SETTINGS: Settings = { theme: 'system', before: true, sound: true, warmup: true };

/** One set of a running training. kg holds km for endurance; reps holds seconds or minutes by type. */
export interface SetEntry {
  kg: number;
  reps: number;
  done: boolean;
  skipped: boolean;
  /** Last time's value of this set, as text ("82,5 kg × 5"). */
  prev: string;
  /** Suggested lighter after a long break: ten percent less than last time. */
  down: boolean;
  /** Endurance: when the minutes started counting, unless typed by hand. */
  startedAt?: number;
  manual?: boolean;
}

export interface ActiveExercise {
  ex: string;
  /** Rest after each set, in seconds. */
  rest: number;
  sets: SetEntry[];
}

/** A set chosen out of order (tapped in the overview), or one opened to correct it. */
export interface Pin {
  e: number;
  s: number;
  edit?: boolean;
}

export interface ActiveTraining {
  id: string;
  name: string;
  start: number;
  note: string;
  exercises: ActiveExercise[];
  pin: Pin | null;
  /** Whether the prayer before the first set has been shown. */
  begun: boolean;
  /** The running rest: ends at `until` (ms); `total` for the progress line. */
  rest: { until: number; total: number } | null;
}

/** A finished set as stored. */
export interface DoneSet {
  ex: string;
  kg: number;
  reps: number;
}

export interface Workout {
  id: string;
  name: string;
  start: number;
  end: number;
  sets: DoneSet[];
  note?: string;
  updatedAt: number;
}

export type CustomExercise = Exercise & { own: true; updatedAt: number };
