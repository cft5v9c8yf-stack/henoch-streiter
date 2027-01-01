/**
 * Checks on the app script (generated from the preview by scripts/uebernehmen.py): the exercise library, every
 * Bible word against Luther 1912, the rules in CLAUDE.md, and the names that never change.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('../..', import.meta.url));
const js = readFileSync(join(root, 'src/app/streiter.js'), 'utf8');
/** The script without comments: what can reach the screen. */
const code = js.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

const slug = (s: string) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

describe('exercise library', () => {
  const raw = /const RAW = `([\s\S]*?)`;/.exec(js)![1]!.trim().split('\n');
  const ids = raw.map((l) => { const [id, name] = l.split('|'); return id || slug(name!); });
  const how = /const HOW = (\{[\s\S]*?\n\});/.exec(js)![1]!;
  const HOW = new Function(`return ${how}`)() as Record<string, string[]>;

  it('has 179 exercises with unique ids', () => {
    expect(ids).toHaveLength(179);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every exercise a how-to of three steps', () => {
    for (const id of ids) expect(HOW[id], id).toHaveLength(3);
  });
});

describe('rule 4 and 16: no achievement mechanics, no motivational vocabulary, no emojis', () => {
  it('the app says none of it', () => {
    // "Keine Serien, keine Punkte, keine Abzeichen" says what the app does not do; that may stand.
    const text = code.replace(/[Kk]eine (Serien|Punkte|Abzeichen)[^'"`<]*/g, '');
    const FORBIDDEN = /streak|\bserie\b|punkte\b|abzeichen|badge|rangliste|level up|du schaffst|glückwunsch|super gemacht|weiter so|neuer rekord|bestleistung/i;
    expect(text.match(FORBIDDEN)?.[0] ?? null).toBeNull();
    expect(/\p{Extended_Pictographic}/u.test(text.replace(/[✓›‹↑↓↗↘→−×·…–—„“]/g, ''))).toBe(false);
  });
});

describe('rule 10: nothing loaded from elsewhere', () => {
  it('index.html and the script fetch nothing from outside', () => {
    const html = readFileSync(join(root, 'index.html'), 'utf8');
    expect(html).not.toMatch(/<script[^>]+src="https?:/);
    expect(html).not.toMatch(/<link[^>]+href="https?:/);
    expect(code).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon/);
  });
});

describe('names that never change', () => {
  it('keeps the storage key and the backup format', () => {
    expect(js).toContain("const KEY = __PREVIEW__ ? 'henoch-streiter-vorschau' : 'henoch-streiter';");
    expect(js).toContain("app: 'henoch-streiter'");
  });

  it('begins empty: no example data', () => {
    expect(js).toContain('workouts: [], weights: [],');
    expect(js).not.toContain('Beispieldaten neu laden');
    expect(js).not.toMatch(/seedRuns|seedWeights|samples\(|example: true/);
  });
});

const dir = process.env.LUT1912_DIR;
const available = !!dir && existsSync(dir);
if (process.env.CI && !available) throw new Error(`Luther 1912 source not found (LUT1912_DIR=${dir ?? ''})`);

describe.skipIf(!available)('Bible words against Luther 1912', () => {
  const books: Record<string, Record<string, Record<string, string>>> = {};
  if (available) {
    for (const f of readdirSync(dir!)) {
      const s = readFileSync(join(dir!, f), 'utf8');
      const name = /bsname="([^"]+)"/.exec(s)?.[1];
      if (!name) continue;
      books[name] = {};
      for (const [, c, body] of s.matchAll(/<CHAPTER cnumber="(\d+)">([\s\S]*?)<\/CHAPTER>/g)) {
        books[name][c!] = {};
        for (const [, v, t] of body!.matchAll(/<VERS vnumber="(\d+)">([\s\S]*?)<\/VERS>/g)) books[name][c!]![v!] = t!.replace(/<[^>]+>/g, '').trim();
      }
    }
  }
  // A quotation may close with a full stop where the verse runs on (Ps 103,2 ends with a colon).
  const quotes: [string, string, string, string][] = [
    ['Psalm 103,2', 'Ps', '103', '2'],
    ['Kolosser 3,17', 'Kol', '3', '17'],
    ['2. Timotheus 2,3', '2Tim', '2', '3'],
    ['Sprüche 3,5–6', 'Spr', '3', '5 6'],
    ['Psalm 147,10–11', 'Ps', '147', '10 11'],
    ['1. Timotheus 4,8', '1Tim', '4', '8'],
  ];
  it.each(quotes)('%s is verbatim', (ref, book, c, v) => {
    const source = v.split(' ').map((n) => books[book]![c]![n]!).join(' ');
    const quoted = new RegExp(`(?:t: '|„)([^'“]+)(?:', r: '|“[^<]*</p><p[^>]*>|“ )${ref.replace('.', '\\.')}`).exec(js)?.[1];
    expect(quoted, `${ref} not found in the app`).toBeTruthy();
    expect(source).toContain(quoted!.replace(/[.!]$/, ''));
  });
});
