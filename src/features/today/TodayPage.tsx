import { useNavigate } from 'react-router';
import { primeAudio, keepAwake } from '../../app/device';
import { useStore } from '../../data/store';
import { MONTH_LONG, WEEKDAY_LONG, todayKey } from '../../domain/dates';
import { clock, hm, pl, shortDate } from '../../domain/format';
import { startTraining } from '../../domain/training';
import { verseOfDay } from '../../domain/weeklyVerse';
import { useNow } from '../../app/hooks';

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `t${Date.now()}${Math.random().toString(36).slice(2)}`);

/** Heute: the date, God's word first, then the training. */
export function TodayPage() {
  const { active, workouts, settings, setActive } = useStore();
  const navigate = useNavigate();
  const now = useNow(active ? 1000 : 60_000);
  const d = new Date(now);
  const v = verseOfDay(todayKey(d));
  const last = workouts.at(-1);
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();
  const week = workouts.filter((w) => w.start >= monday);
  const weekMin = week.reduce((t, w) => t + Math.max(1, Math.round((w.end - w.start) / 60000)), 0);

  const begin = () => {
    primeAudio();
    void keepAwake(true);
    setActive(startTraining(newId(), Date.now()));
    navigate(settings.before ? '/training/vor' : '/training?neu=1');
  };

  return (
    <>
      <div>
        <div className="eyebrow">{WEEKDAY_LONG[d.getDay()]}, {d.getDate()}. {MONTH_LONG[d.getMonth()]}</div>
        <h1>Heute</h1>
      </div>
      {v && (
        <div className="card">
          <div className="eyebrow">{v.kind === 'feast' ? 'Spruch des Tages' : 'Wochenspruch'}</div>
          <p className="verse">{v.text}</p>
          <p className="sans muted small">{v.ref}</p>
        </div>
      )}
      {active ? (
        <div className="card">
          <div className="eyebrow rub">Training läuft</div>
          <h2>{active.name}</h2>
          <p className="sans muted small">seit {hm(new Date(active.start))} · <span className="num">{clock(now - active.start)}</span></p>
          <button type="button" className="btn big" onClick={() => navigate('/training')}>Weiter</button>
        </div>
      ) : (
        <div className="card">
          <div className="eyebrow rub">Training</div>
          <h2>Freies Training</h2>
          <p className="note">Du wählst die Übungen nacheinander; jede beginnt mit den Werten vom letzten Mal.</p>
          <button type="button" className="btn big" onClick={begin}>Training beginnen</button>
          {last && (
            <p className="sans muted small">
              Zuletzt: {shortDate(new Date(last.start))} · {pl(new Set(last.sets.map((s) => s.ex)).size, 'Übung', 'Übungen')}
            </p>
          )}
        </div>
      )}
      {week.length > 0 && (
        <p className="sans small muted">Diese Woche: {pl(week.length, 'Training', 'Trainings')} · {weekMin} Min.</p>
      )}
    </>
  );
}
