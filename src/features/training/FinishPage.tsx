import { Link, Navigate, useNavigate } from 'react-router';
import { keepAwake } from '../../app/device';
import { toast, useNow } from '../../app/hooks';
import { THANKS } from '../../content/prayers';
import { useStore } from '../../data/store';
import { exerciseById } from '../../domain/exercises';
import { clock, fmt, hm, pl, valText } from '../../domain/format';
import { summarize } from '../../domain/stats';
import { doneSets } from '../../domain/training';
import { ActionBar, Fold } from '../../ui/parts';
import { useTraining } from './useTraining';

/** The end: what was done, the thanks, a note; then it is stored. */
export function FinishPage() {
  const { custom, finish } = useStore();
  const { t, change } = useTraining();
  const navigate = useNavigate();
  const now = useNow(30_000);
  if (!t) return <Navigate to="/" replace />;
  const sets = doneSets(t);
  const s = summarize(sets, t.start, now, custom);
  const open = t.exercises.some((E) => E.sets.some((x) => !x.done && !x.skipped));
  const used = t.exercises.filter((E) => E.sets.some((x) => x.done));
  const stat = (b: string, label: string) => <div><b>{b}</b><span className="sans muted small">{label}</span></div>;

  const save = () => {
    if (!finish(Date.now())) return;
    void keepAwake(false);
    toast('Training abgeschlossen');
    navigate('/', { replace: true });
  };

  return (
    <>
      <div className="topline">
        <span className="eyebrow">{t.name} · {hm(new Date(t.start))}–{hm(new Date(now))}</span>
        <Link className="link" to="/training">Übersicht</Link>
      </div>
      <h1>Abschluss</h1>
      <div className="card stats">
        {stat(String(s.minutes), 'Minuten')}
        {s.km && !s.kg ? <>{stat(fmt(s.km), 'km')}{stat(s.km ? clock((s.runMinutes * 60000) / s.km) : '–', 'Min. je km')}</>
          : s.reps && !s.kg ? <>{stat(String(s.sets), 'Sätze')}{stat(String(s.reps), 'Wiederholungen')}</>
          : <>{stat(String(s.sets), 'Sätze')}{stat(fmt(Math.round(s.kg)), 'kg bewegt')}</>}
      </div>
      {open && <p className="note">Einige Sätze sind noch offen. Sie werden nicht gespeichert.</p>}
      <div className="card" style={{ display: 'grid', gap: 10 }}>
        <div className="rubric">Dank</div>
        {THANKS.map((v) => <div key={v.ref}><p className="verse">{v.text}</p><p className="sans muted small">{v.ref}</p></div>)}
      </div>
      {used.length > 0 && (
        <Fold title="Was du gemacht hast" sum={`${pl(used.length, 'Übung', 'Übungen')} · ${pl(sets.length, 'Satz', 'Sätze')}`}>
          {used.map((E, i) => {
            const ex = exerciseById(E.ex, custom);
            return (
              <div className="crow" key={i}>
                <span>{ex.name}{E.sets[0]?.prev ? <><br /><span className="small muted">letztes Mal {E.sets[0].prev}</span></> : null}</span>
                <span className="num">{E.sets.filter((x) => x.done).map((x, j) => <span key={j}>{valText(ex, x)}<br /></span>)}</span>
              </div>
            );
          })}
        </Fold>
      )}
      <Fold title="Notiz" sum={t.note ? 'geschrieben' : 'was dich beschwert oder gefreut hat'}>
        <textarea aria-label="Was mich heute beschwert oder gefreut hat" placeholder="Was mich heute beschwert oder gefreut hat" value={t.note}
          onChange={(e) => change((x) => ({ ...x, note: e.target.value }))} />
      </Fold>
      <ActionBar>
        <button type="button" className="btn big" disabled={!sets.length} onClick={save}>Training abschließen</button>
      </ActionBar>
    </>
  );
}
