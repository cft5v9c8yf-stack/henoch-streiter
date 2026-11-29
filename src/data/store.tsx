/**
 * The app state: loaded once from IndexedDB, changed through the functions here, written straight back.
 * The data is small (a few hundred trainings a year), so everything lives in memory.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { BackupData } from '../domain/backup';
import { DEFAULT_SETTINGS, type ActiveTraining, type CustomExercise, type Settings, type Workout } from '../domain/model';
import { finishTraining } from '../domain/training';
import { ME, StreiterDB } from './db';

export interface State {
  ready: boolean;
  settings: Settings;
  workouts: Workout[];
  custom: CustomExercise[];
  active: ActiveTraining | null;
}

export interface Store extends State {
  setSettings(patch: Partial<Settings>): void;
  /** Saves the running training, or ends it without storing (null). */
  setActive(t: ActiveTraining | null): void;
  /** Stores the done sets as a workout and ends the training; false if nothing was done. */
  finish(now?: number): Workout | null;
  addCustom(ex: CustomExercise): void;
  deleteWorkout(id: string): void;
  restore(data: BackupData): Promise<void>;
  clearAll(): Promise<void>;
}

const Ctx = createContext<Store | null>(null);

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore outside StoreProvider');
  return s;
}

const EMPTY: State = { ready: false, settings: DEFAULT_SETTINGS, workouts: [], custom: [], active: null };

export function StoreProvider({ children, db: given }: { children: ReactNode; db?: StreiterDB }) {
  const db = useMemo(() => given ?? new StreiterDB(), [given]);
  const [state, setState] = useState<State>(EMPTY);
  const ref = useRef(state);
  ref.current = state;
  const update = (f: (s: State) => State) => setState((s) => (ref.current = f(s)));

  useEffect(() => {
    let live = true;
    void (async () => {
      const [settings, workouts, custom, active] = await Promise.all([db.settings.get(ME), db.workouts.orderBy('start').toArray(), db.custom.toArray(), db.active.get(ME)]);
      if (!live) return;
      const { id: _, ...s } = settings ?? { id: ME, ...DEFAULT_SETTINGS };
      update(() => ({ ready: true, settings: { ...DEFAULT_SETTINGS, ...s }, workouts, custom, active: active?.training ?? null }));
    })();
    return () => {
      live = false;
    };
  }, [db]);

  const setSettings = useCallback((patch: Partial<Settings>) => {
    const next = { ...ref.current.settings, ...patch };
    update((s) => ({ ...s, settings: next }));
    void db.settings.put({ id: ME, ...next });
  }, [db]);

  const setActive = useCallback((t: ActiveTraining | null) => {
    update((s) => ({ ...s, active: t }));
    void (t ? db.active.put({ id: ME, training: t }) : db.active.delete(ME));
  }, [db]);

  const finish = useCallback((now = Date.now()) => {
    const t = ref.current.active;
    const w = t ? finishTraining(t, now) : null;
    if (!w) return null;
    update((s) => ({ ...s, workouts: [...s.workouts, w], active: null }));
    void db.transaction('rw', db.workouts, db.active, async () => {
      await db.workouts.put(w);
      await db.active.delete(ME);
    });
    return w;
  }, [db]);

  const addCustom = useCallback((ex: CustomExercise) => {
    update((s) => ({ ...s, custom: [...s.custom.filter((c) => c.id !== ex.id), ex] }));
    void db.custom.put(ex);
  }, [db]);

  const deleteWorkout = useCallback((id: string) => {
    update((s) => ({ ...s, workouts: s.workouts.filter((w) => w.id !== id) }));
    void db.workouts.delete(id);
  }, [db]);

  const restore = useCallback(async (data: BackupData) => {
    await db.transaction('rw', db.settings, db.workouts, db.custom, async () => {
      await Promise.all([db.workouts.clear(), db.custom.clear()]);
      await db.settings.put({ id: ME, ...data.settings });
      await db.workouts.bulkPut(data.workouts);
      await db.custom.bulkPut(data.custom);
    });
    update((s) => ({ ...s, settings: data.settings, workouts: [...data.workouts].sort((a, b) => a.start - b.start), custom: data.custom }));
  }, [db]);

  const clearAll = useCallback(async () => {
    await db.transaction('rw', db.workouts, db.custom, db.active, async () => {
      await Promise.all([db.workouts.clear(), db.custom.clear(), db.active.clear()]);
    });
    update((s) => ({ ...s, workouts: [], custom: [], active: null }));
  }, [db]);

  const value = useMemo<Store>(
    () => ({ ...state, setSettings, setActive, finish, addCustom, deleteWorkout, restore, clearAll }),
    [state, setSettings, setActive, finish, addCustom, deleteWorkout, restore, clearAll],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
