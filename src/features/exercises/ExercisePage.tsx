import { Link, useParams } from 'react-router';
import { useStore } from '../../data/store';
import { exerciseById, HOW, HOW_NOTE, TYPES } from '../../domain/exercises';
import { fmt, shortDate, valText } from '../../domain/format';

/** One exercise: how it goes, and every training with it. */
export function ExercisePage() {
  const { id = '' } = useParams();
  const { workouts, custom } = useStore();
  const ex = exerciseById(id, custom);
  const hist = workouts
    .filter((w) => w.sets.some((s) => s.ex === id))
    .map((w) => {
      const s = w.sets.filter((x) => x.ex === id);
      const top = s.reduce((a, b) => (b.kg > a.kg || (b.kg === a.kg && b.reps > a.reps) ? b : a));
      return { w, s, top };
    })
    .reverse();
  const heavy = ex.type === 'gew' && hist.some((h) => h.top.kg > 0)
    ? hist.reduce((a, b) => (b.top.kg > a.top.kg || (b.top.kg === a.top.kg && b.top.reps > a.top.reps) ? b : a))
    : null;
  return (
    <>
      <Link className="link" to="/uebungen">‹ Übungen</Link>
      <div>
        <div className="eyebrow">{ex.group} · {ex.gear}{ex.own ? ' · eigene' : ''}</div>
        <h1>{ex.name}</h1>
        <p className="sans small muted">{TYPES[ex.type]}</p>
      </div>
      {HOW[id] && (
        <div className="card">
          <div className="eyebrow">So geht’s</div>
          <ol className="sans small" style={{ margin: 0, paddingLeft: '1.2em', display: 'grid', gap: 4 }}>{HOW[id]!.map((h) => <li key={h}>{h}</li>)}</ol>
          <p className="note">{HOW_NOTE}</p>
        </div>
      )}
      {heavy && (
        <p className="sans small">Schwerster Satz: <span className="num">{fmt(heavy.top.kg)} kg × {heavy.top.reps}</span> <span className="muted">am {shortDate(new Date(heavy.w.start))}</span></p>
      )}
      <div className="card">
        <div className="eyebrow">Frühere Trainings</div>
        <div className="list">
          {hist.length ? hist.map((h) => (
            <div className="row sans" key={h.w.id}><span>{shortDate(new Date(h.w.start))}</span><span className="num">{h.s.length} × {valText(ex, h.top)}</span></div>
          )) : <p className="note">Noch kein Training mit dieser Übung.</p>}
        </div>
      </div>
    </>
  );
}
