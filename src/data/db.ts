/**
 * IndexedDB schema (Dexie). Only this module and the store talk to the database.
 * Henoch reads the table "workouts" (by "start") to tick "Bewegung" on a day with a finished training;
 * that is the only link between the two apps, and Henoch never writes here.
 */
import Dexie, { type Table } from 'dexie';
import type { ActiveTraining, CustomExercise, Settings, Workout } from '../domain/model';

export const ME = 'me';

export class StreiterDB extends Dexie {
  settings!: Table<Settings & { id: typeof ME }, string>;
  workouts!: Table<Workout, string>;
  custom!: Table<CustomExercise, string>;
  /** The running training, saved after every change: a closed app loses nothing. */
  active!: Table<{ id: typeof ME; training: ActiveTraining }, string>;

  // Never renamed (CLAUDE.md); the preview keeps its entries apart in a database of its own.
  constructor(name = __PREVIEW__ ? 'henoch-streiter-vorschau' : 'henoch-streiter') {
    super(name);
    this.version(1).stores({
      settings: 'id',
      workouts: 'id, start, updatedAt',
      custom: 'id, updatedAt',
      active: 'id',
    });
  }
}
