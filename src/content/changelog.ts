/** The versions, newest first, in the words of the app (shown under Mehr). */
export const CHANGELOG: readonly { version: string; date: string; items: readonly string[] }[] = [
  {
    version: '0.1.1',
    date: '29.11.2026',
    items: ['Auf dem iPhone beginnt jede Seite unter der Statusleiste; Blätter reichen nicht mehr darunter.'],
  },
  {
    version: '0.1.0',
    date: '29.11.2026',
    items: [
      'Freies Training: Übungen nacheinander wählen, jede mit den Werten vom letzten Mal. Nach mehr als zwei Wochen Pause zehn Prozent leichter.',
      'Ein Satz auf dem Bildschirm, danach die Pause mit Uhr und leisem Ton, dann der nächste Satz von selbst.',
      'Vor der Übung das Friedensgebet, im Abschluss der Dank mit Psalm 103,2 und Kolosser 3,17. Auf Heute und in der Pause der Wochenspruch.',
      '102 Übungen mit Anleitung in drei Schritten, eigene Übungen, Aufwärmsätze als Hinweis.',
      'Verlauf nach Wochen, Sicherung als Datei, Export als Markdown.',
    ],
  },
];
