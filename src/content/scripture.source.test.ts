/**
 * Every Bible word in the app against Luther 1912 (Zefania XML, CC0, npm package "xmlbible-lut1912").
 * Runs when the source is present, and must on the build server:
 *
 *   npm pack xmlbible-lut1912 && tar xzf xmlbible-lut1912-*.tgz
 *   LUT1912_DIR=package/text npx vitest run src/content/scripture.source.test.ts
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOTTO, THANKS } from './prayers';
import { CORRECTIONS, FEAST_VERSES, WEEKLY_VERSES } from './weeklyVerses';

const dir = process.env.LUT1912_DIR;
const available = !!dir && existsSync(dir);
if (process.env.CI && !available) throw new Error(`Luther 1912 source not found (LUT1912_DIR=${dir ?? ''})`);

function loadBible(path: string): Record<string, Record<string, Record<string, string>>> {
  const books: Record<string, Record<string, Record<string, string>>> = {};
  for (const f of readdirSync(path)) {
    const s = readFileSync(join(path, f), 'utf8');
    const name = /bsname="([^"]+)"/.exec(s)?.[1];
    if (!name) continue;
    const chapters: Record<string, Record<string, string>> = {};
    for (const [, c, body] of s.matchAll(/<CHAPTER cnumber="(\d+)">([\s\S]*?)<\/CHAPTER>/g)) {
      const verses: Record<string, string> = {};
      for (const [, v, t] of body!.matchAll(/<VERS vnumber="(\d+)">([\s\S]*?)<\/VERS>/g)) {
        verses[v!] = t!.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').trim();
      }
      chapters[c!] = verses;
    }
    books[name] = chapters;
  }
  return books;
}

describe.skipIf(!available)('Bible words against Luther 1912', () => {
  const books = available ? loadBible(dir!) : {};
  const text = (source: string) => {
    const [book, cv] = source.split(' ') as [string, string];
    const [chapter, vs] = cv.split(',') as [string, string];
    let t = vs.split('.').map((n) => books[book]?.[chapter]?.[n] ?? '').join(' ');
    for (const c of CORRECTIONS) if (c.source.split(',')[0] === `${book} ${chapter}`) t = t.replace(c.from, c.to);
    return t;
  };

  it.each(Object.entries({ ...WEEKLY_VERSES, ...FEAST_VERSES }))('weekly verse %s is verbatim', (_key, verse) => {
    const t = text(verse.source);
    expect(t, `source ${verse.source} not found`).not.toBe('');
    for (const part of verse.parts) {
      const variants = [part, part[0]!.toUpperCase() + part.slice(1), part[0]!.toLowerCase() + part.slice(1)];
      expect(variants.some((p) => t.includes(p)), part).toBe(true);
    }
  });

  // A quotation may close with a full stop where the verse runs on (Ps 103,2 ends with a colon).
  it.each([...THANKS, MOTTO].map((s) => [s.ref, s] as const))('%s is verbatim', (_ref, s) => {
    const t = text(s.source);
    expect(t, `source ${s.source} not found`).not.toBe('');
    expect(t).toContain(s.text.replace(/[.!]$/, ''));
  });
});
