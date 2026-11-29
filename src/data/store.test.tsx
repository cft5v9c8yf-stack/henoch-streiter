// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { act, render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { addExercise, completeSet, setValue, startTraining } from '../domain/training';
import { StreiterDB } from './db';
import { StoreProvider, useStore, type Store } from './store';

function mount(db: StreiterDB) {
  const ref: { current: Store | null } = { current: null };
  function Probe() {
    ref.current = useStore();
    return null;
  }
  render(<StoreProvider db={db}><Probe /></StoreProvider>);
  return ref;
}

describe('store', () => {
  it('keeps a running training and a finished workout across a restart', async () => {
    const db = new StreiterDB('test-store');
    const a = mount(db);
    await waitFor(() => expect(a.current?.ready).toBe(true));
    const now = Date.now();
    let t = addExercise(startTraining('t1', now), 'kniebeuge', { workouts: [], own: [], now });
    t = setValue(t, { e: 0, s: 0 }, 'kg', 60);
    act(() => a.current!.setActive(t));
    await waitFor(async () => expect((await db.active.get('me'))?.training.id).toBe('t1'));

    act(() => a.current!.setActive(completeSet(a.current!.active!, now + 1000)));
    let saved = null as ReturnType<Store['finish']>;
    act(() => {
      saved = a.current!.finish(now + 60_000);
    });
    expect(saved!.sets).toEqual([{ ex: 'kniebeuge', kg: 60, reps: 8 }]);
    await waitFor(async () => expect(await db.workouts.count()).toBe(1));
    expect(await db.active.get('me')).toBeUndefined();

    const b = mount(new StreiterDB('test-store'));
    await waitFor(() => expect(b.current?.ready).toBe(true));
    expect(b.current!.workouts).toHaveLength(1);
    expect(b.current!.active).toBeNull();
  });

  it('saves settings', async () => {
    const db = new StreiterDB('test-settings');
    const a = mount(db);
    await waitFor(() => expect(a.current?.ready).toBe(true));
    act(() => a.current!.setSettings({ warmup: false }));
    await waitFor(async () => expect((await db.settings.get('me'))?.warmup).toBe(false));
  });
});
