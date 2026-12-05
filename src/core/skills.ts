import type { SkillStat } from './store';

/** Русские названия тегов навыков (для статистики слабых мест и для ИИ-преподавателя). */
export const SKILL_LABELS: Record<string, string> = {
  vocab: 'Словарный запас',
  listening: 'Понимание на слух',
  speaking: 'Произношение',
  writing: 'Письмо',
  greetings: 'Приветствия и вежливость',
  register: '«Ты» и «вы»',
  politeness: 'Вежливые формулы',
  introductions: 'Знакомство',
  survival: 'Фразы-спасатели',
  culture: 'Культура и факты о языке',
  'culture.language-origin': 'Происхождение венгерского',
  phrases: 'Базовые фразы',
  numbers: 'Числа',
  time: 'Время и даты',
  restaurant: 'Кафе и ресторан',
  qte: 'Быстрая реакция',
  alphabet: 'Алфавит',
  'alphabet.vowels': 'Гласные',
  'alphabet.consonants': 'Согласные',
  spelling: 'Орфография',
  'spelling.vowels': 'Написание гласных',
  'spelling.digraph': 'Буквосочетания (sz, cs, gy…)',
  'spelling.double-consonant': 'Двойные согласные',
  'spelling.typo': 'Внимательность (опечатки)',
  'pron.vowel-length': 'Долгота гласных',
  'pron.vowel-quality': 'Качество гласных (ö, ü, a/á)',
  'pron.consonants': 'Произношение согласных',
  'pron.double-consonant': 'Долгие согласные на слух',
  'pron.stress': 'Ударение',
  'grammar.harmony': 'Гармония гласных',
  'grammar.cases': 'Падежные окончания',
  'grammar.articles': 'Артикли a/az',
  'grammar.copula': 'Глагол «быть»',
  'grammar.numerals': 'Существительные после чисел',
  'grammar.word-order': 'Порядок слов',
  'grammar.negation': 'Отрицание',
  'grammar.verbs': 'Глаголы',
  'grammar.agglutination': 'Окончания и суффиксы (агглютинация)',
  'grammar.no-gender': 'Отсутствие рода',
  'grammar.pronouns': 'Местоимения',
  'grammar.tenses': 'Времена глаголов',
  'type.build': 'Составление предложений',
  'harmony.back': 'Гармония: задние гласные',
  'harmony.front': 'Гармония: передние гласные',
  'harmony.rounded': 'Гармония: огублённые ö/ü',
  'harmony.mixed': 'Гармония: смешанные слова',
  'harmony.exception': 'Гармония: исключения',
  'harmony.lengthening': 'Удлинение a→á, e→é',
};

export const skillLabel = (tag: string): string => SKILL_LABELS[tag] ?? tag;

/** Точность по последним ответам (или по всем, если их мало). */
export function skillAccuracy(s: SkillStat): number {
  const arr = s.recent.length >= 5 ? s.recent : null;
  if (arr) return arr.reduce((a, b) => a + b, 0) / arr.length;
  return s.total ? s.correct / s.total : 0;
}

/** Слабые места: навыки с достаточным числом ответов и низкой точностью. */
export function weakSkills(skills: Record<string, SkillStat>, limit = 5): { tag: string; label: string; accuracy: number; total: number }[] {
  return Object.entries(skills)
    .filter(([tag, s]) => s.total >= 3 && tag !== 'qte')
    .map(([tag, s]) => ({ tag, label: skillLabel(tag), accuracy: skillAccuracy(s), total: s.total }))
    .filter((x) => x.accuracy < 0.8)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, limit);
}
