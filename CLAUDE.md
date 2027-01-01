# CLAUDE.md – Dauerhafte Regeln für „Henoch Streiter"

Henoch Streiter ist die Ergänzung zu Henoch für das Krafttraining: eine eigene App, die Henochs Gestaltung,
Regeln und Technik teilt. Diese Regeln gelten für jede Zeile Code und jeden Text. Wenn eine Anforderung mit
ihnen kollidiert, halte an und frage. Die Nummern folgen Henochs `CLAUDE.md` (Repository `tagzeiten`).

## Leitsatz

- **Das Training steht im Fokus, die App unterstützt.** Andreas will die Lust an der App nie verlieren. Im
  Training zeigt der Bildschirm einen Satz und einen Knopf; nichts muss ausgefüllt werden, was die App selbst
  weiß (Vorwert vom letzten Mal, folgende Sätze übernehmen den Wert).

## Gesetz und Evangelium, Ordnung

2. **Gottes Wort steht vorn.** Auf „Heute“ steht der Leitvers (Sprüche 3,5–6) vor dem Training; vor der Übung das
   Gebet, danach der Dank. Den Wochenspruch zeigt die App auf ausdrücklichen Wunsch (01.01.2027) nicht mehr.
3. **Ein nicht erreichtes Ziel ist keine Sünde** und wird nie so behandelt. Ein ausgelassener Satz ist neutral.
18. **Gott, Familie (Haus), Gemeinde, Arbeit, ich.** Das Training gehört zu „ich“ und steht überall zuletzt.

## Keine Leistungsmechanik

4. **Keine Serien, Ketten, Abzeichen, Punkte, Ranglisten**, auch nicht dezent. Kein „Neuer Bestwert“; der
   schwerste Satz steht nur als Angabe bei der Übung. Fortschritt wird dokumentiert, nie bewertet.
   *Ausnahme auf ausdrücklichen Wunsch (01.12.2026):* Die Zusammenfassung am Ende des Trainings stellt jede Übung
   und das bewegte Gewicht untereinander: heute (grün, `--done`), letztes Mal (blau, `--then`) und den Schnitt der
   letzten vier Wochen, mit ↑ ↓ → zum letzten Mal. Die Farben kennzeichnen die Zeilen, nicht besser oder schlechter;
   kein Lob. Dazu die eigene Einschätzung „Energie heute“ 1–10, freiwillig und nur dokumentiert.
   *Ausnahme auf ausdrücklichen Wunsch (29.12.2026):* Unter Verlauf zeigt der Reiter „Woche“ Trainings, Zeit, Gewicht
   und Kilometer, dazu die vergangene Woche, den Schnitt und eine Linie der Wochen davor. Nur Zahlen, ohne Pfeile und ohne
   Lob; die laufende Woche steht nicht in der Linie, damit sie nie wie ein Rückgang aussieht.
5. **Kein Rot für Versäumtes.** Rot (`--rubric`) ist für Rubriken reserviert.
6. **Kein Rückstand.** Wer zwei Wochen aussetzt, bekommt zehn Prozent weniger vorgeschlagen, keinen Vorwurf.
7. **Erinnerungen nie mit Schuldgefühl**, nur an die Zeit.

## Privatsphäre

10. **Lokal zuerst.** Alles liegt nur auf dem Gerät (`localStorage` `henoch-streiter`). Keine Analytik, keine
    Tracker, keine Skripte von außen außer Schriften (die hier eingebaut sind).
11. **Export gehört dem Nutzer:** Sicherung als JSON, Export als Markdown, vollständiges Löschen.

## Texte

12. **Nur gemeinfreie Texte**, wortgetreu. *Ausnahme auf ausdrücklichen Wunsch (29.11.2026):* das
    Friedensgebet „Vor der Übung“ (Frankreich 1912); die Rechte der deutschen Fassung sind noch zu klären
    (`docs/backlog.md`).
- **Bibelworte** Wort für Wort gegen Luther 1912 (`src/app/streiter.test.ts` und `src/content/weeklyVerses.source.test.ts`, mit `LUT1912_DIR`).
- **Geistliche Texte schreibt Claude nicht.** Fehlt ein Text, steht ein Platzhalter `[TEXT VON ANDREAS: …]`.

## Sprache und Ton

15. Oberfläche Deutsch, Anrede **du**. Code, Bezeichner und Kommentare Englisch.
16. Nüchtern, warm, ohne Motivationsvokabular und ohne Emojis (`src/app/streiter.test.ts` prüft es).
17. Knöpfe sagen, was passiert („Satz abschließen“, „Training abschließen“).
19. Fürwörter für Gott in eigenen Texten groß; Zitate wie in der Quelle.

## Aufbau: die App ist die Vorschau (entschieden am 29.11.2026)

- **Eine Quelle:** `vorschau/henoch-streiter.html` ist die klickbare Vorschau, wie sie als Claude-Artefakt
  veröffentlicht ist (https://claude.ai/artifact/DogZVLhfK2ogNFuzvXJ6Jk). Die App entsteht daraus 1:1 mit
  `python3 scripts/uebernehmen.py` (schreibt `src/app/streiter.js`, `src/app/streiter.css`, `index.html`).
- **Nur dort ändern:** Änderungen kommen in `vorschau/henoch-streiter.html`, dann das Skript ausführen und beides
  committen; das Artefakt mit derselben Datei neu veröffentlichen. Die erzeugten Dateien nie von Hand ändern;
  die Prüfung auf GitHub schlägt fehl, wenn sie nicht zur Vorschau passen.
- **Was das Skript für die App ändert** (und sonst nichts): eigener Speicher, leer beginnen statt Beispieldaten,
  Version. Henochs Kirchenjahr mit den Wochensprüchen (`src/domain/`, `src/content/`) liegt noch da, aber ungenutzt.
- **Speicher:** `localStorage` unter `'henoch-streiter'` (Vorschau-Build: `'henoch-streiter-vorschau'`), mit
  `navigator.storage.persist()`. Sicherung als Datei im Format `app: 'henoch-streiter'`.
- **Gebaut** mit Vite und `vite-plugin-pwa` (offline, installierbar); Schriften eingebaut wie in Henoch.
- **Gestaltung: Henoch ist führend** (festgelegt am 29.11.2026). Schrift, Seitenkopf, Knöpfe, Auswahlkapsel,
  Schalter, Karten, Kachelgruppen, Wischen, Menü und Symbole folgen Henoch (`tagzeiten/src/styles/tokens.css`,
  `base.css`, `pages.css`, `fold.css`; `src/ui/TileGroup.tsx`, `useSwipeActions.ts`, `EntryMenu.tsx`, `FlowIcon.tsx`).
  Weicht Streiter ab, wird Streiter angepasst, nie Henoch. Eigenes nur im Training selbst (ein Satz, große Zahlen,
  ein etwas höherer Knopf unten).

## Arbeitsweise in Claude-Sitzungen

- **iPhone-Rahmen** (seit 12.12.2026): `docs/geraete/index.html` ist ein Rahmen (iPhone SE, 17, Air, 17 Pro Max) mit nachgebildeter Tastatur, hell oder dunkel; die App läuft darin als `app.html` und bekommt ihr Erscheinungsbild über `data-theme` am `<html>`. Andreas will beim Weiterarbeiten die App darin sehen. Darum nach jedem Neuveröffentlichen der Klickvorschau auch den Rahmen neu veröffentlichen: Artefakt https://claude.ai/artifact/RpzwCCXPgz1oMbcVWMWmFj (Slug `c90efd04-7dba-4cc8-98b1-56e402b084ee`), mit `docs/geraete/index.html` als `index.html` und `vorschau/henoch-streiter.html` als `app.html`. In einer neuen Sitzung vorher die Version mit `get_artifact` lesen.
- **Ablauf wie in Henoch:** gearbeitet wird auf einem Arbeitszweig; Neuerungen kommen auf `vorschau`, Andreas
  testet, Freigabe nach `docs/freigabe.md`, dann PR nach `main`, den Andreas zusammenführt.
- **Streiter läuft für sich** (entschieden am 29.11.2026): eigenes Repository, eigene Veröffentlichung, eigene
  Adresse; nichts davon geht über Henoch. Veröffentlicht wird nur von `main` über GitHub Pages dieses Repositorys
  (`.github/workflows/pages.yml`) unter https://streiter.henoch.app/ (seit 30.11.2026; vorher
  `cft5v9c8yf-stack.github.io/henoch-streiter/`). Die Vorschau (Zweig `vorschau`) liegt unter
  https://streiter.henoch.app/vorschau/, mit eigenem Namen und eigener Datenbank `henoch-streiter-vorschau`.
- **Nie umbenennen:** den Speicherschlüssel `'henoch-streiter'` und das Sicherungsformat `app: 'henoch-streiter'`.
  Sonst findet die App die Einträge und alte Sicherungen nicht mehr.
- **Übungs-Ids nie ändern:** Trainings verweisen auf sie.
- **Die App startet immer auf „Heute“** (oder in der Einrichtung beim ersten Start). Adressen laufen über `#…`;
  so braucht GitHub Pages keine Umleitungen.
- **Vor jedem Push:** `python3 scripts/uebernehmen.py`, `npx vitest run`, `npm run build` (prüft auch die Typen) und
  `BASE_PATH=/vorschau/ PREVIEW=1 npx vite build`. Schlägt etwas fehl, wird nicht gepusht.
- **Jede sichtbare Änderung bekommt eine Version:** `package.json` und `package-lock.json`; in der Vorschau die
  Nummer unter Mehr („Vorschau 0.x“). Commit-Titel auf Deutsch mit der Version in Klammern.
- **Konzept, Testberichte, Texte:** https://claude.ai/artifact/8RboT43LP7pki7Q9icpQi8
- **Kleine Diffs**, gutes, natürliches Deutsch.
