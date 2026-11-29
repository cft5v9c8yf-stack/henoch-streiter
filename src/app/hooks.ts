import { useEffect, useState } from 'react';

/** The current time, renewed every `ms` while the screen is shown. */
export function useNow(ms = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

/** A short notice at the bottom that goes away by itself. */
let show: ((t: string) => void) | null = null;
export function toast(text: string): void {
  show?.(text);
}
export function useToastHost(): string | null {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    show = (t) => {
      setText(t);
      clearTimeout(timer);
      timer = setTimeout(() => setText(null), 2400);
    };
    return () => {
      show = null;
      clearTimeout(timer);
    };
  }, []);
  return text;
}
