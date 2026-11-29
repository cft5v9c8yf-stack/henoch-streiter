import type { ReactNode } from 'react';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Henoch's sign: the sun over the horizon, its light in rings, the way to it. Here the horizon is a foil. */
export function TodayIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S} aria-hidden="true">
      <path d="M4 10a8 8 0 0 1 16 0M7 10a5 5 0 0 1 10 0" strokeWidth={1} opacity={0.45} />
      <path d="M9 10a3 3 0 0 1 6 0Z" fill="var(--icon-gold)" stroke="none" />
      <path d="M12 10.4c-.6 4.4-2.6 8.2-7.2 11.1h14.1c-1.5-4.9-6-7.3-6.9-11.1Z" fill="currentColor" opacity={0.14} stroke="none" />
      <path d="M2.9 10h15.4" />
      <circle cx="2.3" cy="10" r=".9" fill="currentColor" stroke="none" />
      <path d="M18.5 8.1a1.9 1.9 0 0 0 0 3.8Z" fill="currentColor" stroke="none" />
      <path d="M19 10h3" strokeWidth={2.4} />
      <path d="M12 10.4c-.6 4.4-2.6 8.2-7.2 11.1M12 10.4c.9 3.8 5.4 6.2 6.9 11.1" />
    </svg>
  );
}

export const TAB_ICONS: Record<'uebungen' | 'verlauf' | 'mehr', ReactNode> = {
  uebungen: <svg viewBox="0 0 24 24" {...S} aria-hidden="true"><path d="M3 12h18M6.5 8v8M17.5 8v8M4 9.5v5M20 9.5v5" /></svg>,
  verlauf: <svg viewBox="0 0 24 24" {...S} aria-hidden="true"><path d="M4 20V11M10 20V5M16 20v-7M2 20h20" /></svg>,
  mehr: (
    <svg viewBox="0 0 24 24" {...S} aria-hidden="true">
      <circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  ),
};

/** A figure with the muscle group marked. */
function Figure({ mark, all }: { mark?: ReactNode; all?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g stroke={all ? 'var(--hl)' : 'currentColor'} strokeWidth={all ? 2.2 : 1.5}>
        <circle cx="12" cy="4.2" r="2" />
        <path d="M8.5 8h7l-1 7h-5z" />
        <path d="M8.5 8.2L6 15M15.5 8.2L18 15" />
        <path d="M10 15l-.6 7M14 15l.6 7" />
      </g>
      {mark}
    </svg>
  );
}

export const GROUP_ICONS: Record<string, ReactNode> = {
  Alle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" />
    </svg>
  ),
  Beine: <Figure mark={<path d="M10 15l-.6 7M14 15l.6 7" stroke="var(--hl)" strokeWidth={3} />} />,
  Brust: <Figure mark={<path d="M9 8.6h6l-.4 2.8H9.4z" fill="var(--hl)" />} />,
  Rücken: <Figure mark={<path d="M8.9 8.6h6.2L13.4 14h-2.8z" fill="var(--hl)" />} />,
  Schultern: <Figure mark={<><circle cx="8.6" cy="8.5" r="2" fill="var(--hl)" /><circle cx="15.4" cy="8.5" r="2" fill="var(--hl)" /></>} />,
  Arme: <Figure mark={<path d="M8.5 8.2L6 15M15.5 8.2L18 15" stroke="var(--hl)" strokeWidth={3} />} />,
  Rumpf: <Figure mark={<path d="M9.5 11.4h5l-.45 3.4h-4.1z" fill="var(--hl)" />} />,
  Ganzkörper: <Figure all />,
  Ausdauer: (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z" stroke="currentColor" strokeWidth={1.5} />
      <path d="M5.5 12.5h3.2l1.6-3 2.2 6 1.5-3h4.5" stroke="var(--hl)" strokeWidth={2.2} />
    </svg>
  ),
  Eigene: (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth={1.5} />
      <path d="M12 8v8M8 12h8" stroke="var(--hl)" strokeWidth={2.4} />
    </svg>
  ),
};

/** The rest ring: the remaining part in gold. */
export function Ring({ size, frac, stroke }: { size: number; frac: number; stroke: number }) {
  const r = size / 2 - stroke;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--way)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--sun)" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - Math.max(0, Math.min(1, frac)))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    </svg>
  );
}
