import { Link } from 'react-router';
import { useNow } from '../../app/hooks';
import { clock } from '../../domain/format';
import type { ActiveTraining } from '../../domain/model';
import { progress } from '../../domain/training';

/** Name, the way to the overview, and how far the training has come. */
export function TopLine({ t }: { t: ActiveTraining }) {
  const now = useNow();
  const p = progress(t);
  return (
    <>
      <div className="topline">
        <span className="eyebrow ell">{t.name}</span>
        <Link className="link" to="/training">Übersicht</Link>
      </div>
      <div className="prow">
        <div className="progress" aria-hidden="true"><i style={{ width: `${p.total ? Math.round((p.done / p.total) * 100) : 0}%` }} /></div>
        <span aria-label="Trainingszeit">{clock(now - t.start)}</span>
      </div>
    </>
  );
}
