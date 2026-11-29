import { useState } from 'react';
import { useStore } from '../../data/store';
import { EXERCISES, GEARS, GROUPS, TYPES, slug, type ExType, type Exercise, type Group } from '../../domain/exercises';
import { Sheet } from '../../ui/parts';

/** A new exercise of one's own: name, muscle group, equipment, and what is recorded. */
export function OwnExerciseSheet({ onClose, onCreated }: { onClose: () => void; onCreated?: (e: Exercise) => void }) {
  const { custom, addCustom } = useStore();
  const [name, setName] = useState('');
  const [group, setGroup] = useState<Group>('Beine');
  const [gear, setGear] = useState<string>('Kurzhanteln');
  const [type, setType] = useState<ExType>('gew');
  const [err, setErr] = useState('');
  const create = () => {
    const n = name.trim();
    if (!n) return setErr('Gib der Übung einen Namen.');
    if ([...EXERCISES, ...custom].some((e) => e.name.toLowerCase() === n.toLowerCase())) return setErr('Eine Übung mit diesem Namen gibt es schon.');
    let id = `eigen-${slug(n) || 'uebung'}`;
    while (custom.some((c) => c.id === id)) id += '-2';
    const ex = { id, name: n, group, gear, type, own: true as const, updatedAt: Date.now() };
    addCustom(ex);
    onCreated?.(ex);
    onClose();
  };
  return (
    <Sheet label="Eigene Übung anlegen" onClose={onClose}>
      <div className="row"><h2>Eigene Übung</h2><button type="button" className="link" onClick={onClose}>Abbrechen</button></div>
      <div className="form">
        <label>Name<input className="field" value={name} onChange={(e) => { setName(e.target.value); setErr(''); }} placeholder="z. B. Kniebeuge mit Pause" autoComplete="off" autoFocus /></label>
        <label>Muskelgruppe<select value={group} onChange={(e) => setGroup(e.target.value as Group)}>{[...GROUPS, 'Sonstiges'].map((g) => <option key={g}>{g}</option>)}</select></label>
        <label>Gerät<select value={gear} onChange={(e) => setGear(e.target.value)}>{GEARS.map((g) => <option key={g}>{g}</option>)}</select></label>
        <label>Was wird erfasst?<select value={type} onChange={(e) => setType(e.target.value as ExType)}>{Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <p className="err" role="alert">{err}</p>
        <button type="button" className="btn" onClick={create}>Übung anlegen</button>
      </div>
    </Sheet>
  );
}
