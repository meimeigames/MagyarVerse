import type { Lesson } from '../types';
import { ex, examples, pairs, table, text, theory, tip } from '../helpers';

/* ═══════════════ Модуль 2. Алфавит и произношение ═══════════════ */

export const L03: Lesson = {
  id: 'a0-03',
  level: 'A0',
  moduleId: 'a0-m2',
  number: 3,
  title: 'Гласные: 14 звуков вместо 6',
  subtitle: 'a, á, e, é, i, í, o, ó, ö, ő, u, ú, ü, ű — и два звука, которых нет в русском',
  minutes: 14,
  goals: ['Научиться читать все 14 гласных', 'Освоить новые звуки ö и ü', 'Понять разницу между a и á'],
  vocab: ['alma', 'öt', 'sör', 'ül', 'út', 'új'],
  steps: [
    theory(
      '14 гласных = 7 пар',
      text(`
В русском 6 гласных звуков, в венгерском — **14**. Но не пугайтесь: это **7 пар «краткая — долгая»**. Долгая гласная обозначается чёрточкой: á, é, í, ó, ú, а у ö и ü — **двумя** чёрточками: ő, ű.
`),
      table(
        ['Краткая', 'Долгая', 'Похоже на русское'],
        [
          ['a', 'á', 'a — между «а» и «о»; á — яркое «аа»'],
          ['e', 'é', 'e — открытое «э»; é — узкое «ээ»'],
          ['i', 'í', '«и» / «ии»'],
          ['o', 'ó', '«о» / «оо»'],
          ['ö', 'ő', 'нет в русском (как в «тётя»)'],
          ['u', 'ú', '«у» / «уу»'],
          ['ü', 'ű', 'нет в русском (как в «тюль»)'],
        ],
        { huColumns: [0, 1], title: 'Венгерские гласные' },
      ),
      { type: 'letters', letters: ['a', 'á', 'e', 'é', 'i', 'í', 'o', 'ó', 'ö', 'ő', 'u', 'ú', 'ü', 'ű'] },
    ),
    theory(
      'Пара a — á: это два разных звука',
      text(`
Для русскоговорящих это главная ловушка. **a** и **á** различаются не только длиной, но и **качеством**:
- **a** — краткий звук, губы чуть округлены, звучит между «а» и «о» (как британское *hot*);
- **á** — долгий, открытый, яркий «аа», губы не округлены.
`),
      examples([
        ['alma', 'яблоко', 'обе a — «округлённые»'],
        ['ház', 'дом', 'яркое долгое á'],
        ['kávé', 'кофе'],
        ['macska', 'кошка'],
      ]),
      tip('warning', 'Типичная ошибка', 'Если произносить венгерскую a как русское «а», она становится похожа на á — и слово может измениться: **hat** (шесть) → **hát** (спина).'),
    ),
    theory(
      'Пара e — é',
      text(`
- **e** — открытое «э», рот открыт шире, чем в русском «это»;
- **é** — долгий **узкий** звук, губы растянуты, как в улыбке.

Важно: перед e и é согласные **не смягчаются**. Венгерское **te** («ты») — это «тэ», а не «те».
`),
      examples([
        ['egy', 'один', '«эдь»'],
        ['kert', 'сад'],
        ['szép', 'красивый', '«сээп»'],
        ['kép', 'картина'],
      ]),
    ),
    theory(
      'Новые звуки: ö, ő, ü, ű',
      text(`
**ö** — сложите губы, как для «о», а язык поставьте, как для «э». Получится звук, похожий на гласный в слове «т**ё**тя» (но без «й» в начале).

**ü** — сложите губы, как для «у», а язык поставьте, как для «и». Похоже на гласный в слове «т**ю**ль».

**ő** и **ű** — то же самое, только долго. Обратите внимание: у них **две косые чёрточки** (˝), а не точки.
`),
      examples([
        ['öt', 'пять'],
        ['sör', 'пиво', '«шёр»'],
        ['nő', 'женщина'],
        ['ül', 'сидит'],
        ['fül', 'ухо'],
        ['tű', 'иголка'],
      ]),
      tip('info', 'Упражнение перед зеркалом', 'Скажите долгое «иии» и, не двигая языком, округлите губы — получится **ü**. Скажите «эээ» и округлите губы — получится **ö**.'),
      tip('warning', 'Раскладка клавиатуры', 'На многих клавиатурах вместо ő и ű легко напечатать ô, õ или û — это ошибка. В упражнениях MagyarVerse есть кнопки с правильными буквами.'),
    ),
    ex({
      type: 'choice',
      prompt: 'Какая буква обозначает долгое ö?',
      options: ['ô', 'ő', 'õ', 'ö'],
      answer: 1,
      optionsLang: 'hu',
      tags: ['alphabet.vowels'],
      explanation: 'Долгие ö и ü пишутся с двумя косыми чёрточками: ő, ű. Знаки ô и õ к венгерскому не относятся.',
    }),
    ex({
      type: 'choice',
      prompt: 'Как правильно описать венгерскую краткую a?',
      options: ['Как русское «а»', 'Звук между «а» и «о», губы слегка округлены', 'Как «э»', 'Как долгое «аа»'],
      answer: 1,
      tags: ['alphabet.vowels', 'pron.vowel-quality'],
    }),
    ex({
      type: 'listen',
      audio: 'öt',
      prompt: 'Какое слово прозвучало?',
      options: ['öt', 'út', 'ott', 'üt'],
      optionsLang: 'hu',
      answer: 0,
      tags: ['listening', 'pron.vowel-quality'],
      explanation: 'öt — «пять». út — «дорога», ott — «там», üt — «бьёт».',
    }),
    ex({
      type: 'listen',
      audio: 'ül',
      prompt: 'Какое слово прозвучало?',
      options: ['ül', 'ől', 'el', 'ól'],
      optionsLang: 'hu',
      answer: 0,
      tags: ['listening', 'pron.vowel-quality'],
    }),
    ex({
      type: 'choice',
      prompt: 'В каком слове есть звук, похожий на гласный в слове «тюль»?',
      options: ['fül', 'fal', 'fel', 'fél'],
      answer: 0,
      optionsLang: 'hu',
      tags: ['alphabet.vowels'],
      explanation: 'ü (fül — ухо) произносится с губами как для «у» и языком как для «и».',
    }),
    ex({
      type: 'match',
      prompt: 'Соедините слово с переводом',
      pairs: [
        ['alma', 'яблоко'],
        ['öt', 'пять'],
        ['sör', 'пиво'],
        ['út', 'дорога'],
        ['új', 'новый'],
      ],
      tags: ['vocab'],
    }),
    ex({
      type: 'dictation',
      audio: 'sör',
      ru: 'пиво',
      answers: ['sör'],
      tags: ['listening', 'spelling.vowels'],
    }),
    ex({
      type: 'speak',
      text: 'öt',
      ru: 'пять',
      tags: ['speaking', 'pron.vowel-quality'],
    }),
    ex({
      type: 'speak',
      text: 'alma',
      ru: 'яблоко',
      tags: ['speaking', 'pron.vowel-quality'],
    }),
  ],
};

export const L04: Lesson = {
  id: 'a0-04',
  level: 'A0',
  moduleId: 'a0-m2',
  number: 4,
  title: 'Долгота гласных меняет смысл',
  subtitle: 'Тренируем слух: kar — kár, öt — őt, kor — kór',
  minutes: 12,
  goals: ['Различать долгие и краткие гласные на слух', 'Понять, почему долгота — не «акцент», а другая буква'],
  vocab: ['hat', 'kerék'],
  steps: [
    theory(
      'Одна чёрточка — другое слово',
      text(`
В русском долгота гласных ничего не значит: можно сказать «ма-а-ама» — это всё равно «мама». В венгерском **долгий и краткий гласный — разные буквы**, и замена одной на другую меняет слово.

Такие пары называются **минимальными парами**. Послушайте каждую пару несколько раз.
`),
      pairs([
        ['kar', 'рука', 'kár', 'жаль; ущерб'],
        ['hat', 'шесть', 'hát', 'спина; ну'],
        ['öt', 'пять', 'őt', 'его, её'],
        ['kor', 'возраст; эпоха', 'kór', 'болезнь'],
        ['tör', 'ломает', 'tőr', 'кинжал'],
        ['irt', 'уничтожает', 'írt', 'написал(а)'],
        ['el', 'прочь (приставка)', 'él', 'живёт'],
        ['kerek', 'круглый', 'kerék', 'колесо'],
        ['vagy', 'или; ты есть', 'vágy', 'желание'],
      ], 'Минимальные пары'),
      tip('info', 'Как тренироваться', 'Долгий гласный длится примерно в **два раза дольше** краткого. Произносите пары вслух, утрируя долготу: «кар — каар». Со временем утрировать не придётся.'),
    ),
    ex({ type: 'listen', audio: 'kár', prompt: 'Что вы услышали?', options: ['kar', 'kár'], optionsLang: 'hu', answer: 1, tags: ['listening', 'pron.vowel-length'], explanation: 'kár — «жаль», долгое á. kar — «рука».' }),
    ex({ type: 'listen', audio: 'öt', prompt: 'Что вы услышали?', options: ['öt', 'őt'], optionsLang: 'hu', answer: 0, tags: ['listening', 'pron.vowel-length'], explanation: 'öt — «пять», краткое ö.' }),
    ex({ type: 'listen', audio: 'hát', prompt: 'Что вы услышали?', options: ['hat', 'hát'], optionsLang: 'hu', answer: 1, tags: ['listening', 'pron.vowel-length'] }),
    ex({ type: 'listen', audio: 'kerék', prompt: 'Что вы услышали?', options: ['kerek', 'kerék'], optionsLang: 'hu', answer: 1, tags: ['listening', 'pron.vowel-length'] }),
    ex({ type: 'listen', audio: 'él', prompt: 'Что вы услышали?', options: ['el', 'él'], optionsLang: 'hu', answer: 1, tags: ['listening', 'pron.vowel-length'] }),
    ex({ type: 'listen', audio: 'kor', prompt: 'Что вы услышали?', options: ['kor', 'kór'], optionsLang: 'hu', answer: 0, tags: ['listening', 'pron.vowel-length'] }),
    ex({
      type: 'choice',
      prompt: 'Что значит «hat»?',
      hu: 'hat',
      options: ['шесть', 'спина', 'шляпа', 'шестой'],
      answer: 0,
      tags: ['pron.vowel-length', 'numbers'],
      explanation: 'hat — «шесть», hát — «спина». Различаются только долготой гласной.',
    }),
    ex({
      type: 'choice',
      prompt: 'Как будет «колесо»?',
      options: ['kerek', 'kerék'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['pron.vowel-length'],
      explanation: 'kerék — колесо (долгое é в конце), kerek — круглый.',
    }),
    ex({ type: 'dictation', audio: 'kár', ru: 'жаль', answers: ['kár'], tags: ['listening', 'spelling.vowels', 'pron.vowel-length'] }),
    ex({ type: 'speak', text: 'kar', ru: 'рука', tags: ['speaking', 'pron.vowel-length'] }),
    ex({ type: 'speak', text: 'kár', ru: 'жаль', tags: ['speaking', 'pron.vowel-length'] }),
  ],
};

export const L05: Lesson = {
  id: 'a0-05',
  level: 'A0',
  moduleId: 'a0-m2',
  number: 5,
  title: 'Согласные: как в русском — но с тремя правилами',
  subtitle: 'b, d, f, g, h, j, k, l, m, n, p, r, t, v, z, c и главные отличия от русского',
  minutes: 12,
  goals: ['Читать «простые» согласные', 'Не смягчать согласные перед e и i', 'Не оглушать согласные в конце слова'],
  vocab: ['tej', 'kéz', 'hal', 'jó', 'cukor', 'utca'],
  steps: [
    theory(
      'Знакомые согласные',
      text(`
Большинство венгерских согласных звучат почти как русские: **b, d, f, g, k, m, n, p, r, t, v, z**. Ещё две буквы легко запомнить:
- **c** — всегда «ц»: [[cukor]] (сахар), [[utca]] (улица);
- **j** — всегда «й»: [[jó]] (хороший), [[tej]] (молоко).
`),
      { type: 'letters', letters: ['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 't', 'v', 'z'] },
    ),
    theory(
      'Правило 1. Не смягчайте перед e и i',
      text(`
В русском согласный перед «е» и «и» почти всегда мягкий: «тема» = [т'эма]. В венгерском согласные перед e, é, i, í остаются **твёрдыми**:
`),
      examples([
        ['te', 'ты', '«тэ», не «те»'],
        ['tej', 'молоко', '«тэй»'],
        ['nem', 'нет', '«нэм»'],
        ['de', 'но', '«дэ»'],
        ['kék', 'синий', '«кээк»'],
      ]),
      tip('russian', 'Почему это важно', 'Мягкость в венгерском обозначается отдельными буквами: **gy, ny, ty**. Поэтому «лишнее» смягчение может превратить один звук в другой: **nem** («нет») и **nyem** — уже не то же самое.'),
    ),
    theory(
      'Правило 2. Не оглушайте в конце слова',
      text(`
В русском «дуб» звучит как [дуп], а «глаз» — как [глас]. В венгерском звонкие согласные в конце слова **остаются звонкими**:
`),
      examples([
        ['kéz', 'рука (кисть)', '[кээз], не [кээс]'],
        ['víz', 'вода', '[вииз]'],
        ['szív', 'сердце', '[сиив]'],
        ['rab', 'пленник', '[раб]'],
      ]),
    ),
    theory(
      'Правило 3. h — лёгкий выдох, l — светлая',
      text(`
- **h** — не русское хриплое «х», а лёгкий выдох, как английское *h* в *hello*: [[hal]] (рыба), [[ház]] (дом). В конце некоторых слов h вообще не произносится: **cseh** (чех) — «чэ».
- **l** — «светлая»: среднее между русскими «л» и «ль». Русское твёрдое «л» в словах вроде [[hal]] сразу выдаёт акцент.
- **r** — раскатистое, как в русском. Тут русскоговорящим повезло!
`),
    ),
    ex({
      type: 'choice',
      prompt: 'Как правильно читается «tej» (молоко)?',
      hu: 'tej',
      options: ['«тей» (мягкое т)', '«тэй» (твёрдое т)', '«тедж»', '«тех»'],
      answer: 1,
      tags: ['pron.consonants'],
      explanation: 'Перед e венгерские согласные не смягчаются. j читается как «й».',
    }),
    ex({
      type: 'choice',
      prompt: 'Какой звук в конце слова «kéz» (рука)?',
      hu: 'kéz',
      options: ['[з]', '[с]', '[ж]', '[ц]'],
      answer: 0,
      tags: ['pron.consonants'],
      explanation: 'В венгерском нет оглушения в конце слова: kéz звучит с [з].',
    }),
    ex({
      type: 'choice',
      prompt: 'Как читается буква c?',
      options: ['как «к»', 'как «с»', 'как «ц»', 'как «ч»'],
      answer: 2,
      tags: ['alphabet.consonants'],
    }),
    ex({
      type: 'choice',
      prompt: 'Как читается буква j?',
      options: ['как «дж»', 'как «й»', 'как «ж»', 'как «х»'],
      answer: 1,
      tags: ['alphabet.consonants'],
    }),
    ex({
      type: 'match',
      prompt: 'Соедините слово с переводом',
      pairs: [
        ['tej', 'молоко'],
        ['kéz', 'рука (кисть)'],
        ['hal', 'рыба'],
        ['cukor', 'сахар'],
        ['utca', 'улица'],
      ],
      tags: ['vocab'],
    }),
    ex({ type: 'listen', audio: 'utca', prompt: 'Что значит услышанное слово?', options: ['улица', 'сахар', 'утка', 'утро'], answer: 0, tags: ['listening'] }),
    ex({ type: 'dictation', audio: 'jó', ru: 'хороший', answers: ['jó'], tags: ['listening', 'spelling'] }),
    ex({ type: 'speak', text: 'tej', ru: 'молоко', tags: ['speaking', 'pron.consonants'] }),
    ex({ type: 'speak', text: 'kéz', ru: 'рука', tags: ['speaking', 'pron.consonants'] }),
  ],
};

export const L06: Lesson = {
  id: 'a0-06',
  level: 'A0',
  moduleId: 'a0-m2',
  number: 6,
  title: 'Буквосочетания sz, s, cs, zs',
  subtitle: 'Почему Budapest — это «Будапешт», а szia — «сия»',
  minutes: 14,
  goals: ['Запомнить четыре «шипящих» буквы', 'Не путать s и sz', 'Читать любые слова с этими буквами'],
  vocab: ['szia', 'szó', 'só', 'kocsi', 'zseb', 'rózsa', 'csésze'],
  steps: [
    theory(
      'Четыре пары, которые нужно выучить наизусть',
      text(`
В венгерском алфавите буквосочетания **sz, cs, zs** считаются **отдельными буквами**. Вот главная таблица — выучите её, и вы избежите половины ошибок начинающих:
`),
      table(
        ['Буква', 'Звук', 'Пример', 'Перевод'],
        [
          ['sz', '«с»', 'szia', 'привет'],
          ['s', '«ш»', 'sör', 'пиво'],
          ['cs', '«ч»', 'kocsi', 'машина'],
          ['zs', '«ж»', 'zseb', 'карман'],
          ['z', '«з»', 'zene', 'музыка'],
          ['c', '«ц»', 'cukor', 'сахар'],
        ],
        { huColumns: [0, 2], title: 'Шипящие и свистящие' },
      ),
      { type: 'letters', letters: ['s', 'sz', 'cs', 'zs'] },
      tip('warning', 'Логика, которая помогает запомнить', 'Русскоговорящий ожидает, что s — это «с». В венгерском наоборот: **s = «ш»**, а «с» записывается двумя буквами **sz**. Запомните: **Budapest = Будапешт**.'),
    ),
    theory(
      'Пары, которые меняют смысл',
      { type: 'minimalPairs', title: 'sz или s?', pairs: [
        { a: { hu: 'szó', ru: 'слово' }, b: { hu: 'só', ru: 'соль' } },
        { a: { hu: 'szál', ru: 'нить' }, b: { hu: 'sál', ru: 'шарф' } },
        { a: { hu: 'szár', ru: 'стебель' }, b: { hu: 'sár', ru: 'грязь' } },
      ] },
      examples([
        ['csésze', 'чашка', '«чээсэ»: cs = ч, sz = с'],
        ['rózsa', 'роза', '«роожо»'],
        ['Szeged', 'Сегед (город)', 'sz = с'],
        ['posta', 'почта', '«пошто»'],
      ], 'Читаем слова'),
    ),
    ex({ type: 'choice', prompt: 'Как читается «sör» (пиво)?', hu: 'sör', options: ['«сёр»', '«шёр»', '«чёр»', '«жёр»'], answer: 1, tags: ['spelling.digraph'], explanation: 'Одиночная s — это «ш».' }),
    ex({ type: 'choice', prompt: 'Какая буква читается как русское «с»?', options: ['s', 'sz', 'zs', 'cs'], optionsLang: 'hu', answer: 1, tags: ['spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Какая буква читается как русское «ч»?', options: ['c', 'cs', 'ch', 'zs'], optionsLang: 'hu', answer: 1, tags: ['spelling.digraph'], explanation: 'cs = «ч», c = «ц». Сочетания ch в венгерском нет (кроме старых фамилий).' }),
    ex({
      type: 'match',
      prompt: 'Соедините букву со звуком',
      pairs: [
        ['sz', '«с»'],
        ['s', '«ш»'],
        ['cs', '«ч»'],
        ['zs', '«ж»'],
        ['c', '«ц»'],
      ],
      tags: ['spelling.digraph'],
    }),
    ex({ type: 'listen', audio: 'só', prompt: 'Что вы услышали?', options: ['szó (слово)', 'só (соль)'], answer: 1, tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'listen', audio: 'szó', prompt: 'Что вы услышали?', options: ['szó (слово)', 'só (соль)'], answer: 0, tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'dictation', audio: 'szia', ru: 'привет', answers: ['szia'], tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'dictation', audio: 'kocsi', ru: 'машина', answers: ['kocsi'], tags: ['listening', 'spelling.digraph'] }),
    ex({
      type: 'input',
      prompt: 'Напишите по-венгерски название столицы Венгрии (читается «Будапешт»).',
      answers: ['Budapest'],
      lang: 'hu',
      tags: ['spelling.digraph'],
      explanation: 'Звук «ш» пишется одной буквой s: Budapest.',
    }),
    ex({ type: 'speak', text: 'szia', ru: 'привет', tags: ['speaking', 'spelling.digraph'] }),
    ex({ type: 'speak', text: 'csésze', ru: 'чашка', tags: ['speaking', 'spelling.digraph'] }),
  ],
};

export const L07: Lesson = {
  id: 'a0-07',
  level: 'A0',
  moduleId: 'a0-m2',
  number: 7,
  title: 'Мягкие звуки gy, ny, ty, ly и редкие буквы',
  subtitle: 'magyar, lány, kutya, hely + dz, dzs, q, w, x, y',
  minutes: 13,
  goals: ['Произносить мягкие gy, ny, ty', 'Запомнить, что ly = j', 'Знать весь алфавит из 44 букв'],
  vocab: ['magyar', 'egy', 'lány', 'kutya', 'hely', 'gyerek', 'nyár'],
  steps: [
    theory(
      'Буква y делает звук мягким',
      text(`
В сочетаниях **gy, ny, ty** буква y — это знак мягкости, как русский «ь»:
`),
      table(
        ['Буква', 'Звук', 'Примеры'],
        [
          ['gy', '«дь» (как в «дядя»)', 'magyar, egy, gyerek'],
          ['ny', '«нь» (как в «няня»)', 'lány, nyár, anya'],
          ['ty', '«ть» (как в «тётя»)', 'kutya, tyúk'],
          ['ly', '«й» (= j)', 'hely, folyó, gólya'],
        ],
        { huColumns: [0, 2] },
      ),
      { type: 'letters', letters: ['gy', 'ny', 'ty', 'ly'] },
      tip('info', 'ly — историческое написание', 'Когда-то ly звучало как «ль», но сегодня в литературном языке это просто «й». **hely** (место) и **fej** (голова) рифмуются. Написание ly или j приходится запоминать вместе со словом.'),
    ),
    theory(
      'Самое венгерское слово: magyar',
      examples([
        ['magyar', 'венгерский; венгр', '«мадьяр»'],
        ['egy', 'один', '«эдь» — мягкий звук в конце звучит чётко'],
        ['gyerek', 'ребёнок', '«дьэрэк»'],
        ['nyár', 'лето', '«ньяар»'],
        ['lány', 'девушка', '«лааньь»'],
        ['kutya', 'собака', '«кутьо»'],
      ]),
      tip('warning', 'Типичная ошибка', 'Не читайте gy как «гй» или «г». Это один звук, близкий к «дь». То же с ny — это не «ный», а один звук «нь».'),
    ),
    theory(
      'Оставшиеся буквы: dz, dzs, q, w, x, y',
      text(`
- **dz** — слитное «дз»: [[edző]] (тренер);
- **dzs** — слитное «дж»: [[dzsem]] (джем) — единственная буква из трёх знаков!
- **q, w, x, y** встречаются только в заимствованиях и старых фамилиях: **taxi**, **WC** («вэцэ»), фамилия **Vörösmarty** (y = «и»).

Итого в венгерском алфавите **44 буквы**. Полный алфавит с произношением каждой буквы — в разделе «Алфавит».
`),
      { type: 'letters', letters: ['dz', 'dzs', 'q', 'w', 'x', 'y'] },
    ),
    ex({ type: 'choice', prompt: 'Как читается «magyar»?', hu: 'magyar', options: ['«магьяр»', '«мадьяр»', '«магуяр»', '«маджар»'], answer: 1, tags: ['spelling.digraph'], explanation: 'gy — один мягкий звук «дь».' }),
    ex({ type: 'choice', prompt: 'Как в современном языке читается ly?', options: ['«ль»', '«й»', '«ли»', '«лы»'], answer: 1, tags: ['spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Сколько букв в венгерском алфавите?', options: ['26', '33', '40', '44'], answer: 3, tags: ['alphabet'], explanation: '40 основных букв + q, w, x, y в заимствованиях.' }),
    ex({
      type: 'match',
      prompt: 'Соедините слово с переводом',
      pairs: [
        ['lány', 'девушка'],
        ['kutya', 'собака'],
        ['gyerek', 'ребёнок'],
        ['nyár', 'лето'],
        ['hely', 'место'],
      ],
      tags: ['vocab'],
    }),
    ex({ type: 'listen', audio: 'kutya', prompt: 'Что значит услышанное слово?', options: ['собака', 'кошка', 'курица', 'утка'], answer: 0, tags: ['listening'] }),
    ex({ type: 'dictation', audio: 'magyar', ru: 'венгерский', answers: ['magyar'], tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'dictation', audio: 'lány', ru: 'девушка', answers: ['lány'], tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'input', prompt: 'Напишите по-венгерски «один» (читается «эдь»).', answers: ['egy'], lang: 'hu', tags: ['spelling.digraph', 'numbers'] }),
    ex({ type: 'speak', text: 'magyar', ru: 'венгерский', tags: ['speaking', 'spelling.digraph'] }),
    ex({ type: 'speak', text: 'kutya', ru: 'собака', tags: ['speaking', 'spelling.digraph'] }),
  ],
};

export const L08: Lesson = {
  id: 'a0-08',
  level: 'A0',
  moduleId: 'a0-m2',
  number: 8,
  title: 'Двойные согласные, ударение и чтение',
  subtitle: 'megy — meggy, hal — hall и названия венгерских городов',
  minutes: 12,
  goals: ['Слышать и произносить двойные согласные', 'Ставить ударение на первый слог', 'Уверенно читать названия городов'],
  vocab: ['meggy', 'toll', 'hall'],
  steps: [
    theory(
      'Двойная согласная = долгая согласная',
      text(`
Как и гласные, согласные бывают краткими и **долгими**. Долгая согласная пишется двумя буквами и произносится с задержкой — примерно как «нн» в русском «ванна».
`),
      pairs([
        ['megy', 'идёт', 'meggy', 'вишня'],
        ['hal', 'рыба', 'hall', 'слышит'],
        ['tol', 'толкает', 'toll', 'ручка; перо'],
        ['szál', 'нить', 'száll', 'летит; садится (в транспорт)'],
        ['kasza', 'коса', 'kassza', 'касса'],
      ], 'Минимальные пары'),
      tip('info', 'Как пишутся двойные диграфы', 'У буквосочетаний удваивается только первая буква: **sz + sz = ssz** (kassza), **gy + gy = ggy** (meggy), **ny + ny = nny** (könnyű — лёгкий).'),
    ),
    theory(
      'Ударение и ритм',
      text(`
Ударение всегда на **первом** слоге, а все остальные гласные произносятся полностью, без «проглатывания». Венгерская речь звучит ритмично, как будто каждый слог «отчеканен».
`),
      table(
        ['Город', 'Читается'],
        [
          ['Budapest', 'БУ-да-пешт'],
          ['Debrecen', 'ДЭ-брэ-цэн'],
          ['Szeged', 'СЭ-гэд'],
          ['Pécs', 'ПЭЭЧ'],
          ['Győr', 'ДЬЁЁР'],
          ['Miskolc', 'МИШ-кольц'],
          ['Eger', 'Э-гэр'],
          ['Veszprém', 'ВЭС-прээм'],
          ['Siófok', 'ШИ-о-фок'],
          ['Esztergom', 'ЭС-тэр-гом'],
        ],
        { huColumns: [0], title: 'Читаем названия городов' },
      ),
    ),
    ex({ type: 'listen', audio: 'meggy', prompt: 'Что вы услышали?', options: ['megy (идёт)', 'meggy (вишня)'], answer: 1, tags: ['listening', 'pron.double-consonant'] }),
    ex({ type: 'listen', audio: 'toll', prompt: 'Что вы услышали?', options: ['tol (толкает)', 'toll (ручка)'], answer: 1, tags: ['listening', 'pron.double-consonant'] }),
    ex({ type: 'listen', audio: 'hal', prompt: 'Что вы услышали?', options: ['hal (рыба)', 'hall (слышит)'], answer: 0, tags: ['listening', 'pron.double-consonant'] }),
    ex({ type: 'choice', prompt: 'Как читается «Szeged»?', hu: 'Szeged', options: ['Шегед', 'Сегед', 'Сжегед', 'Чегед'], answer: 1, tags: ['spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Как читается «Győr»?', hu: 'Győr', options: ['Гиор', 'Дьёр', 'Гёр', 'Джёр'], answer: 1, tags: ['spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Где ударение в слове «Debrecen»?', hu: 'Debrecen', options: ['DE-bre-cen', 'de-BRE-cen', 'de-bre-CEN'], answer: 0, tags: ['pron.stress'] }),
    ex({
      type: 'match',
      prompt: 'Соедините написание и произношение',
      pairs: [
        ['Pécs', 'Пэч'],
        ['Miskolc', 'Мишкольц'],
        ['Siófok', 'Шиофок'],
        ['Veszprém', 'Веспрем'],
        ['Eger', 'Эгер'],
      ],
      tags: ['spelling.digraph'],
    }),
    ex({ type: 'dictation', audio: 'meggy', ru: 'вишня', answers: ['meggy'], tags: ['listening', 'spelling.double-consonant'] }),
    ex({ type: 'speak', text: 'Budapest', ru: 'Будапешт', tags: ['speaking', 'pron.stress'] }),
    ex({ type: 'speak', text: 'Szeged', ru: 'Сегед', tags: ['speaking', 'pron.stress'] }),
  ],
};
