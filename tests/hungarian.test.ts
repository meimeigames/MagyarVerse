import { describe, expect, it } from 'vitest';
import { harmonyOf } from '../src/hungarian/harmony';
import { attachSuffix, doubleFinalConsonant } from '../src/hungarian/suffixes';
import { numberToHungarian, acceptedNumberSpellings } from '../src/hungarian/numbers';
import { checkAnswer } from '../src/hungarian/check';
import { normalizeHu, splitLetters } from '../src/hungarian/text';

describe('vowel harmony', () => {
  it.each([
    ['ház', 'back', false],
    ['kert', 'front', false],
    ['asztal', 'back', false],
    ['szék', 'front', false],
    ['föld', 'front', true],
    ['sör', 'front', true],
    ['papír', 'back', false],
    ['kávé', 'back', false],
    ['kocsi', 'back', false],
    ['taxi', 'back', false],
    ['híd', 'back', false],
    ['cél', 'back', false],
    ['víz', 'front', false],
    ['október', 'front', false],
    ['számítógép', 'front', false],
    ['Budapest', 'front', false],
    ['sofőr', 'front', true],
    ['füzet', 'front', false],
    ['repülőtér', 'front', false],
    ['április', 'back', false],
  ])('%s → %s (rounded=%s)', (word, harmony, rounded) => {
    const h = harmonyOf(word);
    expect(h.harmony).toBe(harmony);
    expect(h.rounded).toBe(rounded);
  });

  it('marks vacillating mixed words', () => {
    const h = harmonyOf('fotel');
    expect(h.alternative).toBe('front');
  });
});

describe('case suffixes', () => {
  it.each([
    ['ház', 'ban', 'házban'],
    ['kert', 'ben', 'kertben'],
    ['asztal', 'on', 'asztalon'],
    ['szék', 'on', 'széken'],
    ['föld', 'on', 'földön'],
    ['alma', 'ban', 'almában'],
    ['kefe', 'ben', 'kefében'],
    ['autó', 'on', 'autón'],
    ['szoba', 'on', 'szobán'],
    ['ház', 'val', 'házzal'],
    ['kert', 'val', 'kerttel'],
    ['busz', 'val', 'busszal'],
    ['kulcs', 'val', 'kulccsal'],
    ['toll', 'val', 'tollal'],
    ['hegy', 'val', 'heggyel'],
    ['lány', 'val', 'lánnyal'],
    ['autó', 'val', 'autóval'],
    ['alma', 'val', 'almával'],
    ['orvos', 'hoz', 'orvoshoz'],
    ['kert', 'hoz', 'kerthez'],
    ['sör', 'hoz', 'sörhöz'],
    ['tükör', 'on', 'tükrön'],
    ['ló', 'on', 'lovon'],
    ['híd', 'on', 'hídon'],
    ['iskola', 'ba', 'iskolába'],
    ['étterem', 'bol', 'étteremből'],
    ['bolt', 'ra', 'boltra'],
    ['kenyér', 'ert', 'kenyérért'],
    ['Budapest', 'on', 'Budapesten'],
    ['számítógép', 'ban', 'számítógépben'],
  ])('%s + %s → %s', (word, suffix, expected) => {
    const map: Record<string, Parameters<typeof attachSuffix>[1]> = {
      ban: 'ban', ben: 'ban', on: 'on', val: 'val', hoz: 'hoz', ba: 'ba', bol: 'bol', ra: 'ra', ert: 'ert',
    };
    expect(attachSuffix(word, map[suffix]).form).toBe(expected);
  });

  it('doubles digraphs correctly', () => {
    expect(doubleFinalConsonant('rizs')).toBe('rizzs');
    expect(doubleFinalConsonant('hely')).toBe('helly');
    expect(doubleFinalConsonant('busz')).toBe('bussz');
    expect(doubleFinalConsonant('bridzs')).toBe('briddzs');
  });

  it('gives alternatives for vacillating words', () => {
    const r = attachSuffix('fotel', 'ban');
    expect([r.form, ...r.alternatives].sort()).toEqual(['fotelban', 'fotelben']);
  });
});

describe('numbers', () => {
  it.each([
    [0, 'nulla'],
    [1, 'egy'],
    [2, 'kettő'],
    [10, 'tíz'],
    [11, 'tizenegy'],
    [12, 'tizenkettő'],
    [20, 'húsz'],
    [21, 'huszonegy'],
    [22, 'huszonkettő'],
    [30, 'harminc'],
    [45, 'negyvenöt'],
    [99, 'kilencvenkilenc'],
    [100, 'száz'],
    [102, 'százkettő'],
    [200, 'kétszáz'],
    [365, 'háromszázhatvanöt'],
    [1000, 'ezer'],
    [1956, 'ezerkilencszázötvenhat'],
    [2000, 'kétezer'],
    [2001, 'kétezer-egy'],
    [2025, 'kétezer-huszonöt'],
    [12000, 'tizenkétezer'],
    [22222, 'huszonkétezer-kétszázhuszonkettő'],
    [1000000, 'egymillió'],
    [2500000, 'kétmillió-ötszázezer'],
  ])('%i → %s', (n, words) => {
    expect(numberToHungarian(n)).toBe(words);
  });

  it('accepts egyszáz/egyezer variants', () => {
    expect(acceptedNumberSpellings(100)).toContain('egyszáz');
    expect(acceptedNumberSpellings(1500)).toContain('egyezerötszáz');
  });
});

describe('answer checking', () => {
  it('accepts exact answers ignoring case and punctuation', () => {
    expect(checkAnswer('köszönöm!', ['Köszönöm.'], { lang: 'hu' }).correct).toBe(true);
  });

  it('accepts keyboard substitutes õ/û', () => {
    expect(checkAnswer('fõ', ['fő'], { lang: 'hu' }).correct).toBe(true);
  });

  it('detects vowel length errors', () => {
    const r = checkAnswer('kar', ['kár'], { lang: 'hu' });
    expect(r.correct).toBe(false);
    expect(r.verdict).toBe('accent');
    expect(r.diagnostics[0].kind).toBe('vowel-length');
  });

  it('lenient accents mode counts accent errors as correct', () => {
    const r = checkAnswer('koszonom', ['köszönöm'], { lang: 'hu', strictAccents: false });
    expect(r.correct).toBe(true);
    expect(r.verdict).toBe('accent');
  });

  it('detects digraph confusion', () => {
    const r = checkAnswer('sia', ['szia'], { lang: 'hu' });
    expect(r.diagnostics.some((d) => d.kind === 'digraph')).toBe(true);
  });

  it('detects double consonant errors', () => {
    const r = checkAnswer('megy', ['meggy'], { lang: 'hu' });
    expect(r.diagnostics.some((d) => d.kind === 'double-consonant')).toBe(true);
  });

  it('detects word order', () => {
    const r = checkAnswer('magyarul beszélek', ['Beszélek magyarul.'], { lang: 'hu' });
    expect(r.diagnostics[0].kind).toBe('word-order');
  });

  it('normalizes russian ё', () => {
    expect(checkAnswer('Ещё', ['еще'], { lang: 'ru' }).correct).toBe(true);
  });
});

describe('text utils', () => {
  it('splits digraphs and trigraphs', () => {
    expect(splitLetters('dzsungel')).toEqual(['dzs', 'u', 'n', 'g', 'e', 'l']);
    expect(splitLetters('szia')).toEqual(['sz', 'i', 'a']);
    expect(splitLetters('gyógyszer')).toEqual(['gy', 'ó', 'gy', 'sz', 'e', 'r']);
  });
  it('normalizes hyphens in numbers', () => {
    expect(normalizeHu('Kétezer – egy')).toBe('kétezer-egy');
  });
});
