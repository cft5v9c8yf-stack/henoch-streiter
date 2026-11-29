/** Small building blocks shared by the screens, with the classes worked out in the preview. */
import { useState, type ReactNode } from 'react';

export function Fold({ title, sum, children, flat, defaultOpen }: { title: string; sum?: string; children: ReactNode; flat?: boolean; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <details className={`fold${flat ? ' flat' : ''}`} open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary><span>{title}</span><span className="sum">{sum}</span></summary>
      {open && <div className="fold-body">{children}</div>}
    </details>
  );
}

export function Switch({ on, label, hint, onChange }: { on: boolean; label: string; hint: string; onChange: (v: boolean) => void }) {
  return (
    <button type="button" className="switch" role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span><span style={{ fontWeight: 600 }}>{label}</span><br /><span className="muted small">{hint}</span></span>
      <span className="k" />
    </button>
  );
}

/** − value + with a field to type in; the field keeps what is typed until it loses focus. */
export function Stepper({ label, value, step, onChange }: { label: string; value: number; step: number; onChange: (v: number) => void }) {
  const [text, setText] = useState<string | null>(null);
  const shown = text ?? String(value).replace('.', ',');
  const commit = (s: string) => {
    const v = parseFloat(s.replace(',', '.'));
    if (Number.isFinite(v)) onChange(Math.max(0, v));
    setText(null);
  };
  return (
    <div className="stepper">
      <button type="button" onClick={() => onChange(Math.max(0, Math.round((value - step) * 100) / 100))} aria-label={`${label} verringern`}>−</button>
      <label>
        <input inputMode="decimal" value={shown} aria-label={label} onChange={(e) => setText(e.target.value)} onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()} />
        <span>{label}</span>
      </label>
      <button type="button" onClick={() => onChange(Math.round((value + step) * 100) / 100)} aria-label={`${label} erhöhen`}>+</button>
    </div>
  );
}

/** The bar fixed at the bottom of the focus screens, with the one thing to do. */
export function ActionBar({ children }: { children: ReactNode }) {
  return <div className="actionbar"><div>{children}</div></div>;
}

export function Sheet({ label, onClose, tall, children }: { label: string; onClose: () => void; tall?: boolean; children: ReactNode }) {
  return (
    <div className="sheet" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label={label} className={tall ? 'tall' : undefined}>{children}</div>
    </div>
  );
}

/** Asks once more before something is deleted. */
export function Confirm({ text, yes, onYes, onNo }: { text: string; yes: string; onYes: () => void; onNo: () => void }) {
  return (
    <div className="confirm">
      <span>{text}</span>
      <button type="button" className="btn small ghost" onClick={onYes}>{yes}</button>
      <button type="button" className="btn small ghost" onClick={onNo}>Abbrechen</button>
    </div>
  );
}
