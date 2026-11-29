import { useCallback } from 'react';
import { useStore } from '../../data/store';
import type { ActiveTraining } from '../../domain/model';

/** The running training and a function to change it; screens without one go back to Heute. */
export function useTraining(): { t: ActiveTraining | null; change: (f: (t: ActiveTraining) => ActiveTraining) => void } {
  const { active, setActive } = useStore();
  const change = useCallback(
    (f: (t: ActiveTraining) => ActiveTraining) => {
      if (active) setActive(f(active));
    },
    [active, setActive],
  );
  return { t: active, change };
}
