import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { useNow } from '../../app/hooks';
import { useStore } from '../../data/store';
import { exerciseById, HOW, HOW_NOTE } from '../../domain/exercises';
import { amountLabel, amountStep, fmt, kgLabel, kgStep, showKg } from '../../domain/format';
import { beginSet, completeSet, current, liveMinutes, setValue, skipSet } from '../../domain/training';
import { warmups } from '../../domain/warmup';
import { ActionBar, Fold, Stepper } from '../../ui/parts';
import { TopLine } from './TopLine';
import { useTraining } from './useTraining';

/** One set, nothing else: the values to lift, and one button. */
export function SetPage() {
  const { custom, settings } = useStore();
  const { t, change } = useTraining();
  const navigate = useNavigate();
  const now = useNow();
  const c = t ? current(t) : null;
  const E = t && c ? t.exercises[c.e] : undefined;
  const ex = E ? exerciseById(E.ex, custom) : null;
  const s = E && c ? E.sets[c.s] : undefined;

  // Endurance counts its minutes from the moment the set is shown.
  useEffect(() => {
    if (t && c && ex?.type === 'min' && s && s.startedAt === undefined && !c.edit) change((x) => beginSet(x, c, Date.now()));
  }, [t, c, ex, s, change]);

  if (!t) return <Navigate to="/" replace />;
  if (t.rest && now < t.rest.until) return <Navigate to="/training/pause" replace />;
  // Nothing open any more: to the end if something was done, otherwise to the overview to add an exercise.
  if (!c || !E || !ex || !s) return <Navigate to={t.exercises.some((x) => x.sets.some((y) => y.done)) ? '/training/abschluss' : '/training'} replace />;

  const edit = !!c.edit;
  const amount = ex.type === 'min' && !edit ? liveMinutes(s, now) : s.reps;
  const first = c.s === 0 && !E.sets.some((x) => x.done);
  const warm = settings.warmup && first && !edit ? warmups(E.ex, s.kg) : [];
  const info = [s.prev ? `zuletzt ${s.prev}` : 'zum ersten Mal'].join(' · ');

  const done = () => {
    const next = completeSet(t, Date.now(), custom);
    change(() => next);
    if (edit) navigate('/training', { replace: true });
    else if (next.rest) navigate('/training/pause', { replace: true });
  };

  return (
    <>
      <TopLine t={t} />
      <div style={{ display: 'grid', gap: 4, marginTop: 8 }}>
        {edit ? <div className="eyebrow rub">Satz korrigieren</div> : <div className="eyebrow">Übung {c.e + 1} von {t.exercises.length} · {ex.gear}</div>}
        <h1 className="focus-name">{ex.name}</h1>
        {!(ex.type === 'min' && E.sets.length === 1) && (
          <>
            <p className="sans" style={{ fontSize: 18 }}>Satz {c.s + 1} von {E.sets.length}</p>
            <div className="setdots" aria-hidden="true">
              {E.sets.map((x, i) => <i key={i} className={i === c.s ? 'c' : x.done ? 'd' : x.skipped ? 'x' : ''} />)}
            </div>
          </>
        )}
      </div>
      <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
        {showKg(ex) && <Stepper label={kgLabel(ex)} value={s.kg} step={kgStep(ex)} onChange={(v) => change((x) => setValue(x, c, 'kg', v))} />}
        <Stepper label={amountLabel(ex)} value={amount} step={amountStep(ex)} onChange={(v) => change((x) => setValue(x, c, 'reps', v))} />
      </div>
      {ex.type === 'gew' && !s.kg && !edit && <p className="hint">Trag das Gewicht ein, mit dem du trainierst.</p>}
      {s.down && first && !edit && <p className="hint">Nach der Pause etwas leichter: zehn Prozent weniger als zuletzt</p>}
      {ex.type === 'min' && !edit && !s.manual && <p className="hint">Die Minuten laufen mit. Am Ende nur noch die Strecke eintragen.</p>}
      <p className="sans muted" style={{ textAlign: 'center' }}>{info.charAt(0).toUpperCase() + info.slice(1)}</p>
      {warm.length > 0 && (
        <div className="warm">
          <span className="eyebrow">Vorher aufwärmen</span>
          <span className="num">{warm.map((w) => `${fmt(w.kg)} kg × ${w.reps}`).join(' · ')}</span>
        </div>
      )}
      {HOW[E.ex] && (
        <Fold title="So geht’s">
          <ol className="sans small" style={{ margin: 0, paddingLeft: '1.2em', display: 'grid', gap: 4 }}>{HOW[E.ex]!.map((h) => <li key={h}>{h}</li>)}</ol>
          <p className="note">{HOW_NOTE}</p>
        </Fold>
      )}
      <ActionBar>
        {edit ? (
          <>
            <button type="button" className="btn big" onClick={done}>Änderung speichern</button>
            <button type="button" className="link quiet" onClick={() => { change((x) => ({ ...x, pin: null })); navigate('/training'); }}>Zurück zur Übersicht</button>
          </>
        ) : (
          <>
            <button type="button" className="btn big" onClick={done}>{ex.type === 'min' ? `${ex.name} abschließen` : 'Satz abschließen'}</button>
            <button type="button" className="link quiet" onClick={() => change(skipSet)}>
              {ex.type === 'min' ? 'Auslassen' : 'Satz auslassen'}
            </button>
          </>
        )}
      </ActionBar>
    </>
  );
}
