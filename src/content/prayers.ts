/**
 * The spiritual texts of the training. Claude writes none of them (CLAUDE.md); each was chosen by Andreas.
 * Bible words are verbatim Luther 1912 (checked in content/scripture.source.test.ts).
 */

/**
 * Before the first set: the peace prayer, chosen by Andreas on 29.11.2026, his wording; only the
 * misreadings of the scan corrected. Exception to rule 12 on explicit request (French, 1912, author
 * unknown, often attributed to Francis of Assisi). The rights of the German version are still open
 * (docs/backlog.md).
 */
export const PRAYER_BEFORE: readonly string[] = [
  'Herr, mache mich zum Werkzeug deines Friedens, daß ich Liebe übe da, wo man sich haßt; daß ich verzeihe da, wo man sich beleidigt; daß ich verbinde da, wo Streit ist;',
  'daß ich Hoffnung erwecke da, wo Verzweiflung quält; daß ich ein Licht anzünde, wo die Finsternis regiert; daß ich Freude bringe, wo der Kummer wohnt.',
  'Ach Herr, laß du mich trachten, nicht daß ich getröstet werde, sondern daß ich tröste; nicht daß ich verstanden werde, sondern daß ich verstehe; nicht daß ich geliebt werde, sondern daß ich liebe.',
  'Denn wer da hingibt, der empfängt; wer sich selbst vergißt, der findet; wer verzeiht, dem wird verziehen; und wer da stirbt, der erwacht zum ewigen Leben.',
  'Amen.',
];
export const PRAYER_BEFORE_SOURCE = 'Friedensgebet, Frankreich 1912';

export interface Scripture {
  text: string;
  /** As shown: "Psalm 103,2". */
  ref: string;
  /** For the check against the source: "Ps 103,2". */
  source: string;
}

/**
 * After the training: chosen by Andreas on 29.11.2026. Psalm 103,2 ends with a colon in the Bible
 * (verse 3 follows); here it closes with a full stop.
 */
export const THANKS: readonly Scripture[] = [
  { text: 'Lobe den HERRN, meine Seele, und vergiß nicht, was er dir Gutes getan hat.', ref: 'Psalm 103,2', source: 'Ps 103,2' },
  {
    text: 'Und alles, was ihr tut mit Worten oder mit Werken, das tut alles in dem Namen des HERRN Jesu, und danket Gott und dem Vater durch ihn.',
    ref: 'Kolosser 3,17',
    source: 'Kol 3,17',
  },
];

/** The name's verse, under "Mehr". */
export const MOTTO: Scripture = { text: 'Leide mit als ein guter Streiter Jesu Christi.', ref: '2. Timotheus 2,3', source: '2Tim 2,3' };
