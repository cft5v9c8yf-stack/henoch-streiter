# Konzept: Apple Watch und Widgets

Stand 10.12.2026. Nur ein Konzept für den Fall, dass es Streiter als native iOS-App gibt; ob und wie die kommt,
ist nicht Teil davon. Eine Web-App kann am iPhone weder Widgets noch eine Uhr-App haben.

## Grundsätze

- **Das Training steht im Fokus.** Uhr und Widgets zeigen, was gerade dran ist, und sonst nichts.
- **Gottes Wort steht vorn**, das Training zuletzt (Regeln 2 und 18).
- **Nichts zählt mit** (Regel 4): kein „3 von 4 diese Woche“, kein „seit 5 Tagen nicht“, keine Ringe, kein Lob.
- **Lokal:** App, Widgets und Uhr teilen sich den Stand auf dem Gerät (App Group); iPhone und Uhr tauschen ihn
  direkt aus. Kein Server, kein Konto, keine Analytik.
- **Eine Quelle:** Die Web-App aus der Vorschau läuft in der nativen App unverändert; sie gibt nach jedem
  Speichern ihren Stand an die App weiter. Das iPhone hält den maßgeblichen Stand, die Uhr meldet ihre Sätze zurück.

## Apple Watch

```
┌────────────────────┐   ┌────────────────────┐
│ Kniebeuge      2/3 │   │ Pause         1:47 │
│                    │   │     (Ring läuft)   │
│     5 × 60 kg      │   │ Danach:            │
│                    │   │ Kniebeuge 3/3      │
│ [Satz abschließen] │   │ [Pause beenden]    │
└────────────────────┘   └────────────────────┘
```

- **Ein Satz, ein Knopf.** Der Vorwert vom letzten Mal steht schon da; mit der Krone ändert man Gewicht oder
  Wiederholungen. Folgende Sätze übernehmen den Wert. Ein ausgelassener Satz ist neutral.
- **Pausenende:** Die Uhr klopft ans Handgelenk, auch wenn das iPhone gesperrt oder lautlos ist.
- **Ablauf wie in der App:** vor der Übung das Gebet (mit der Krone lesbar), dann das Training, danach der Dank.
  Training beginnen geht an der Uhr oder am iPhone; das andere Gerät folgt.
- **Zusammenfassung** (heute, letztes Mal, Schnitt) nur am iPhone. An der Uhr nach dem Dank nur
  „Training abschließen“.
- **Keine Puls- oder Kalorienanzeige.** Damit die Uhr-App im Training wach bleibt, läuft eine Trainingssitzung
  von Apple Health; sie wird am Ende verworfen, außer der Schalter „In Health eintragen“ ist an (aus als Vorgabe).
- **Komplikation:** außerhalb des Trainings die Stelle des Wochenspruchs, im Training die laufende Pause.

## Widgets am iPhone

| Ort | Inhalt |
|---|---|
| Klein | Stelle des Wochenspruchs; darunter „Heute: Ganzkörper A“, „Sonntagsruhe“ oder „Kein Training geplant“ |
| Mittel | Wochenspruch im Wortlaut; darunter das Training des Tages mit „Training beginnen“ |
| Sperrbildschirm | „Do · Ganzkörper B“ oder die Stelle des Wochenspruchs |
| Live-Aktivität (Sperrbildschirm, Dynamic Island) | aktueller Satz, Pause mit Countdown (läuft bei gesperrtem iPhone weiter), Knopf „Satz abschließen“ |

- **Bibelworte nie gekürzt:** Passt der Vers nicht, steht nur die Stelle da. Text wie in der App
  (Luther 1912, aus Henochs Kirchenjahr).
- **Kein Körpergewicht** auf dem Sperrbildschirm oder in Widgets.
- **Kein Rot.** Ruhetag und „Kein Training geplant“ stehen neutral da.
- **Erinnerung ans Pausenende** als lokale Mitteilung, nur mit der Zeit („Pause vorbei: Kniebeuge 3/3“).

## Reihenfolge

1. Live-Aktivität und Mitteilung zum Pausenende (lösen die Punkte „Pausenende bei gesperrtem Bildschirm“ und
   „Ton im Lautlos-Modus“ aus `docs/backlog.md`).
2. Widgets für Home-Bildschirm und Sperrbildschirm.
3. Uhr-App.

## Offen, für Andreas

- Gebet auf der Uhr oder Training nur am iPhone beginnen?
- Trainings in Apple Health eintragen (dann zählen sie für Apples Aktivitätsringe)?
- Komplikation: Wochenspruch oder nächstes Training?
