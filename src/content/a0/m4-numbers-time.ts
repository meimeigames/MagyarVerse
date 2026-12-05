import type { Lesson } from '../types';
import { acceptedNumberSpellings } from '@/hungarian/numbers';
import { dialogue, ex, examples, table, text, theory, tip } from '../helpers';

/* ═══════════════ Модуль 4. Числа и время ═══════════════ */

/** Задание «напишите число словами» — ответы берутся из движка числительных. */
const writeNumber = (n: number, extraTags: string[] = []) =>
  ex({
    type: 'input',
    prompt: `Напишите число ${n} словами по-венгерски.`,
    answers: acceptedNumberSpellings(n),
    lang: 'hu',
    tags: ['numbers', ...extraTags],
  });

export const L12: Lesson = {
  id: 'a0-12',
  level: 'A0',
  moduleId: 'a0-m4',
  number: 12,
  title: 'Числа от 0 до 10',
  subtitle: 'egy, kettő, három… и почему «два» бывает двумя словами',
  minutes: 12,
  goals: ['Считать от 0 до 10', 'Понять разницу két и kettő', 'Запомнить: после числа — единственное число'],
  vocab: ['nulla', 'egy', 'kettő', 'két', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc', 'tíz'],
  steps: [
    theory(
      'Считаем до десяти',
      table(
        ['Цифра', 'По-венгерски', 'Читается'],
        [
          ['0', 'nulla', 'нулла'],
          ['1', 'egy', 'эдь'],
          ['2', 'kettő / két', 'кэттё / кээт'],
          ['3', 'három', 'хааром'],
          ['4', 'négy', 'нээдь'],
          ['5', 'öt', 'ёт'],
          ['6', 'hat', 'хот'],
          ['7', 'hét', 'хээт'],
          ['8', 'nyolc', 'ньольц'],
          ['9', 'kilenc', 'килэнц'],
          ['10', 'tíz', 'тииз'],
        ],
        { huColumns: [1] },
      ),
      tip('info', 'Транскрипция — только подсказка', 'Русские буквы передают венгерские звуки приблизительно: «о» в «хот» — это венгерская краткая a, «ё» — звук ö. Обязательно слушайте озвучку — нажмите на любое венгерское слово.'),
    ),
    theory(
      'Két или kettő?',
      text(`
У числа «два» две формы:
- **kettő** — когда число стоит **само по себе**: при счёте, в ответе на вопрос, в номере телефона;
- **két** — когда число стоит **перед существительным**: [[két kávé]] — два кофе.
`),
      examples([
        ['— Hány? — Kettő.', '— Сколько? — Два.'],
        ['két kávé', 'два кофе'],
        ['két ház', 'два дома'],
      ]),
    ),
    theory(
      'После числа — единственное число!',
      text(`
Очень важное правило: после числительного (и слов «сколько», «много») существительное стоит в **единственном** числе. Буквально венгры говорят «пять кофе», «три дом», «много человек».
`),
      examples([
        ['öt kávé', 'пять (чашек) кофе'],
        ['három ház', 'три дома', 'букв. «три дом»'],
        ['tíz forint', 'десять форинтов'],
        ['sok ember', 'много людей', 'букв. «много человек»'],
      ]),
      tip('russian', 'Проще, чем в русском', 'В русском после числа меняется форма слова: один дом, два дома, пять домов. В венгерском слово вообще не меняется: egy ház, két ház, öt ház.'),
      tip('warning', 'hét — это ещё и «неделя»', 'Слово **hét** значит и «семь», и «неделя». Обычно смысл понятен из контекста: *hét nap* — семь дней, *egy hét* — одна неделя.'),
    ),
    ex({ type: 'listen', audio: 'három', prompt: 'Какое число прозвучало?', options: ['2', '3', '4', '8'], answer: 1, tags: ['listening', 'numbers'] }),
    ex({ type: 'listen', audio: 'nyolc', prompt: 'Какое число прозвучало?', options: ['6', '7', '8', '9'], answer: 2, tags: ['listening', 'numbers'] }),
    ex({ type: 'listen', audio: 'hat', prompt: 'Какое число прозвучало?', options: ['6', '7', '5', '10'], answer: 0, tags: ['listening', 'numbers', 'pron.vowel-length'], explanation: 'hat (6) — краткая a; hét (7) — долгое é.' }),
    ex({
      type: 'match',
      prompt: 'Соедините цифру и слово',
      pairs: [
        ['négy', '4'],
        ['öt', '5'],
        ['hét', '7'],
        ['kilenc', '9'],
        ['tíz', '10'],
      ],
      tags: ['numbers'],
    }),
    ex({
      type: 'choice',
      prompt: 'Как сказать «два кофе»?',
      options: ['kettő kávé', 'két kávé', 'két kávék', 'kettő kávék'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['numbers', 'grammar.numerals'],
      explanation: 'Перед существительным — két, а существительное после числа остаётся в единственном числе.',
    }),
    ex({
      type: 'choice',
      prompt: 'Как сказать «пять домов»?',
      options: ['öt házak', 'öt ház', 'ötödik ház', 'öt házat'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['numbers', 'grammar.numerals'],
    }),
    writeNumber(3),
    writeNumber(8),
    writeNumber(2),
    ex({ type: 'dictation', audio: 'kilenc', ru: '9', answers: ['kilenc'], tags: ['listening', 'numbers'] }),
    ex({ type: 'speak', text: 'egy, kettő, három, négy, öt', ru: 'один, два, три, четыре, пять', tags: ['speaking', 'numbers'] }),
    ex({ type: 'speak', text: 'hat, hét, nyolc, kilenc, tíz', ru: 'шесть, семь, восемь, девять, десять', tags: ['speaking', 'numbers'] }),
  ],
};

export const L13: Lesson = {
  id: 'a0-13',
  level: 'A0',
  moduleId: 'a0-m4',
  number: 13,
  title: 'Числа до 1000 и цены',
  subtitle: 'tizenegy, huszonöt, száz, ezer — и «Сколько стоит?»',
  minutes: 15,
  goals: ['Строить любые числа до 1000', 'Понимать цены в форинтах', 'Спрашивать, сколько стоит'],
  vocab: ['tizenegy', 'húsz', 'huszonegy', 'harminc', 'negyven', 'ötven', 'száz', 'ezer', 'forint', 'hány', 'mennyi'],
  steps: [
    theory(
      'От 11 до 29: tizen- и huszon-',
      text(`
Венгерские числа строятся как конструктор: **десятки + единицы**, слитно.

У чисел 10 и 20 есть особые формы-приставки:
- **tíz** (10) → **tizen-** (11–19): tizenegy (11), tizenöt (15);
- **húsz** (20) → **huszon-** (21–29): huszonegy (21), huszonhét (27).

Обратите внимание: в приставках **краткие** i и u (tizen-, huszon-).
`),
      table(
        ['Число', 'По-венгерски'],
        [
          ['11', 'tizenegy'],
          ['12', 'tizenkettő'],
          ['15', 'tizenöt'],
          ['19', 'tizenkilenc'],
          ['20', 'húsz'],
          ['21', 'huszonegy'],
          ['25', 'huszonöt'],
        ],
        { huColumns: [1] },
      ),
    ),
    theory(
      'Десятки, сотни, тысячи',
      table(
        ['Число', 'По-венгерски', 'Число', 'По-венгерски'],
        [
          ['30', 'harminc', '100', 'száz'],
          ['40', 'negyven', '200', 'kétszáz'],
          ['50', 'ötven', '500', 'ötszáz'],
          ['60', 'hatvan', '1000', 'ezer'],
          ['70', 'hetven', '2000', 'kétezer'],
          ['80', 'nyolcvan', '', ''],
          ['90', 'kilencven', '', ''],
        ],
        { huColumns: [1, 3] },
      ),
      text(`
Начиная с 30, десятки просто присоединяют единицы: **harmincöt** (35), **negyvennyolc** (48), **kilencvenkilenc** (99).

Сотни и тысячи — тоже слитно: **százötven** (150), **háromszázhatvanöt** (365), **ezerkétszáz** (1200).

Правило письма: числа **до 2000** пишутся одним словом, а **после 2000** тысячи отделяются дефисом: **kétezer-huszonhat** (2026).
`),
      tip('info', 'Тренажёр чисел', 'Полный тренажёр с любыми числами до миллиарда и разбором каждого — в разделе «Грамматика → Числа».'),
    ),
    theory(
      'Сколько стоит?',
      examples([
        ['Mennyibe kerül?', 'Сколько стоит?'],
        ['Mennyi?', 'Сколько? (с меня)'],
        ['Ezer forint.', 'Тысяча форинтов.'],
        ['Ötszáz forint.', 'Пятьсот форинтов.'],
        ['Kétezer-ötszáz forint.', 'Две тысячи пятьсот форинтов.'],
      ]),
      text(`
**hány?** — «сколько?» о том, что можно посчитать поштучно: *Hány alma?* — Сколько яблок?
**mennyi?** — «сколько?» о неисчисляемом и о деньгах: *Mennyi?* — Сколько с меня?
`),
      dialogue([
        ['Покупатель', 'Jó napot! Mennyibe kerül a kenyér?', 'Добрый день! Сколько стоит хлеб?'],
        ['Продавец', 'Hatszáz forint.', 'Шестьсот форинтов.'],
        ['Покупатель', 'Kérek két kenyeret.', 'Мне два хлеба, пожалуйста.'],
        ['Продавец', 'Ezerkétszáz forint lesz.', 'С вас тысяча двести форинтов.'],
      ], 'В булочной'),
      tip('culture', 'Форинт', 'Венгерская валюта — **forint** (Ft, HUF). Монет меньше 5 форинтов нет: при оплате наличными сумма округляется до 0 или 5.'),
    ),
    ex({ type: 'choice', prompt: 'Как будет 15?', options: ['tízöt', 'tizenöt', 'tízenöt', 'ötten'], optionsLang: 'hu', answer: 1, tags: ['numbers'], explanation: '10 + единицы = tizen- + единицы: tizenöt. В приставке краткая i.' }),
    ex({ type: 'choice', prompt: 'Как будет 23?', options: ['húszhárom', 'huszonhárom', 'kettőhárom', 'huszhárom'], optionsLang: 'hu', answer: 1, tags: ['numbers'] }),
    ex({ type: 'choice', prompt: 'Какое число «negyvennyolc»?', hu: 'negyvennyolc', options: ['48', '84', '408', '14'], answer: 0, tags: ['numbers'] }),
    ex({ type: 'listen', audio: 'ötven', prompt: 'Какое число прозвучало?', options: ['15', '50', '500', '5'], answer: 1, tags: ['listening', 'numbers'] }),
    ex({ type: 'listen', audio: 'hetvenhét', prompt: 'Какое число прозвучало?', options: ['17', '67', '77', '70'], answer: 2, tags: ['listening', 'numbers'] }),
    ex({ type: 'listen', audio: 'Ezerkétszáz forint.', prompt: 'Сколько нужно заплатить?', options: ['1200 Ft', '2100 Ft', '1020 Ft', '200 Ft'], answer: 0, tags: ['listening', 'numbers'] }),
    writeNumber(12),
    writeNumber(21),
    writeNumber(99),
    writeNumber(350),
    ex({
      type: 'qte',
      situation: 'Вы на рынке и спросили цену яблок. Продавец отвечает:',
      line: 'Négyszázötven forint.',
      lineRu: 'Четыреста пятьдесят форинтов.',
      options: ['450 Ft', '540 Ft', '4050 Ft', '45 Ft'],
      answer: 0,
      seconds: 10,
      tags: ['numbers', 'listening', 'qte'],
    }),
    ex({ type: 'speak', text: 'Mennyibe kerül?', ru: 'Сколько стоит?', tags: ['speaking', 'numbers'] }),
    ex({ type: 'speak', text: 'huszonöt', ru: '25', tags: ['speaking', 'numbers'] }),
  ],
};

export const L14: Lesson = {
  id: 'a0-14',
  level: 'A0',
  moduleId: 'a0-m4',
  number: 14,
  title: 'Время и дни недели',
  subtitle: 'Hány óra van? Ma hétfő van.',
  minutes: 15,
  goals: ['Спрашивать и называть время', 'Знать дни недели и месяцы', 'Говорить «сегодня», «завтра», «вчера»'],
  vocab: ['óra', 'perc', 'fél', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap', 'ma', 'holnap', 'tegnap'],
  steps: [
    theory(
      'Который час?',
      examples([
        ['Hány óra van?', 'Который час?', 'букв. «Сколько часов есть?»'],
        ['Három óra van.', 'Три часа.'],
        ['Tíz óra van.', 'Десять часов.'],
        ['Két óra van.', 'Два часа.', 'két — перед существительным'],
      ]),
      text(`
Пять минут, полчаса, четверть — венгры, как и русские, считают **к следующему часу**:
`),
      table(
        ['Время', 'По-венгерски', 'Буквально'],
        [
          ['2:15', 'negyed három', 'четверть третьего'],
          ['2:30', 'fél három', 'половина третьего'],
          ['2:45', 'háromnegyed három', 'три четверти третьего'],
          ['7:30', 'fél nyolc', 'половина восьмого'],
        ],
        { huColumns: [1] },
      ),
      tip('russian', 'Почти как в русском', '«Половина третьего» = **fél három**. Логика та же, что в русском: считаем к следующему часу.'),
    ),
    theory(
      'Во сколько? Окончание -kor',
      text(`
Чтобы сказать «в такое-то время», к числу добавляют **-kor**. Это одно из немногих окончаний, которое **не подчиняется гармонии гласных** — оно всегда -kor:
`),
      examples([
        ['Hánykor?', 'Во сколько?'],
        ['ötkor', 'в пять'],
        ['hétkor', 'в семь'],
        ['fél nyolckor', 'в половине восьмого'],
      ]),
    ),
    theory(
      'Дни недели',
      table(
        ['День', 'По-венгерски', 'Происхождение'],
        [
          ['понедельник', 'hétfő', '«голова недели» (hét + fő)'],
          ['вторник', 'kedd', 'от старого слова «второй»'],
          ['среда', 'szerda', 'из славянского «среда»'],
          ['четверг', 'csütörtök', 'из славянского «четверг»'],
          ['пятница', 'péntek', 'из славянского «пятница»'],
          ['суббота', 'szombat', 'как и русское «суббота» — от «шаббат»'],
          ['воскресенье', 'vasárnap', '«базарный день» (vásár + nap)'],
        ],
        { huColumns: [1] },
      ),
      text(`
Дни недели и месяцы пишутся **со строчной буквы**.

Месяцы почти такие же, как в русском: **január, február, március, április, május, június, július, augusztus, szeptember, október, november, december**.
`),
      examples([
        ['Ma hétfő van.', 'Сегодня понедельник.'],
        ['Holnap kedd lesz.', 'Завтра будет вторник.'],
        ['Tegnap vasárnap volt.', 'Вчера было воскресенье.'],
      ], 'Сегодня, завтра, вчера'),
      tip('info', 'Заметили van, lesz, volt?', 'Это формы глагола «быть»: **van** — есть (сейчас), **volt** — был, **lesz** — будет. Подробнее — на уровне A1.'),
    ),
    ex({ type: 'choice', prompt: 'Как спросить, который час?', options: ['Hány óra van?', 'Mennyibe kerül?', 'Hány éves vagy?', 'Hol van?'], optionsLang: 'hu', answer: 0, tags: ['time'] }),
    ex({ type: 'choice', prompt: 'Сколько времени: «fél kilenc»?', hu: 'fél kilenc', options: ['9:30', '8:30', '8:15', '9:00'], answer: 1, tags: ['time'], explanation: 'fél kilenc — половина девятого, то есть 8:30.' }),
    ex({ type: 'choice', prompt: 'Сколько времени: «negyed öt»?', hu: 'negyed öt', options: ['4:15', '5:15', '4:45', '5:45'], answer: 0, tags: ['time'], explanation: 'negyed öt — четверть пятого, то есть 4:15.' }),
    ex({ type: 'choice', prompt: 'Какой день недели — «csütörtök»?', hu: 'csütörtök', options: ['вторник', 'среда', 'четверг', 'пятница'], answer: 2, tags: ['time', 'vocab'] }),
    ex({
      type: 'match',
      prompt: 'Соедините дни недели',
      pairs: [
        ['hétfő', 'понедельник'],
        ['kedd', 'вторник'],
        ['szerda', 'среда'],
        ['péntek', 'пятница'],
        ['vasárnap', 'воскресенье'],
      ],
      tags: ['time', 'vocab'],
    }),
    ex({
      type: 'match',
      prompt: 'Соедините',
      pairs: [
        ['ma', 'сегодня'],
        ['holnap', 'завтра'],
        ['tegnap', 'вчера'],
        ['óra', 'час'],
        ['perc', 'минута'],
      ],
      tags: ['time', 'vocab'],
    }),
    ex({ type: 'listen', audio: 'Fél három van.', prompt: 'Который час?', options: ['3:30', '2:30', '2:15', '3:00'], answer: 1, tags: ['listening', 'time'] }),
    ex({ type: 'input', prompt: 'Напишите по-венгерски: «Сегодня суббота.»', answers: ['Ma szombat van.'], lang: 'hu', tags: ['time', 'writing'] }),
    ex({
      type: 'build',
      prompt: 'Который час?',
      answer: 'Hány óra van?',
      distractors: ['kerül', 'perc'],
      tags: ['time', 'type.build'],
    }),
    ex({
      type: 'qte',
      situation: 'Прохожий спрашивает у вас время. На ваших часах 10:00.',
      line: 'Elnézést, hány óra van?',
      lineRu: 'Извините, который час?',
      options: ['Tíz óra van.', 'Tíz forint.', 'Tíz éves vagyok.', 'Hétfő van.'],
      answer: 0,
      seconds: 10,
      tags: ['time', 'qte'],
    }),
    ex({ type: 'speak', text: 'Hány óra van?', ru: 'Который час?', tags: ['speaking', 'time'] }),
    ex({ type: 'speak', text: 'Ma hétfő van.', ru: 'Сегодня понедельник.', tags: ['speaking', 'time'] }),
  ],
};
