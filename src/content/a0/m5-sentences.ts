import type { Lesson } from '../types';
import { dialogue, ex, examples, table, text, theory, tip } from '../helpers';

/* ═══════════════ Модуль 5. Первые предложения ═══════════════ */

export const L15: Lesson = {
  id: 'a0-15',
  level: 'A0',
  moduleId: 'a0-m5',
  number: 15,
  title: 'Это дом. Дом большой.',
  subtitle: 'ez/az, артикли a/az/egy и предложения без глагола',
  minutes: 15,
  goals: ['Говорить «Это …» и «Что это?»', 'Выбирать артикль a или az', 'Строить предложения «Дом большой»'],
  vocab: ['ez', 'az', 'a', 'mi', 'ki', 'nagy', 'kicsi', 'alma', 'autó', 'asztal', 'könyv', 'macska'],
  steps: [
    theory(
      'Что это? Это …',
      examples([
        ['Mi ez?', 'Что это?'],
        ['Ez egy ház.', 'Это дом.'],
        ['Ki ez?', 'Кто это?'],
        ['Ez Anna.', 'Это Анна.'],
        ['Mi az?', 'А что это (там)?'],
        ['Az egy macska.', 'То — кошка.'],
      ]),
      text(`
- **ez** — «это, этот» (близко), **az** — «то, тот» (далеко);
- **mi?** — «что?», **ki?** — «кто?»;
- **egy** — не только «один», но и **неопределённый артикль** («какой-то»): *Ez egy ház* — «Это (какой-то) дом».
`),
    ),
    theory(
      'Определённый артикль: a или az',
      text(`
В венгерском есть определённый артикль — он указывает на **известный, конкретный** предмет (как английское *the*). У него две формы:
- **a** — перед словом, которое начинается с **согласной**: *a ház, a kert, a macska*;
- **az** — перед словом, которое начинается с **гласной**: *az alma, az autó, az asztal*.
`),
      table(
        ['Перед согласной', 'Перед гласной'],
        [
          ['a ház — дом', 'az alma — яблоко'],
          ['a könyv — книга', 'az autó — машина'],
          ['a macska — кошка', 'az asztal — стол'],
        ],
      ),
      tip('russian', 'Зачем артикль?', 'В русском артиклей нет, поэтому сначала они кажутся лишними. Правило для начала: **egy** — когда предмет упоминается впервые («какой-то»), **a/az** — когда понятно, о каком предмете речь («тот самый»). *Ez egy ház. A ház nagy.* — «Это дом. Дом большой».'),
    ),
    theory(
      'Предложение без глагола',
      text(`
Когда мы говорим, **какой** предмет или **кто** он (в 3-м лице), глагол «быть» **не нужен** — как в русском:
`),
      examples([
        ['A ház nagy.', 'Дом большой.'],
        ['Az alma kicsi.', 'Яблоко маленькое.'],
        ['A könyv új.', 'Книга новая.'],
        ['Anna orosz.', 'Анна русская.'],
      ]),
      text(`
А вот если прилагательное стоит **перед** существительным, оно **не меняется** — ни по числу, ни по падежу: *nagy ház* — большой дом, *nagy házban* — в большом доме.
`),
      tip('warning', 'Не путайте', '**A ház nagy.** — «Дом большой» (утверждение). **a nagy ház** — «большой дом» (просто словосочетание).'),
    ),
    ex({ type: 'choice', prompt: 'Выберите артикль: ___ alma', options: ['a', 'az'], optionsLang: 'hu', answer: 1, tags: ['grammar.articles'], explanation: 'alma начинается с гласной → az.' }),
    ex({ type: 'choice', prompt: 'Выберите артикль: ___ könyv', options: ['a', 'az'], optionsLang: 'hu', answer: 0, tags: ['grammar.articles'], explanation: 'könyv начинается с согласной → a.' }),
    ex({ type: 'choice', prompt: 'Выберите артикль: ___ autó', options: ['a', 'az'], optionsLang: 'hu', answer: 1, tags: ['grammar.articles'] }),
    ex({ type: 'choice', prompt: 'Выберите артикль: ___ macska', options: ['a', 'az'], optionsLang: 'hu', answer: 0, tags: ['grammar.articles'] }),
    ex({
      type: 'choice',
      prompt: 'Как сказать «Дом большой»?',
      options: ['A ház nagy.', 'A nagy ház.', 'Nagy van a ház.', 'Ház a nagy.'],
      optionsLang: 'hu',
      answer: 0,
      tags: ['grammar.word-order', 'grammar.copula'],
      explanation: '«A nagy ház» — это словосочетание «большой дом», а не предложение.',
    }),
    ex({
      type: 'match',
      prompt: 'Соедините',
      pairs: [
        ['Mi ez?', 'Что это?'],
        ['Ki ez?', 'Кто это?'],
        ['Ez egy autó.', 'Это машина.'],
        ['Az alma kicsi.', 'Яблоко маленькое.'],
        ['a nagy asztal', 'большой стол'],
      ],
      tags: ['grammar.copula'],
    }),
    ex({ type: 'build', prompt: 'Это книга.', answer: 'Ez egy könyv.', distractors: ['az', 'van'], tags: ['grammar.articles', 'type.build'] }),
    ex({ type: 'build', prompt: 'Кошка маленькая.', answer: 'A macska kicsi.', distractors: ['az', 'nagy'], tags: ['grammar.copula', 'type.build'] }),
    ex({ type: 'input', prompt: 'Переведите: «Машина новая.»', answers: ['Az autó új.'], lang: 'hu', tags: ['grammar.copula', 'grammar.articles', 'writing'], hint: 'autó начинается с гласной' }),
    ex({ type: 'listen', audio: 'Ez egy asztal.', prompt: 'Что вы услышали?', options: ['Это стол.', 'Это стул.', 'Стол большой.', 'Что это?'], answer: 0, tags: ['listening'] }),
    ex({ type: 'speak', text: 'Mi ez? Ez egy alma.', ru: 'Что это? Это яблоко.', tags: ['speaking'] }),
  ],
};

export const L16: Lesson = {
  id: 'a0-16',
  level: 'A0',
  moduleId: 'a0-m5',
  number: 16,
  title: 'Я есть: местоимения и глагол «быть»',
  subtitle: 'én vagyok, te vagy, ő… и «Я хотел бы учить венгерский»',
  minutes: 15,
  goals: ['Знать личные местоимения', 'Спрягать глагол van в настоящем времени', 'Строить отрицание и вопрос'],
  vocab: ['én', 'te', 'ő', 'mi', 'ti', 'ők', 'ön', 'van', 'nem', 'szeretne', 'tanul'],
  steps: [
    theory(
      'Личные местоимения',
      table(
        ['Лицо', 'Местоимение', 'Перевод'],
        [
          ['1 ед.', 'én', 'я'],
          ['2 ед.', 'te', 'ты'],
          ['3 ед.', 'ő', 'он, она'],
          ['1 мн.', 'mi', 'мы'],
          ['2 мн.', 'ti', 'вы (на «ты», нескольким)'],
          ['3 мн.', 'ők', 'они'],
          ['вежл.', 'ön / önök', 'вы (одному / нескольким)'],
        ],
        { huColumns: [1] },
      ),
      tip('warning', 'Вежливое «вы» — это 3-е лицо', 'К собеседнику на «вы» обращаются через **ön** с глаголом в **3-м лице**, как будто говорят «он»: *Ön magyar?* — «Вы венгр?». Буквально — «Он венгр?».'),
    ),
    theory(
      'Глагол «быть» в настоящем времени',
      table(
        ['', 'Глагол', 'Пример'],
        [
          ['én', 'vagyok', 'Orosz vagyok. — Я русский.'],
          ['te', 'vagy', 'Magyar vagy? — Ты венгр?'],
          ['ő / ön', 'van', 'Ő magyar. — Он венгр.'],
          ['mi', 'vagyunk', 'Itt vagyunk. — Мы здесь.'],
          ['ti', 'vagytok', 'Hol vagytok? — Где вы?'],
          ['ők / önök', 'vannak', 'Ők orosz diákok. — Они русские студенты.'],
        ],
        { huColumns: [1] },
      ),
      text(`
**Важно:** в 3-м лице **van/vannak** пропускаются, когда говорим, **кто** или **какой** предмет: *Ő magyar*, *A ház nagy*. Но они нужны, когда говорим, **где** что-то находится: *Anna itt van* — «Анна здесь», *Hol van a mosdó?* — «Где туалет?».

Местоимение обычно **опускается** — лицо видно по глаголу: *Orosz vagyok* (а не *Én orosz vagyok*). Местоимение ставят для выделения: *Én orosz vagyok, ő magyar* — «**Я** русский, а **он** венгр».
`),
    ),
    theory(
      'Отрицание и вопрос',
      examples([
        ['Nem vagyok magyar.', 'Я не венгр.'],
        ['Nem vagyok fáradt.', 'Я не устал(а).'],
        ['Magyar vagy?', 'Ты венгр?', 'вопрос — только интонацией'],
        ['Igen, magyar vagyok.', 'Да, я венгр.'],
        ['Nem, nem vagyok magyar.', 'Нет, я не венгр.'],
      ]),
      text(`
- **nem** ставится прямо перед словом, которое отрицается;
- вопрос «да/нет» задаётся **интонацией**, без особых слов. Венгерская вопросительная интонация необычна: тон поднимается на предпоследнем слоге и падает на последнем. Послушайте примеры.
`),
    ),
    theory(
      'Моя первая фраза о себе',
      examples([
        ['Szeretnék magyarul tanulni.', 'Я хотел(а) бы учить венгерский.'],
        ['Szeretnék egy kávét.', 'Я хотел(а) бы кофе.'],
        ['Beszélek oroszul.', 'Я говорю по-русски.'],
        ['Most tanulok magyarul.', 'Сейчас я учу венгерский.'],
      ]),
      tip('info', 'Szeretnék — волшебное слово', '**Szeretnék** + инфинитив (форма на **-ni**) = «я хотел(а) бы что-то сделать»: *szeretnék enni* — хотел бы поесть, *szeretnék fizetni* — хотел бы заплатить. Это самый вежливый способ попросить.'),
      dialogue([
        ['Преподаватель', 'Jó napot! Ön orosz?', 'Добрый день! Вы русская?'],
        ['Olga', 'Igen, orosz vagyok.', 'Да, я русская.'],
        ['Преподаватель', 'Beszél magyarul?', 'Вы говорите по-венгерски?'],
        ['Olga', 'Még nem. De szeretnék magyarul tanulni.', 'Ещё нет. Но я хотела бы учить венгерский.'],
        ['Преподаватель', 'Nagyszerű! Itt van a könyv.', 'Отлично! Вот книга.'],
      ], 'На курсах'),
    ),
    ex({ type: 'choice', prompt: 'Én ___ orosz.', options: ['vagyok', 'vagy', 'van', 'vagyunk'], optionsLang: 'hu', answer: 0, tags: ['grammar.copula'] }),
    ex({ type: 'choice', prompt: 'Te ___ magyar?', options: ['vagyok', 'vagy', 'van', 'vagytok'], optionsLang: 'hu', answer: 1, tags: ['grammar.copula'] }),
    ex({ type: 'choice', prompt: 'Mi itt ___.', options: ['vannak', 'vagytok', 'vagyunk', 'van'], optionsLang: 'hu', answer: 2, tags: ['grammar.copula'] }),
    ex({ type: 'choice', prompt: 'Hol ___ a posta?', options: ['van', 'vagy', '— (ничего)', 'vannak'], optionsLang: 'hu', answer: 0, tags: ['grammar.copula'], explanation: 'Когда говорим о местонахождении («где»), van в 3-м лице обязателен: Hol van a posta?' }),
    ex({ type: 'choice', prompt: 'Péter ___ magyar.', options: ['van', 'vagy', '— (ничего)', 'vagyok'], optionsLang: 'hu', answer: 2, tags: ['grammar.copula'], explanation: 'Когда говорим, кто человек, van в 3-м лице опускается: Péter magyar.' }),
    ex({ type: 'choice', prompt: 'Как вежливо спросить «Вы говорите по-английски?»', options: ['Beszélsz angolul?', 'Beszél angolul?', 'Beszélek angolul?', 'Beszéltek angolul?'], optionsLang: 'hu', answer: 1, tags: ['register', 'grammar.verbs'], explanation: 'На «вы» (ön) — глагол в 3-м лице: beszél.' }),
    ex({
      type: 'match',
      prompt: 'Соедините местоимение и форму глагола',
      pairs: [
        ['én', 'vagyok'],
        ['te', 'vagy'],
        ['mi', 'vagyunk'],
        ['ti', 'vagytok'],
        ['ők', 'vannak'],
      ],
      tags: ['grammar.copula'],
    }),
    ex({ type: 'build', prompt: 'Я не венгр.', answer: 'Nem vagyok magyar.', distractors: ['van', 'vagy'], tags: ['grammar.copula', 'grammar.negation', 'type.build'] }),
    ex({ type: 'build', prompt: 'Я хотел бы учить венгерский.', answer: 'Szeretnék magyarul tanulni.', alternatives: ['Magyarul szeretnék tanulni.'], distractors: ['oroszul', 'vagyok'], tags: ['type.build'] }),
    ex({ type: 'input', prompt: 'Переведите: «Мы здесь.»', answers: ['Itt vagyunk.', 'Mi itt vagyunk.'], lang: 'hu', tags: ['grammar.copula', 'writing'] }),
    ex({
      type: 'qte',
      situation: 'Сотрудник в учреждении спрашивает вас:',
      line: 'Ön orosz?',
      lineRu: 'Вы русский / русская?',
      options: ['Igen, orosz vagyok.', 'Igen, orosz van.', 'Igen, oroszul vagy.', 'Szívesen.'],
      answer: 0,
      seconds: 10,
      tags: ['grammar.copula', 'qte'],
    }),
    ex({ type: 'speak', text: 'Szeretnék magyarul tanulni.', ru: 'Я хотел(а) бы учить венгерский.', tags: ['speaking'] }),
  ],
};

export const L17: Lesson = {
  id: 'a0-17',
  level: 'A0',
  moduleId: 'a0-m5',
  number: 17,
  title: 'Гармония гласных: первая практика',
  subtitle: 'Почему házban, но kertben, и házhoz, но kerthez и sörhöz',
  minutes: 16,
  goals: ['Определять, «задние» или «передние» гласные в слове', 'Выбирать -ban или -ben', 'Выбирать -hoz, -hez или -höz'],
  vocab: ['bolt', 'iskola', 'orvos', 'szék'],
  steps: [
    theory(
      'Три группы гласных',
      text(`
Вы уже знаете, что венгерские окончания меняются в зависимости от гласных в слове. Это и есть **гармония гласных** (*magánhangzó-harmónia*). Все гласные делятся на группы:
`),
      table(
        ['Группа', 'Гласные', 'Где образуются'],
        [
          ['Задние', 'a, á, o, ó, u, ú', 'в глубине рта'],
          ['Передние неогублённые', 'e, é, i, í', 'впереди, губы растянуты'],
          ['Передние огублённые', 'ö, ő, ü, ű', 'впереди, губы округлены'],
        ],
        { huColumns: [1] },
      ),
      text(`
Простое правило для начала:
- в слове есть **задние** гласные → **заднее** окончание: *ház → házban*;
- в слове только **передние** гласные → **переднее** окончание: *kert → kertben*.

Гласные **e, é, i, í** называют **нейтральными**: в словах вроде *papír* или *kávé* они не мешают задним гласным — *papírban, kávéban*.
`),
    ),
    theory(
      'Двухвариантные окончания: -ban / -ben',
      text(`
Окончание **-ban/-ben** значит «в» (внутри чего-то): *a házban* — в доме.
`),
      { type: 'suffixDemo', suffix: 'ban', words: ['ház', 'kert', 'bolt', 'szék', 'könyv', 'autó'] },
      tip('info', 'Удлинение a → á, e → é', 'Если слово кончается на **-a** или **-e**, перед окончанием гласная становится долгой: *iskola → iskolában*, *szoba → szobában*.'),
    ),
    theory(
      'Трёхвариантные окончания: -hoz / -hez / -höz',
      text(`
Окончание **-hoz/-hez/-höz** значит «к» (к кому-то, к чему-то): *az orvoshoz* — к врачу. У него **три** варианта: для слов с передними **огублёнными** гласными (ö, ő, ü, ű) в последнем слоге — **-höz**.
`),
      { type: 'suffixDemo', suffix: 'hoz', words: ['ház', 'orvos', 'kert', 'szék', 'sör', 'tűz'] },
      tip('russian', 'Как это запомнить', 'Окончание «подстраивается» под слово, чтобы его было удобно произносить: губы и язык не прыгают туда-сюда. Через пару недель практики вы будете выбирать окончание на слух, не думая о правилах. А тренажёр гармонии в разделе «Грамматика» будет подкидывать вам именно те слова, в которых вы ошибаетесь.'),
    ),
    ex({ type: 'choice', prompt: 'Какие гласные в слове «asztal» (стол)?', hu: 'asztal', options: ['задние', 'передние', 'смешанные'], answer: 0, tags: ['grammar.harmony'] }),
    ex({ type: 'choice', prompt: 'Выберите окончание: kert___ (в саду)', options: ['kertban', 'kertben'], optionsLang: 'hu', answer: 1, tags: ['grammar.harmony'] }),
    ex({ type: 'choice', prompt: 'Выберите окончание: bolt___ (в магазине)', options: ['boltban', 'boltben'], optionsLang: 'hu', answer: 0, tags: ['grammar.harmony'] }),
    ex({ type: 'choice', prompt: 'Выберите окончание: sör___ (к пиву)', options: ['sörhoz', 'sörhez', 'sörhöz'], optionsLang: 'hu', answer: 2, tags: ['grammar.harmony'], explanation: 'ö — передняя огублённая гласная → -höz.' }),
    ex({ type: 'ending', word: 'ház', ru: 'дом', suffix: 'ban', prompt: 'Где? В доме.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({ type: 'ending', word: 'kert', ru: 'сад', suffix: 'ban', prompt: 'Где? В саду.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({ type: 'ending', word: 'iskola', ru: 'школа', suffix: 'ban', prompt: 'Где? В школе.', tags: ['grammar.harmony', 'grammar.cases'], explanation: 'Конечная a удлиняется: iskola → iskolában.' }),
    ex({ type: 'ending', word: 'orvos', ru: 'врач', suffix: 'hoz', prompt: 'К кому? К врачу.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({ type: 'ending', word: 'szék', ru: 'стул', suffix: 'hoz', prompt: 'К чему? К стулу.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({ type: 'ending', word: 'tűz', ru: 'огонь', suffix: 'hoz', prompt: 'К чему? К огню.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({ type: 'build', prompt: 'Анна в школе.', answer: 'Anna az iskolában van.', alternatives: ['Az iskolában van Anna.'], distractors: ['iskolaben', 'a'], tags: ['grammar.harmony', 'type.build'] }),
  ],
};

export const L18: Lesson = {
  id: 'a0-18',
  level: 'A0',
  moduleId: 'a0-m5',
  number: 18,
  title: 'Итоговый тест уровня A0',
  subtitle: 'Проверьте всё, что вы узнали: звуки, фразы, числа, первые предложения',
  minutes: 15,
  isTest: true,
  goals: ['Проверить знания уровня A0', 'Найти темы для повторения'],
  vocab: [],
  steps: [
    theory(
      'Перед тестом',
      text(`
В тесте 20 заданий по всем темам уровня A0. Ошибки не страшны: после теста вы увидите результат, а слабые темы попадут в раздел «Мои ошибки» и в повторение.

Тест считается пройденным, если правильно выполнено **не меньше 70%** заданий с первой попытки.
`),
    ),
    ex({ type: 'choice', prompt: 'К какой языковой семье относится венгерский?', options: ['славянской', 'германской', 'уральской (финно-угорской)', 'тюркской'], answer: 2, tags: ['culture'] }),
    ex({ type: 'choice', prompt: 'На какой слог падает ударение в венгерском?', options: ['на первый', 'на последний', 'на предпоследний', 'на любой'], answer: 0, tags: ['pron.stress'] }),
    ex({ type: 'listen', audio: 'kár', prompt: 'Что вы услышали?', options: ['kar', 'kár'], optionsLang: 'hu', answer: 1, tags: ['listening', 'pron.vowel-length'] }),
    ex({ type: 'listen', audio: 'szó', prompt: 'Что вы услышали?', options: ['szó', 'só', 'zsó', 'csó'], optionsLang: 'hu', answer: 0, tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Как читается «cs»?', options: ['«ц»', '«ч»', '«с»', '«ш»'], answer: 1, tags: ['spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Как читается «gy»?', options: ['«г»', '«дь»', '«дж»', '«гй»'], answer: 1, tags: ['spelling.digraph'] }),
    ex({ type: 'dictation', audio: 'csésze', ru: 'чашка', answers: ['csésze'], tags: ['listening', 'spelling.digraph'] }),
    ex({ type: 'choice', prompt: 'Вечером в магазине вы прощаетесь с продавцом. Что сказать?', options: ['Szia!', 'Viszontlátásra!', 'Jó reggelt!', 'Sziasztok!'], optionsLang: 'hu', answer: 1, tags: ['greetings', 'register'] }),
    ex({ type: 'choice', prompt: 'Ответ на «Köszönöm!»:', options: ['Szívesen!', 'Kérlek!', 'Bocsánat!', 'Jó napot!'], optionsLang: 'hu', answer: 0, tags: ['greetings'] }),
    ex({ type: 'input', prompt: 'Переведите: «Я не понимаю.»', answers: ['Nem értem.'], lang: 'hu', tags: ['survival', 'writing'] }),
    ex({ type: 'input', prompt: 'Напишите число 47 словами.', answers: ['negyvenhét'], lang: 'hu', tags: ['numbers'] }),
    ex({ type: 'choice', prompt: 'Как сказать «три кофе»?', options: ['három kávék', 'három kávé', 'harmadik kávé', 'három kávét'], optionsLang: 'hu', answer: 1, tags: ['numbers', 'grammar.numerals'] }),
    ex({ type: 'choice', prompt: 'Сколько времени: «fél hét»?', options: ['7:30', '6:30', '6:15', '7:15'], answer: 1, tags: ['time'] }),
    ex({ type: 'choice', prompt: 'Выберите артикль: ___ étterem (ресторан)', options: ['a', 'az'], optionsLang: 'hu', answer: 1, tags: ['grammar.articles'] }),
    ex({ type: 'choice', prompt: 'Én ___ orosz.', options: ['van', 'vagy', 'vagyok', 'vagyunk'], optionsLang: 'hu', answer: 2, tags: ['grammar.copula'] }),
    ex({ type: 'build', prompt: 'Книга новая.', answer: 'A könyv új.', distractors: ['az', 'van'], tags: ['grammar.copula', 'type.build'] }),
    ex({ type: 'ending', word: 'bolt', ru: 'магазин', suffix: 'ban', prompt: 'Где? В магазине.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({ type: 'ending', word: 'kert', ru: 'сад', suffix: 'hoz', prompt: 'К чему? К саду.', tags: ['grammar.harmony', 'grammar.cases'] }),
    ex({
      type: 'match',
      prompt: 'Соедините',
      pairs: [
        ['hétfő', 'понедельник'],
        ['tegnap', 'вчера'],
        ['Hány óra van?', 'Который час?'],
        ['Mennyibe kerül?', 'Сколько стоит?'],
        ['Honnan jössz?', 'Откуда ты?'],
      ],
      tags: ['vocab'],
    }),
    ex({
      type: 'qte',
      situation: 'Вы в кафе. Официант подходит к столику:',
      line: 'Jó napot! Mit kér?',
      lineRu: 'Добрый день! Что желаете?',
      options: ['Egy kávét kérek.', 'Kávé vagyok.', 'Viszontlátásra!', 'Nem tudom, hol van.'],
      answer: 0,
      seconds: 10,
      tags: ['restaurant', 'qte'],
    }),
  ],
};
