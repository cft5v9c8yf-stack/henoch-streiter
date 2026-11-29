import { useRef, useState } from 'react';
import { chime, primeAudio } from '../../app/device';
import { downloadText } from '../../app/files';
import { toast } from '../../app/hooks';
import { CHANGELOG } from '../../content/changelog';
import { MOTTO } from '../../content/prayers';
import { useStore } from '../../data/store';
import { BackupError, exportMarkdown, makeBackup, parseBackup } from '../../domain/backup';
import { todayKey } from '../../domain/dates';
import type { Theme } from '../../domain/model';
import { applyTheme } from '../../app/theme';
import { Confirm, Fold, Switch } from '../../ui/parts';

const THEMES: readonly [Theme, string][] = [['system', 'System'], ['light', 'Hell'], ['dark', 'Dunkel']];

export function SettingsPage() {
  const { settings, setSettings, workouts, custom, restore, clearAll } = useStore();
  const [ask, setAsk] = useState<'restore' | 'clear' | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const day = todayKey();

  const readFile = async (f: File | undefined) => {
    setErr('');
    if (!f) return;
    const text = await f.text();
    try {
      parseBackup(text);
      setPending(text);
      setAsk('restore');
    } catch (e) {
      setErr(e instanceof BackupError ? e.message : 'Die Datei ließ sich nicht lesen.');
    }
  };

  return (
    <>
      <div><div className="eyebrow">Mehr</div><h1>Mehr</h1></div>
      <div className="card" style={{ gap: 14 }}>
        <div className="eyebrow">Darstellung</div>
        <div className="seg" role="group" aria-label="Farbschema">
          {THEMES.map(([k, l]) => (
            <button type="button" key={k} aria-pressed={settings.theme === k} onClick={() => { applyTheme(k); setSettings({ theme: k }); }}>{l}</button>
          ))}
        </div>
        <p className="note">„System“ folgt der Einstellung deines Geräts.</p>
      </div>
      <div className="card" style={{ gap: 14 }}>
        <div className="eyebrow">Training</div>
        <Switch on={settings.before} label="Vor der Übung" hint="das Friedensgebet, bevor das Training beginnt" onChange={(v) => setSettings({ before: v })} />
        <Switch on={settings.sound} label="Ton am Ende der Pause" hint="zwei leise Töne; im Lautlos-Modus bleibt das iPhone still und kann aus dem Browser nicht vibrieren" onChange={(v) => setSettings({ sound: v })} />
        <button type="button" className="link" onClick={() => { primeAudio(); setTimeout(chime, 60); }}>Ton testen</button>
        <Switch on={settings.warmup} label="Aufwärmsätze" hint="vor schweren Langhantel-Übungen als Hinweis, ohne Eintrag" onChange={(v) => setSettings({ warmup: v })} />
      </div>
      <div className="card">
        <div className="eyebrow">Daten</div>
        <p className="note">Alles bleibt auf diesem Gerät. Kein Konto, keine Übertragung. Darum: ab und zu sichern.</p>
        <div className="cardrow">
          <button type="button" className="link" onClick={() => downloadText(`henoch-streiter-${day}.json`, makeBackup({ settings, workouts, custom }), 'application/json')}>Sicherung erstellen</button>
          <button type="button" className="link" onClick={() => file.current?.click()}>Sicherung einspielen</button>
          <button type="button" className="link" onClick={() => downloadText(`henoch-streiter-${day}.md`, exportMarkdown(workouts, custom), 'text/markdown')}>Als Markdown exportieren</button>
        </div>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => { void readFile(e.target.files?.[0]); e.target.value = ''; }} />
        {err && <p className="err" role="alert">{err}</p>}
        {ask === 'restore' && pending && (
          <Confirm text="Sicherung einspielen? Sie ersetzt alle Einträge auf diesem Gerät." yes="Einspielen"
            onYes={() => { const d = parseBackup(pending); void restore(d).then(() => { applyTheme(d.settings.theme); toast('Sicherung eingespielt'); }); setAsk(null); setPending(null); }}
            onNo={() => { setAsk(null); setPending(null); }} />
        )}
        {ask === 'clear'
          ? <Confirm text="Alle Trainings und eigenen Übungen löschen?" yes="Alles löschen" onYes={() => { void clearAll().then(() => toast('Alle Einträge gelöscht')); setAsk(null); }} onNo={() => setAsk(null)} />
          : <button type="button" className="link quiet" style={{ justifySelf: 'start' }} onClick={() => setAsk('clear')}>Alle Einträge löschen</button>}
      </div>
      <div className="card">
        <div className="eyebrow">Über Henoch Streiter</div>
        <p className="sans small">Version {__APP_VERSION__}{__PREVIEW__ ? ' · Vorschau' : ''} · Ergänzung zu Henoch für das Krafttraining. Keine Serien, keine Punkte, keine Abzeichen.</p>
        <p className="sans small muted">„{MOTTO.text}“ {MOTTO.ref}</p>
        <Fold title="Verlauf der Versionen" flat>
          {CHANGELOG.map((c) => (
            <div key={c.version} className="sans small" style={{ display: 'grid', gap: 4 }}>
              <b>{c.version} · {c.date}</b>
              <ul style={{ margin: 0, paddingLeft: '1.2em', display: 'grid', gap: 2 }}>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </Fold>
      </div>
    </>
  );
}
