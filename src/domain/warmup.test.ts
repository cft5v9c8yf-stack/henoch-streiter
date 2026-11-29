import { describe, expect, it } from 'vitest';
import { warmups } from './warmup';

describe('warm-up sets', () => {
  it('builds up from the empty bar to below the working weight', () => {
    expect(warmups('kniebeuge', 85)).toEqual([{ kg: 20, reps: 10 }, { kg: 45, reps: 5 }, { kg: 65, reps: 3 }]);
    expect(warmups('kreuzheben', 120)).toEqual([{ kg: 20, reps: 10 }, { kg: 60, reps: 5 }, { kg: 90, reps: 3 }, { kg: 110, reps: 1 }]);
  });

  it('stays away from light weights and from exercises that do not need it', () => {
    expect(warmups('kniebeuge', 35)).toEqual([]);
    expect(warmups('seitheben', 80)).toEqual([]);
    expect(warmups('bank', 40)).toEqual([{ kg: 20, reps: 10 }]);
  });
});
