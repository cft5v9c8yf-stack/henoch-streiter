import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { chime } from '../../app/device';
import { useNow } from '../../app/hooks';
import { useStore } from '../../data/store';
import { todayKey } from '../../domain/dates';
import { exerciseById } from '../../domain/exercises';
import { clock, valText } from '../../domain/format';
import { current, endRest } from '../../domain/training';
import { verseOfDay } from '../../domain/weeklyVerse';
import { Ring, } from '../../ui/Icons';
import { ActionBar } from '../../ui/parts';
import { TopLine } from './TopLine';
import { useTraining } from './useTraining';

/** The rest: the clock runs down, then the next set comes by itself. */
export function RestPage() {
  const { custom, settings } = useStore();
  const { t, change } = useTraining();
  const navigate = useNavigate();
  const now = useNow(250);
  const left = t?.rest ? t.rest.until - now : 0;

  useEffect(() => {
    if (t?.rest && left <= 0) {
      if (settings.sound) chime();
      change(endRest);
      navigate('/training/satz', { replace: true });
    }
  }, [t, left, settings.sound, change, navigate]);

  if (!t) return <Navigate to="/" replace />;
  if (!t.rest) return <Navigate to="/training/satz" replace />;
  const rest = t.rest;
  const n = current(t);
  const nE = n ? t.exercises[n.e] : undefined;
  const nEx = nE ? exerciseById(nE.ex, custom) : null;
  const nS = nE && n ? nE.sets[n.s] : undefined;
  const v = verseOfDay(todayKey(new Date(now)));
  const adjust = (d: number) => change((x) => (x.rest ? { ...x, rest: { until: x.rest.until + d * 1000, total: Math.max(1000, x.rest.total + d * 1000) } } : x));

  return (
    <>
      <TopLine t={t} />
      <div className="center" style={{ display: 'grid', gap: 8 }}>
        <div className="eyebrow" style={{ marginTop: 8 }}>Pause</div>
        <div style={{ position: 'relative', width: '100%' }}>
          <span className="big-ring"><Ring size={260} frac={Math.max(0, left) / rest.total} stroke={10} /></span>
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center' }}>
            <div className="num" style={{ fontSize: 60, fontWeight: 600, lineHeight: 1 }}>{clock(left)}</div>
            <div className="sans muted">von {clock(rest.total)}</div>
          </div>
        </div>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn small ghost" onClick={() => adjust(-15)}>−15 s</button>
          <button type="button" className="btn small ghost" onClick={() => adjust(15)}>+15 s</button>
        </div>
        {nEx && nE && nS && n && (
          <div style={{ marginTop: 6 }}>
            <div className="eyebrow">Als Nächstes</div>
            <h2 style={{ marginTop: 4 }}>{nEx.name}</h2>
            <p className="sans">Satz {n.s + 1} von {nE.sets.length} · <span className="num">{valText(nEx, nS)}</span></p>
          </div>
        )}
        {v && (
          <div style={{ display: 'grid', gap: 6, maxWidth: '34ch', marginTop: 10 }}>
            <div className="eyebrow rub">{v.kind === 'feast' ? 'Spruch des Tages' : 'Wochenspruch'}</div>
            <p className="verse">{v.text}</p>
            <p className="sans muted small">{v.ref}</p>
          </div>
        )}
      </div>
      <ActionBar>
        <button type="button" className="btn big ghost" onClick={() => { change(endRest); navigate('/training/satz', { replace: true }); }}>Pause beenden</button>
      </ActionBar>
    </>
  );
}
