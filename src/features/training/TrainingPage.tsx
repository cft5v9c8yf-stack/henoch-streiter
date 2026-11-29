import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import { keepAwake } from '../../app/device';
import { toast, useNow } from '../../app/hooks';
import { useStore } from '../../data/store';
import { exerciseById, type Exercise } from '../../domain/exercises';
import { clock, hm, valText } from '../../domain/format';
import { addExercise, addSet, current, pinSet, removeExercise } from '../../domain/training';
import { ExerciseList } from '../exercises/ExerciseList';
import { OwnExerciseSheet } from '../exercises/OwnExerciseSheet';
import { Confirm, Sheet } from '../../ui/parts';
import { useTraining } from './useTraining';

/** The overview of the running training: every exercise with its sets, to choose, correct or add. */
export function TrainingPage() {
  const { workouts, custom, setActive } = useStore();
  const { t, change } = useTraining();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [picker, setPicker] = useState(params.has('neu'));
  const [own, setOwn] = useState(false);
  const [ask, setAsk] = useState<string | null>(null);
  const now = useNow();
  if (!t) return <Navigate to="/" replace />;

  const c = current(t);
  const anyDone = t.exercises.some((E) => E.sets.some((s) => s.done));
  const inUse = new Set(t.exercises.map((E) => E.ex));
  const closePicker = () => {
    setPicker(false);
    if (params.has('neu')) setParams({}, { replace: true });
  };
  const pick = (e: Exercise) => {
    const hadOpen = !!c;
    const next = addExercise(t, e.id, { workouts, own: custom, now: Date.now() });
    change(() => next);
    closePicker();
    if (!hadOpen) navigate('/training/satz');
    else toast(`${e.name} hinzugefügt`);
  };
  const discard = () => {
    setActive(null);
    void keepAwake(false);
    navigate('/', { replace: true });
  };

  return (
    <>
      <div>
        <div className="eyebrow">{t.name} · {hm(new Date(t.start))} · <span className="num">{clock(now - t.start)}</span></div>
        <h1>Übersicht</h1>
      </div>
      {t.rest && now < t.rest.until && (
        <button type="button" className="btn ghost" onClick={() => navigate('/training/pause')}>Pause läuft · {clock(t.rest.until - now)}</button>
      )}
      {c && !(t.rest && now < t.rest.until) && (
        <button type="button" className="btn big" onClick={() => navigate('/training/satz')}>{anyDone ? 'Weiter mit dem nächsten Satz' : 'Mit dem ersten Satz beginnen'}</button>
      )}
      {t.exercises.map((E, ei) => {
        const ex = exerciseById(E.ex, custom);
        const started = E.sets.some((s) => s.done);
        return (
          <div className="card" key={`${E.ex}-${ei}`}>
            <div className="row"><h2>{ex.name}</h2><span className="sans muted small">{ex.gear}</span></div>
            <div style={{ display: 'grid', gap: 4 }}>
              {E.sets.map((s, si) => {
                const isC = c?.e === ei && c.s === si;
                return (
                  <button type="button" key={si} className={`srow${s.done ? ' d' : ''}${s.skipped ? ' x' : ''}${isC ? ' c' : ''}`}
                    onClick={() => { change((x) => pinSet(x, { e: ei, s: si })); navigate('/training/satz'); }}>
                    <span className="num muted">{si + 1}</span>
                    <span className="num">{valText(ex, s)}</span>
                    <span className="small muted">{s.done ? 'erledigt' : s.skipped ? 'ausgelassen' : isC ? 'jetzt' : ''}</span>
                  </button>
                );
              })}
            </div>
            <div className="cardrow">
              <button type="button" className="link" onClick={() => change((x) => addSet(x, ei))}>+ Satz</button>
              {!started && (ask === `rm${ei}`
                ? <Confirm text="Übung entfernen?" yes="Entfernen" onYes={() => { change((x) => removeExercise(x, ei)); setAsk(null); }} onNo={() => setAsk(null)} />
                : <button type="button" className="link quiet" onClick={() => setAsk(`rm${ei}`)}>Entfernen</button>)}
            </div>
          </div>
        );
      })}
      {!t.exercises.length && <p className="note">Noch keine Übung. Füge die erste hinzu.</p>}
      <button type="button" className="btn ghost" onClick={() => setPicker(true)}>Übung hinzufügen</button>
      <p className="note">Tippe auf einen offenen Satz, um ihn als Nächstes zu machen, oder auf einen erledigten, um ihn zu korrigieren.</p>
      {anyDone && <button type="button" className="btn ghost" onClick={() => navigate('/training/abschluss')}>Training jetzt abschließen</button>}
      {ask === 'discard'
        ? <Confirm text={anyDone ? 'Training verwerfen? Die erledigten Sätze werden nicht gespeichert.' : 'Training verwerfen?'} yes="Verwerfen" onYes={discard} onNo={() => setAsk(null)} />
        : <button type="button" className="link quiet" onClick={() => setAsk('discard')}>Training verwerfen</button>}
      {picker && !own && (
        <Sheet label="Übung hinzufügen" onClose={closePicker} tall>
          <div className="row"><h2>Übung hinzufügen</h2><button type="button" className="link" onClick={closePicker}>Schließen</button></div>
          <ExerciseList onPick={pick} inUse={inUse} onNew={() => setOwn(true)} />
        </Sheet>
      )}
      {own && <OwnExerciseSheet onClose={() => setOwn(false)} onCreated={pick} />}
    </>
  );
}
