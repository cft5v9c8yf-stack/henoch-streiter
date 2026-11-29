import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useStore } from '../../data/store';
import { EXERCISES } from '../../domain/exercises';
import { ExerciseList } from './ExerciseList';
import { OwnExerciseSheet } from './OwnExerciseSheet';

export function ExercisesPage() {
  const { custom } = useStore();
  const navigate = useNavigate();
  const [own, setOwn] = useState(false);
  return (
    <>
      <div className="head">
        <div><div className="eyebrow">{EXERCISES.length + custom.length} Übungen</div><h1>Übungen</h1></div>
        <button type="button" className="btn small ghost" onClick={() => setOwn(true)}>Eigene anlegen</button>
      </div>
      <ExerciseList onPick={(e) => navigate(`/uebungen/${encodeURIComponent(e.id)}`)} onNew={() => setOwn(true)} />
      {own && <OwnExerciseSheet onClose={() => setOwn(false)} />}
    </>
  );
}
