# Freigabe: wann eine Neuerung live geht

Wie in Henoch (`tagzeiten/docs/freigabe.md`): Neuerung auf `vorschau` → Andreas testet unter
https://cft5v9c8yf-stack.github.io/henoch-streiter/vorschau/ → Claude fragt die Parameter ab → PR `vorschau` → `main` mit der
ausgefüllten Liste → Andreas führt zusammen. Ein nicht erfüllter Parameter hält die Freigabe an.

## A. Automatisch

| # | Parameter | Erfüllt, wenn |
|---|-----------|---------------|
| A1 | Stand des Zweigs | Arbeitsverzeichnis sauber, `main` ist in `vorschau` enthalten |
| A2 | Version | höher als auf `main`, in `package.json` und `package-lock.json` gleich |
| A3 | Namen, die nie wechseln | Speicherschlüssel `'henoch-streiter'` und Sicherungsformat unverändert |
| A4 | Tests | `python3 scripts/uebernehmen.py` ändert nichts; `npx vitest run` mit `LUT1912_DIR` ohne Fehler |
| A5 | Bau der App | `npm run build` |
| A6 | Bau der Vorschau | `BASE_PATH=/henoch-streiter/vorschau/ PREVIEW=1 npx vite build` |
| A7 | Lauf auf GitHub | die Läufe „Prüfung“ und „Pages“ für diesen Stand sind grün |

## B. Von Andreas (Auswahlfragen mit `AskUserQuestion`, Antworten „Ja“ und „Nein“)

| # | Parameter | Frage |
|---|-----------|-------|
| B1 | Handy | In der Vorschau auf dem iPhone ausprobiert, sauber dargestellt? |
| B2 | Hell und dunkel | In beiden Darstellungen angesehen? |
| B3 | Ein Training | Ein ganzes Training von Heute bis zum Abschluss geht ohne Fehler durch? |
| B4 | Ton und Regeln | Texte stimmen: du, kein Motivationsvokabular, keine Leistungsmechanik? |
| B5 | Die Neuerung | Sie tut, was der Eintrag im Verlauf der Versionen sagt? |
| B6 | Freigabe | Soll die Neuerung jetzt live gehen? („Ja, live“ und „Nein, noch nicht“; zuletzt und allein) |
