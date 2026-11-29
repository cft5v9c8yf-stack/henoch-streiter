import { useState } from 'react';
import { useStore } from '../../data/store';
import { exerciseById } from '../../domain/exercises';
import { fmt, pl, shortDate, valText } from '../../domain/format';
import { isoWeek } from '../../domain/stats';
import { Confirm } from '../../ui/parts';

/** Every training, by week, newest first. Tapping one shows its sets. */
export function HistoryPage() {
  const { workouts, custom, deleteWorkout } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const [ask, setAsk] = useState<string | null>(null);
  const weeks = new Map<string, { n: number; list: typeof workouts }>();
  for (const w of [...workouts].sort((a, b) => b.start - a.start)) {
    const d = new Date(w.start);
    const k = `${d.getFullYear()}-${isoWeek(d)}`;
    if (!weeks.has(k)) weeks.set(k, { n: isoWeek(d), list: [] });
    weeks.get(k)!.list.push(w);
  }
  return (
    <>
      <div><div className="eyebrow">Verlauf</div><h1>Verlauf</h1></div>
      {!workouts.length && <p className="note">Noch keine Trainings. Das erste beginnst du unter Heute.</p>}
      {[...weeks.entries()].map(([k, g]) => (
        <div key={k} style={{ display: 'grid', gap: 8 }}>
          <div className="eyebrow" style={{ marginTop: 6 }}>Woche {g.n}</div>
          <div className="card"><div className="list">
            {g.list.map((w) => {
              const km = w.sets.reduce((t, x) => t + (exerciseById(x.ex, custom).type === 'min' ? x.kg : 0), 0);
              const allRun = w.sets.every((x) => exerciseById(x.ex, custom).type === 'min');
              const isOpen = open === w.id;
              return (
                <div key={w.id}>
                  <button type="button" className="item" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : w.id)}>
                    <span>{shortDate(new Date(w.start))}<br /><span className="muted small">{w.name} · {Math.max(1, Math.round((w.end - w.start) / 60000))} Min. · {allRun && km ? `${fmt(km)} km` : pl(w.sets.length, 'Satz', 'Sätze')}</span></span>
                  </button>
                  {isOpen && (
                    <div className="sans small" style={{ display: 'grid', gap: 4, padding: '8px 0 4px' }}>
                      {[...new Set(w.sets.map((s) => s.ex))].map((id) => {
                        const ex = exerciseById(id, custom);
                        return (
                          <div className="row" style={{ alignItems: 'flex-start' }} key={id}>
                            <span>{ex.name}</span>
                            <span className="num muted" style={{ textAlign: 'right' }}>{w.sets.filter((x) => x.ex === id).map((x, i) => <span key={i}>{valText(ex, x)}<br /></span>)}</span>
                          </div>
                        );
                      })}
                      {w.note && <p className="muted" style={{ fontFamily: 'var(--serif)', marginTop: 4 }}>{w.note}</p>}
                      {ask === w.id
                        ? <Confirm text="Dieses Training löschen?" yes="Löschen" onYes={() => { deleteWorkout(w.id); setAsk(null); }} onNo={() => setAsk(null)} />
                        : <button type="button" className="link quiet" style={{ justifySelf: 'start' }} onClick={() => setAsk(w.id)}>Training löschen</button>}
                    </div>
                  )}
                </div>
              );
            })}
          </div></div>
        </div>
      ))}
    </>
  );
}
