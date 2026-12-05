import { describe, expect, it } from 'vitest';
import { DICTIONARY, CATEGORIES, searchDictionary } from '../src/content/dictionary';
import { harmonyOf } from '../src/hungarian/harmony';

describe('dictionary', () => {
  it('parses and has a substantial number of entries', () => {
    expect(DICTIONARY.length).toBeGreaterThan(900);
  });

  it('uses only known categories', () => {
    const ids = new Set(CATEGORIES.map((c) => c.id));
    for (const w of DICTIONARY) for (const c of w.categories) expect(ids.has(c), `${w.hu}: ${c}`).toBe(true);
  });

  it('has unique ids', () => {
    expect(new Set(DICTIONARY.map((w) => w.id)).size).toBe(DICTIONARY.length);
  });

  it('search works in both directions and without accents', () => {
    expect(searchDictionary('koszonom')[0].hu).toBe('köszönöm');
    expect(searchDictionary('дом').some((w) => w.hu === 'ház')).toBe(true);
    expect(searchDictionary('haz')[0].hu).toBe('ház');
  });

  it('lists mixed-vowel nouns for manual harmony review', () => {
    const mixed = DICTIONARY.filter((w) => w.pos === 'n' && !w.hu.includes(' '))
      .map((w) => ({ w: w.hu, h: harmonyOf(w.hu) }))
      .filter(({ h }) => /[aáoóuú]/.test(h.vowels.join('')) && /[eéií]/.test(h.vowels[h.vowels.length - 1] ?? '') && !h.exception);
    if (process.env.SHOW_MIXED) console.log(mixed.map((m) => `${m.w}:${m.h.harmony}${m.h.alternative ? '/' + m.h.alternative : ''}`).join('  '));
    expect(Array.isArray(mixed)).toBe(true);
  });
});
