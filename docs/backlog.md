# Backlog

Stand 29.11.2026, Version 0.2.0: Die App ist die Vorschau 0.17, 1:1 (Einrichtung, Heute mit Wochenspruch, Gewicht
und Zielen, Pläne mit Tagen und Sonntagsruhe, Supersätze und Zirkel, Fokus-Training mit Pause, Aufwärmsätzen und
Anleitungen, Verlauf mit Kurven, Schablonen für Trainingspartner, Kalender, Scheibenrechner, Sicherung als Datei).

## Offen

- [ ] **Brücke zu Henoch:** Streiter und Henoch liegen auf verschiedenen Adressen und sehen die Daten des
      anderen nicht. Möglich wäre ein Knopf nach dem Training, der Henoch mit dem Tag öffnet
      (z. B. `mein.henoch.app/?bewegung=2026-11-29`), und Henoch hakt „Bewegung“ ab; das wäre eine Änderung in
      Henoch und geht dort über dessen Vorschau. Bis dahin sagt die App „folgt in einer späteren Version“.
- [ ] **Rechte der deutschen Fassung des Friedensgebets:** Übersetzer unbekannt; Andreas sieht im Gesangbuch
      nach (Regionalteil Bayern/Thüringen), welche Quelle angegeben ist.
- [ ] **Ton am iPhone im Lautlos-Modus:** bleibt still, kein Vibrieren aus dem Browser (getestet 29.11.2026).
      Ein Ausweg hielte vermutlich andere Musik an; nur als Schalter und nach einem Test mit Andreas.
- [ ] **Import aus Strong** (CSV; Format an einer echten Datei prüfen).
- [ ] **Uhr für Übungen auf Zeit** (Unterarmstütz): Im Nachttest vom 29.11.2026 aufgefallen, dass man die
      45 Sekunden selbst zählen muss. Vorschlag: Ein Tippen startet die Sekunden, das Ende meldet sich wie die Pause.
- [ ] **Pausenende bei gesperrtem Bildschirm:** Das iPhone hält die Web-App im Hintergrund an; das Pausenende
      meldet sich erst beim Entsperren (dann steht sofort der nächste Satz da). Ein Hinweis zur Bildschirmsperre
      oder eine Kalender-Erinnerung je Pause wären denkbar; erst mit Andreas besprechen.
- [ ] Später vielleicht eine eigene Adresse (etwa `streiter.henoch.app`): DNS-Eintrag, `public/CNAME`,
      `BASE_PATH: /` in `pages.yml`. Der Speicher hängt an der Adresse: vorher sichern, danach einspielen.
