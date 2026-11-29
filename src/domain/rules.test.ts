/**
 * The rules in CLAUDE.md that can be checked in the source: no achievement vocabulary, no
 * motivational phrases, no emojis, no scripts from elsewhere, names that never change.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BACKUP_FORMAT } from './backup';

const root = fileURLToPath(new URL('../..', import.meta.url));
const src = join(root, 'src');

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(ts|tsx)$/.test(f) && !/\.test\.tsx?$/.test(f) ? [p] : [];
  });
}

/** String literals and JSX text, without comments. */
function uiText(path: string): string {
  return readFileSync(path, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

describe('rule 4 and 16: no achievement mechanics, no motivational vocabulary', () => {
  const FORBIDDEN = /streak|\bserie\b|punkte\b|abzeichen|badge|rangliste|level up|du schaffst|glückwunsch|super gemacht|weiter so|stark!|neuer rekord|bestleistung/i;
  it.each(files(src).map((f) => [f.slice(src.length + 1), f]))('%s', (_name, f) => {
    // "Keine Serien, keine Punkte" says what the app does not do; that may stand.
    const text = uiText(f).replace(/[Kk]eine (Serien|Punkte|Abzeichen)[^'"`<]*/g, '');
    expect(text.match(FORBIDDEN)?.[0] ?? null).toBeNull();
    expect(/\p{Extended_Pictographic}/u.test(text)).toBe(false);
  });
});

describe('rule 10: nothing loaded from elsewhere', () => {
  it('index.html has no outside scripts or styles', () => {
    const html = readFileSync(join(root, 'index.html'), 'utf8');
    expect(html).not.toMatch(/<script[^>]+src="https?:/);
    expect(html).not.toMatch(/<link[^>]+href="https?:/);
  });
});

describe('names that never change', () => {
  it('keeps the database and the backup format', () => {
    expect(readFileSync(join(src, 'data/db.ts'), 'utf8')).toContain("'henoch-streiter'");
    expect(BACKUP_FORMAT).toBe('henoch-streiter');
  });
});
