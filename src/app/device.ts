/**
 * What the training needs from the device: two soft tones when a rest ends, and a screen that stays on.
 * On the iPhone a web app stays silent in silent mode and cannot vibrate; the settings say so.
 */
let ctx: AudioContext | null = null;

/** Audio may only start after a tap; call this from one (starting a training). */
export function primeAudio(): void {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    ctx = null;
  }
}

export function chime(): void {
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    for (const [f, o] of [[880, 0], [1175, 0.24]] as const) {
      const os = ctx.createOscillator();
      const g = ctx.createGain();
      os.type = 'sine';
      os.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + o);
      g.gain.exponentialRampToValueAtTime(0.25, t + o + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + o + 0.5);
      os.connect(g).connect(ctx.destination);
      os.start(t + o);
      os.stop(t + o + 0.55);
    }
  } catch {
    // No sound is no error.
  }
}

let lock: WakeLockSentinel | null = null;

/** Keeps the screen on during a training, where the browser allows it. */
export async function keepAwake(on: boolean): Promise<void> {
  try {
    if (on && !lock) lock = (await navigator.wakeLock?.request('screen')) ?? null;
    if (!on && lock) {
      await lock.release();
      lock = null;
    }
  } catch {
    lock = null;
  }
}
