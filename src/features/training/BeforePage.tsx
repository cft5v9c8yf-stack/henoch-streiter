import { Navigate, useNavigate } from 'react-router';
import { PRAYER_BEFORE, PRAYER_BEFORE_SOURCE } from '../../content/prayers';
import { ActionBar } from '../../ui/parts';
import { useTraining } from './useTraining';

/** Before the first set: the prayer, then the training. */
export function BeforePage() {
  const { t, change } = useTraining();
  const navigate = useNavigate();
  if (!t) return <Navigate to="/" replace />;
  const go = () => {
    change((x) => ({ ...x, begun: true }));
    navigate(t.exercises.length ? '/training/satz' : '/training?neu=1', { replace: true });
  };
  return (
    <>
      <div style={{ display: 'grid', gap: 14, paddingTop: 8 }}>
        <div className="eyebrow rub" style={{ textAlign: 'center' }}>Vor der Übung</div>
        <div style={{ display: 'grid', gap: 10, font: '400 17px/1.55 var(--serif)' }}>
          {PRAYER_BEFORE.map((p) => <p key={p}>{p}</p>)}
        </div>
        <p className="note" style={{ textAlign: 'center' }}>{PRAYER_BEFORE_SOURCE} · Abschaltbar unter Mehr → Vor der Übung.</p>
      </div>
      <ActionBar>
        <button type="button" className="btn big" onClick={go}>Beginnen</button>
      </ActionBar>
    </>
  );
}
