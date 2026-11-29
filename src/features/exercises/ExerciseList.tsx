import { useMemo, useState } from 'react';
import { useStore } from '../../data/store';
import { EXERCISES, GROUPS, type Exercise } from '../../domain/exercises';
import { GROUP_ICONS } from '../../ui/Icons';

const TILES = ['Alle', ...GROUPS, 'Eigene'] as const;

/** Recently used first, then by muscle group; tiles and search narrow it down. */
export function ExerciseList({ onPick, inUse, onNew }: { onPick: (e: Exercise) => void; inUse?: ReadonlySet<string>; onNew: () => void }) {
  const { custom, workouts } = useStore();
  const [group, setGroup] = useState<(typeof TILES)[number]>('Alle');
  const [q, setQ] = useState('');
  const all = useMemo(() => [...EXERCISES, ...custom], [custom]);
  const recent = useMemo(() => {
    const out: string[] = [];
    for (let i = workouts.length - 1; i >= 0 && out.length < 5; i--)
      for (const s of workouts[i]!.sets) if (!out.includes(s.ex) && out.length < 5) out.push(s.ex);
    return out.map((id) => all.find((e) => e.id === id)).filter((e): e is Exercise => !!e);
  }, [workouts, all]);

  const query = q.trim().toLowerCase();
  let list = group === 'Eigene' ? all.filter((e) => e.own) : group === 'Alle' ? all : all.filter((e) => e.group === group);
  if (query) list = list.filter((e) => e.name.toLowerCase().includes(query) || e.group.toLowerCase().includes(query) || e.gear.toLowerCase().includes(query));
  list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'de'));

  const rows = (l: readonly Exercise[]) => (
    <div className="exlist">
      {l.map((e) => (
        <button type="button" key={e.id} className="exrow" onClick={() => onPick(e)}>
          <span>{e.name}</span>
          <span className="g">{inUse?.has(e.id) && <span className="in">schon dabei · </span>}{e.gear}{e.own ? ' · eigene' : ''}</span>
        </button>
      ))}
    </div>
  );

  let body;
  if (group === 'Alle' && !query) {
    body = (
      <>
        {recent.length > 0 && <><div className="sec">Zuletzt verwendet</div>{rows(recent)}</>}
        {[...GROUPS, 'Sonstiges'].map((g) => {
          const l = list.filter((e) => e.group === g);
          return l.length ? <div key={g}><div className="sec">{g}</div>{rows(l)}</div> : null;
        })}
      </>
    );
  } else if (list.length) {
    body = <><div className="sec">{group === 'Alle' ? 'Gefunden' : group} · {list.length} {list.length === 1 ? 'Übung' : 'Übungen'}</div>{rows(list)}</>;
  } else {
    body = <p className="note" style={{ marginTop: 12 }}>{group === 'Eigene' && !query ? 'Noch keine eigenen Übungen.' : 'Keine Übung gefunden.'}</p>;
  }

  return (
    <>
      <input type="search" placeholder="Suchen" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Übungen durchsuchen" />
      <div className="gtiles" role="group" aria-label="Nach Muskelgruppe filtern">
        {TILES.map((g) => (
          <button type="button" key={g} className="gtile" aria-pressed={group === g} onClick={() => setGroup(g)}>
            <span className="ic">{GROUP_ICONS[g]}</span>{g}
          </button>
        ))}
      </div>
      <div className="scroll" style={{ display: 'grid', gap: 4 }}>
        {body}
        <button type="button" className="exrow add" onClick={onNew}>+ Eigene Übung anlegen</button>
      </div>
    </>
  );
}
