# Henoch Streiter

Krafttraining zu [Henoch](https://mein.henoch.app/): ein Satz auf dem Bildschirm, die Pause mit Uhr, dann der
nächste Satz. Vor der Übung ein Gebet, danach der Dank, dazwischen der Wochenspruch. Alles bleibt auf dem Gerät.

„Leide mit als ein guter Streiter Jesu Christi.“ 2. Timotheus 2,3

## Entwickeln

```sh
npm install
npm run dev          # http://localhost:5173/streiter/
npx vitest run       # Tests
npm run build        # Typen und Bau nach dist/
```

Die Bibelworte prüft ein Test gegen Luther 1912 (CC0):

```sh
npm pack xmlbible-lut1912 && tar xzf xmlbible-lut1912-*.tgz
LUT1912_DIR=package/text npx vitest run src/content
```

Technik wie Henoch: React 18, Vite, `vite-plugin-pwa`, Dexie, Vitest. Regeln in `CLAUDE.md`, offene Punkte in
`docs/backlog.md`.
