# Henoch Streiter

Krafttraining zu [Henoch](https://mein.henoch.app/), als eigene App: ein Satz auf dem Bildschirm, die Pause mit Uhr, dann der
nächste Satz. Vor der Übung ein Gebet, danach der Dank, dazwischen der Wochenspruch. Alles bleibt auf dem Gerät.

„Leide mit als ein guter Streiter Jesu Christi.“ 2. Timotheus 2,3

## Aufbau

Die App ist die klickbare Vorschau: `vorschau/henoch-streiter.html` ist die einzige Quelle, `scripts/uebernehmen.py`
macht daraus `src/app/` und `index.html`. Nur die Vorschau ändern, dann das Skript ausführen.

## Entwickeln

```sh
npm install
python3 scripts/uebernehmen.py   # App aus der Vorschau erzeugen
npm run dev          # http://localhost:5173/
npx vitest run       # Tests
npm run build        # Typen und Bau nach dist/
```

Die Bibelworte prüft ein Test gegen Luther 1912 (CC0):

```sh
npm pack xmlbible-lut1912 && tar xzf xmlbible-lut1912-*.tgz
LUT1912_DIR=package/text npx vitest run src/content
```

Veröffentlicht unter https://streiter.henoch.app/ (nur von `main`), die Vorschau vom Zweig `vorschau` unter
https://streiter.henoch.app/vorschau/. Einrichtung: Settings → Pages → Source **GitHub Actions**, Custom domain
`streiter.henoch.app` (bei IONOS: CNAME `streiter` → `cft5v9c8yf-stack.github.io`).

Technik: Vite, `vite-plugin-pwa`, Vitest; Schriften und Wochensprüche wie in Henoch. Regeln in `CLAUDE.md`, offene Punkte in
`docs/backlog.md`.
