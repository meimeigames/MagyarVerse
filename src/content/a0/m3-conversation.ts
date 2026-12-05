import type { Lesson } from '../types';
import { dialogue, ex, examples, table, text, theory, tip } from '../helpers';

/* ═══════════════ Модуль 3. Первые разговоры ═══════════════ */

export const L09: Lesson = {
  id: 'a0-09',
  level: 'A0',
  moduleId: 'a0-m3',
  number: 9,
  title: 'Приветствия и вежливость',
  subtitle: 'Szia, Jó napot, Viszontlátásra и правило «ты/вы»',
  minutes: 15,
  goals: [
    'Здороваться и прощаться в любое время суток',
    'Понять разницу между «ты» (tegezés) и «вы» (magázás)',
    'Благодарить, извиняться и просить',
  ],
  vocab: ['szia', 'sziasztok', 'jó reggelt', 'jó estét', 'jó éjszakát', 'viszontlátásra', 'viszlát', 'szívesen', 'kérem', 'bocsánat', 'elnézést'],
  steps: [
    theory(
      'Два мира: «ты» и «вы»',
      text(`
В венгерском, как и в русском, есть обращение на «ты» (**tegezés**) и на «вы» (**magázás**). От этого зависят даже приветствия!

- На **«ты»** говорят с друзьями, родственниками, детьми, ровесниками-студентами, часто с коллегами.
- На **«вы»** — с незнакомыми взрослыми, пожилыми людьми, продавцами, чиновниками, врачами.

Сегодня венгры переходят на «ты» быстрее, чем русские: в молодёжной среде и многих компаниях «ты» — норма. Но если сомневаетесь — начинайте с «вы».
`),
      table(
        ['Ситуация', 'На «ты»', 'На «вы»'],
        [
          ['Привет / здравствуйте', 'Szia!', 'Jó napot (kívánok)!'],
          ['Пока / до свидания', 'Szia! / Viszlát!', 'Viszontlátásra!'],
          ['Как дела?', 'Hogy vagy?', 'Hogy van?'],
          ['Пожалуйста (просьба)', 'kérlek', 'kérem'],
        ],
        { huColumns: [1, 2] },
      ),
    ),
    theory(
      'Приветствия по времени суток',
      examples([
        ['Jó reggelt!', 'Доброе утро!', 'примерно до 9–10 часов'],
        ['Jó napot!', 'Добрый день!', 'днём, универсально'],
        ['Jó estét!', 'Добрый вечер!', 'с наступлением вечера'],
        ['Jó éjszakát!', 'Спокойной ночи!', 'только при прощании перед сном'],
      ]),
      text(`
Слово **kívánok** («желаю») делает приветствие официальнее: **Jó napot kívánok!** — «Желаю доброго дня!». Так здороваются в магазине, в банке, у врача.

Одному другу говорят **Szia!**, а компании друзей — **Sziasztok!** Оба слова работают и как «привет», и как «пока».
`),
      tip('culture', 'Csókolom', 'Дети и подростки по традиции здороваются со взрослыми женщинами (а в деревнях и с пожилыми людьми) словом **Csókolom** — буквально «целую (вашу руку)». Взрослому иностранцу говорить так не нужно, но услышать это вы точно можете.'),
    ),
    theory(
      'Спасибо, пожалуйста, извините',
      examples([
        ['Köszönöm.', 'Спасибо.'],
        ['Köszönöm szépen.', 'Большое спасибо.'],
        ['Köszi.', 'Спасибо (разг.).'],
        ['Szívesen.', 'Пожалуйста (в ответ на спасибо).'],
        ['Kérem. / Kérlek.', 'Пожалуйста (просьба): на «вы» / на «ты».'],
        ['Bocsánat!', 'Извините! / Простите!'],
        ['Elnézést!', 'Извините! (чтобы привлечь внимание)'],
        ['Tessék!', 'Пожалуйста, возьмите! / Слушаю!'],
      ]),
      tip('russian', 'Ловушка «пожалуйста»', 'Русское «пожалуйста» переводится тремя разными словами: просьба — **kérem/kérlek**, ответ на «спасибо» — **szívesen**, когда что-то протягиваете — **tessék**.'),
    ),
    theory(
      'Как дела?',
      dialogue([
        ['Anna', 'Szia, Péter! Hogy vagy?', 'Привет, Петер! Как дела?'],
        ['Péter', 'Szia! Jól vagyok, köszönöm. És te?', 'Привет! Хорошо, спасибо. А ты?'],
        ['Anna', 'Én is jól vagyok.', 'У меня тоже всё хорошо.'],
        ['Péter', 'Na, szia!', 'Ну, пока!'],
        ['Anna', 'Szia!', 'Пока!'],
      ], 'Друзья (на «ты»)'),
      dialogue([
        ['Покупатель', 'Jó napot kívánok!', 'Добрый день!'],
        ['Продавец', 'Jó napot! Tessék?', 'Добрый день! Слушаю вас.'],
        ['Покупатель', 'Egy kávét kérek.', 'Кофе, пожалуйста.'],
        ['Продавец', 'Tessék.', 'Пожалуйста (возьмите).'],
        ['Покупатель', 'Köszönöm szépen. Viszontlátásra!', 'Большое спасибо. До свидания!'],
        ['Продавец', 'Viszontlátásra!', 'До свидания!'],
      ], 'В кафе (на «вы»)'),
    ),
    ex({
      type: 'choice',
      prompt: 'Вечер, вы входите в ресторан. Как поздороваться с официантом?',
      options: ['Szia!', 'Jó estét!', 'Jó éjszakát!', 'Sziasztok!'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['greetings', 'register'],
      explanation: 'С незнакомым человеком — на «вы»: Jó estét! Jó éjszakát говорят только перед сном, при прощании.',
    }),
    ex({
      type: 'choice',
      prompt: 'Вы входите в комнату, где сидят три ваших друга. Что сказать?',
      options: ['Szia!', 'Sziasztok!', 'Viszontlátásra!', 'Jó napot kívánok!'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['greetings', 'register'],
      explanation: 'Нескольким друзьям — Sziasztok!',
    }),
    ex({
      type: 'choice',
      prompt: 'Вам сказали «Köszönöm!». Что ответить?',
      options: ['Kérlek!', 'Szívesen!', 'Bocsánat!', 'Tessék!'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['greetings', 'politeness'],
      explanation: 'В ответ на благодарность говорят Szívesen — «пожалуйста, с удовольствием».',
    }),
    ex({
      type: 'choice',
      prompt: 'Как спросить пожилую соседку «Как поживаете?»',
      options: ['Hogy vagy?', 'Hogy van?', 'Mi újság?', 'Szia!'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['greetings', 'register'],
      explanation: 'На «вы» глагол стоит в 3-м лице: Hogy van? На «ты» — Hogy vagy?',
    }),
    ex({
      type: 'match',
      prompt: 'Соедините фразу с переводом',
      pairs: [
        ['Jó reggelt!', 'Доброе утро!'],
        ['Jó éjszakát!', 'Спокойной ночи!'],
        ['Viszontlátásra!', 'До свидания!'],
        ['Bocsánat!', 'Извините!'],
        ['Köszönöm szépen.', 'Большое спасибо.'],
      ],
      tags: ['greetings'],
    }),
    ex({
      type: 'qte',
      situation: 'Вы в булочной. Продавщица протягивает вам пакет и говорит:',
      line: 'Tessék!',
      lineRu: 'Пожалуйста, возьмите!',
      options: ['Köszönöm!', 'Szívesen!', 'Jó éjszakát!', 'Sziasztok!'],
      answer: 0,
      seconds: 8,
      tags: ['greetings', 'politeness', 'qte'],
      explanation: 'Когда вам что-то дают, благодарите: Köszönöm!',
    }),
    ex({ type: 'listen', audio: 'Jó estét!', prompt: 'Что вы услышали?', options: ['Доброе утро!', 'Добрый день!', 'Добрый вечер!', 'Спокойной ночи!'], answer: 2, tags: ['listening', 'greetings'] }),
    ex({ type: 'input', prompt: 'Напишите по-венгерски: «Большое спасибо.»', answers: ['Köszönöm szépen.', 'Köszönöm szépen!', 'Nagyon köszönöm.'], lang: 'hu', tags: ['greetings', 'writing'] }),
    ex({
      type: 'build',
      prompt: 'Доброе утро! (вежливо)',
      answer: 'Jó reggelt kívánok!',
      distractors: ['estét', 'vagy'],
      tags: ['greetings', 'type.build'],
    }),
    ex({ type: 'speak', text: 'Jó napot kívánok!', ru: 'Добрый день!', tags: ['speaking', 'greetings'] }),
    ex({ type: 'speak', text: 'Viszontlátásra!', ru: 'До свидания!', tags: ['speaking', 'greetings'] }),
  ],
};

export const L10: Lesson = {
  id: 'a0-10',
  level: 'A0',
  moduleId: 'a0-m3',
  number: 10,
  title: 'Знакомство',
  subtitle: 'Как тебя зовут? Откуда ты? Говоришь по-венгерски?',
  minutes: 15,
  goals: ['Представиться и спросить имя', 'Сказать, откуда вы', 'Рассказать, на каких языках говорите'],
  vocab: ['a nevem', 'hogy hívnak?', 'nagyon örülök', 'honnan jössz?', 'orosz', 'Oroszország', 'Magyarország', 'beszél', 'angolul', 'kicsit', 'én', 'te', 'is'],
  steps: [
    theory(
      'Как вас зовут?',
      examples([
        ['Hogy hívnak?', 'Как тебя зовут?', 'на «ты»'],
        ['Hogy hívják?', 'Как вас зовут?', 'на «вы»'],
        ['Mi a neved?', 'Как твоё имя?', 'на «ты»'],
        ['A nevem Anna.', 'Меня зовут Анна.', 'букв. «Имя моё — Анна»'],
        ['Anna vagyok.', 'Я Анна.'],
        ['Nagyon örülök!', 'Очень приятно!'],
      ]),
      tip('culture', 'Сначала фамилия', 'Венгры ставят **фамилию перед именем**: композитор Ференц Лист по-венгерски — **Liszt Ferenc**, а Анна Надь — **Nagy Anna**. Так пишут в документах и говорят официально.'),
    ),
    theory(
      'Откуда вы?',
      examples([
        ['Honnan jössz?', 'Откуда ты? (букв. «Откуда приходишь?»)'],
        ['Oroszországból jövök.', 'Я из России.'],
        ['Orosz vagyok.', 'Я русский / русская.'],
        ['Ő magyar.', 'Он венгр / она венгерка.'],
      ]),
      text(`
Обратите внимание:
- **orosz** — и «русский», и «русская»: у венгерских слов нет рода. А **ő** — это и «он», и «она».
- Названия национальностей и языков пишутся **со строчной буквы**: orosz, magyar, angol. Названия стран — с прописной: **Oroszország** (Россия), **Magyarország** (Венгрия). Слово **ország** значит «страна».
- Окончание **-ból/-ből** («из») мы подробно разберём на уровне A1. Пока запомните **Oroszországból** как готовую фразу.
`),
    ),
    theory(
      'На каком языке вы говорите?',
      examples([
        ['Beszélsz magyarul?', 'Ты говоришь по-венгерски?'],
        ['Beszél oroszul?', 'Вы говорите по-русски?'],
        ['Egy kicsit beszélek magyarul.', 'Я немного говорю по-венгерски.'],
        ['Beszélek oroszul és angolul.', 'Я говорю по-русски и по-английски.'],
        ['Én is.', 'Я тоже.'],
      ]),
      tip('info', 'Наречие вместо «на языке»', 'Языки по-венгерски — это наречия на **-ul/-ül**: oroszul (по-русски), magyarul (по-венгерски), angolul, németül. Окончание подчиняется гармонии гласных: **-ul** после задних гласных, **-ül** после передних.'),
      dialogue([
        ['Péter', 'Szia! Péter vagyok. Hogy hívnak?', 'Привет! Я Петер. Как тебя зовут?'],
        ['Olga', 'Szia! A nevem Olga.', 'Привет! Меня зовут Ольга.'],
        ['Péter', 'Nagyon örülök. Honnan jössz?', 'Очень приятно. Откуда ты?'],
        ['Olga', 'Oroszországból jövök. És te?', 'Я из России. А ты?'],
        ['Péter', 'Én magyar vagyok. Beszélsz magyarul?', 'Я венгр. Ты говоришь по-венгерски?'],
        ['Olga', 'Egy kicsit. Most tanulok.', 'Немного. Сейчас учу.'],
      ], 'На вечеринке'),
    ),
    ex({
      type: 'choice',
      prompt: 'Как ответить на вопрос «Hogy hívnak?»',
      hu: 'Hogy hívnak?',
      options: ['Jól vagyok.', 'A nevem Olga.', 'Oroszországból.', 'Köszönöm.'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['introductions'],
    }),
    ex({
      type: 'choice',
      prompt: 'Как по-венгерски «Я русская»?',
      options: ['Orosz vagyok.', 'Oroszul vagyok.', 'Oroszország vagyok.', 'Én oroszul.'],
      optionsLang: 'hu',
      answer: 0,
      tags: ['introductions'],
      explanation: 'orosz — русский/русская (прилагательное, без рода); oroszul — по-русски; Oroszország — Россия.',
    }),
    ex({
      type: 'choice',
      prompt: 'Как по-венгерски записывается имя «Анна Надь»?',
      options: ['Anna Nagy', 'Nagy Anna', 'nagy anna', 'Anna-Nagy'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['introductions', 'culture'],
      explanation: 'Венгры ставят фамилию первой: Nagy Anna.',
    }),
    ex({
      type: 'match',
      prompt: 'Соедините',
      pairs: [
        ['oroszul', 'по-русски'],
        ['magyarul', 'по-венгерски'],
        ['angolul', 'по-английски'],
        ['Magyarország', 'Венгрия'],
        ['Oroszország', 'Россия'],
      ],
      tags: ['introductions', 'vocab'],
    }),
    ex({
      type: 'build',
      prompt: 'Я немного говорю по-венгерски.',
      answer: 'Egy kicsit beszélek magyarul.',
      alternatives: ['Kicsit beszélek magyarul.', 'Beszélek egy kicsit magyarul.'],
      distractors: ['oroszul', 'vagyok'],
      tags: ['introductions', 'type.build'],
    }),
    ex({
      type: 'build',
      prompt: 'Меня зовут Анна.',
      answer: 'A nevem Anna.',
      distractors: ['vagy', 'hívnak'],
      tags: ['introductions', 'type.build'],
    }),
    ex({
      type: 'qte',
      situation: 'Незнакомый человек на вечеринке протягивает руку и говорит:',
      line: 'Szia, Gábor vagyok!',
      lineRu: 'Привет, я Габор!',
      options: ['Szia! Anna vagyok. Nagyon örülök!', 'Viszontlátásra!', 'Jó éjszakát!', 'Szívesen!'],
      answer: 0,
      seconds: 10,
      tags: ['introductions', 'qte'],
    }),
    ex({ type: 'listen', audio: 'Honnan jössz?', prompt: 'Что у вас спросили?', options: ['Откуда ты?', 'Как тебя зовут?', 'Как дела?', 'Где ты живёшь?'], answer: 0, tags: ['listening', 'introductions'] }),
    ex({ type: 'input', prompt: 'Ответьте по-венгерски: «Я из России.»', answers: ['Oroszországból jövök.', 'Oroszországból.', 'Oroszországból jöttem.'], lang: 'hu', tags: ['introductions', 'writing'] }),
    ex({ type: 'speak', text: 'Nagyon örülök!', ru: 'Очень приятно!', tags: ['speaking', 'introductions'] }),
    ex({ type: 'speak', text: 'Beszélek oroszul.', ru: 'Я говорю по-русски.', tags: ['speaking', 'introductions'] }),
  ],
};

export const L11: Lesson = {
  id: 'a0-11',
  level: 'A0',
  moduleId: 'a0-m3',
  number: 11,
  title: 'Фразы-спасатели',
  subtitle: 'Не понимаю, повторите, помедленнее, как это сказать?',
  minutes: 12,
  goals: ['Сказать, что не понимаете', 'Попросить повторить и говорить медленнее', 'Спросить значение слова'],
  vocab: ['nem értem', 'nem tudom', 'még egyszer', 'lassabban', 'hogy mondják magyarul?', 'mit jelent?', 'tessék', 'segítség', 'mosdó', 'hol'],
  steps: [
    theory(
      'Когда вы ничего не поняли',
      text(`
Эти фразы — ваш спасательный круг. С ними можно поддержать разговор, даже если вы знаете всего двадцать слов. Выучите их наизусть.
`),
      examples([
        ['Nem értem.', 'Я не понимаю.'],
        ['Nem tudom.', 'Я не знаю.'],
        ['Még egyszer, kérem!', 'Ещё раз, пожалуйста!'],
        ['Lassabban, kérem!', 'Помедленнее, пожалуйста!'],
        ['Tessék?', 'Простите, что? (с вопросительной интонацией)'],
        ['Hogy mondják magyarul?', 'Как это сказать по-венгерски?'],
        ['Mit jelent ez?', 'Что это значит?'],
        ['Beszél angolul?', 'Вы говорите по-английски?'],
      ]),
      tip('russian', 'Понимать или знать?', '**ért** — понимать (речь, смысл): *Nem értem* — «не понимаю». **tud** — знать (факт), уметь: *Nem tudom* — «не знаю». Не перепутайте!'),
    ),
    theory(
      'В трудной ситуации',
      examples([
        ['Segítség!', 'Помогите!'],
        ['Hol van a mosdó?', 'Где туалет?'],
        ['Elnézést, hol van a posta?', 'Извините, где почта?'],
        ['Bocsánat, eltévedtem.', 'Извините, я заблудился (заблудилась).'],
      ]),
      dialogue([
        ['Пожилая дама', 'Elnézést, hány óra van?', 'Извините, который час?'],
        ['Вы', 'Tessék? Lassabban, kérem!', 'Простите? Помедленнее, пожалуйста!'],
        ['Пожилая дама', 'Hány óra van?', 'Который час?'],
        ['Вы', 'Bocsánat, nem értem. Nem beszélek jól magyarul.', 'Извините, не понимаю. Я плохо говорю по-венгерски.'],
        ['Пожилая дама', 'Semmi baj!', 'Ничего страшного!'],
      ], 'На улице'),
      tip('culture', 'Венгры ценят попытку', 'Венгерский редко учат иностранцы, поэтому даже простое «Köszönöm!» вызывает улыбку. Не стесняйтесь говорить с ошибками — вам охотно помогут.'),
    ),
    ex({
      type: 'choice',
      prompt: 'Собеседник говорит слишком быстро. Что сказать?',
      options: ['Lassabban, kérem!', 'Köszönöm szépen!', 'Nem tudom.', 'Segítség!'],
      optionsLang: 'hu',
      answer: 0,
      tags: ['survival'],
    }),
    ex({
      type: 'choice',
      prompt: 'Как сказать «Я не понимаю»?',
      options: ['Nem tudom.', 'Nem értem.', 'Nem vagyok.', 'Nem kérem.'],
      optionsLang: 'hu',
      answer: 1,
      tags: ['survival'],
      explanation: 'értem — «понимаю», tudom — «знаю».',
    }),
    ex({
      type: 'choice',
      prompt: 'Вы не расслышали, что вам сказали. Какое короткое слово можно сказать с вопросительной интонацией?',
      options: ['Tessék?', 'Szia?', 'Szívesen?', 'Igen?'],
      optionsLang: 'hu',
      answer: 0,
      tags: ['survival'],
    }),
    ex({
      type: 'match',
      prompt: 'Соедините',
      pairs: [
        ['Nem tudom.', 'Я не знаю.'],
        ['Még egyszer, kérem!', 'Ещё раз, пожалуйста!'],
        ['Mit jelent ez?', 'Что это значит?'],
        ['Hol van a mosdó?', 'Где туалет?'],
        ['Segítség!', 'Помогите!'],
      ],
      tags: ['survival'],
    }),
    ex({
      type: 'qte',
      situation: 'Венгр быстро задаёт вам вопрос. Вы ничего не поняли. Ответьте!',
      line: 'Meg tudná mondani, merre van a Nyugati pályaudvar?',
      lineRu: 'Не подскажете, где Западный вокзал?',
      options: ['Bocsánat, nem értem. Lassabban, kérem!', 'Jó éjszakát!', 'Köszönöm, jól vagyok.', 'Szívesen!'],
      answer: 0,
      seconds: 10,
      tags: ['survival', 'qte'],
      explanation: 'Если не поняли — честно скажите об этом и попросите говорить медленнее.',
    }),
    ex({
      type: 'build',
      prompt: 'Извините, я не понимаю.',
      answer: 'Bocsánat, nem értem.',
      distractors: ['tudom', 'kérem'],
      tags: ['survival', 'type.build'],
    }),
    ex({ type: 'listen', audio: 'Még egyszer, kérem!', prompt: 'Что вы услышали?', options: ['Ещё раз, пожалуйста!', 'Помедленнее, пожалуйста!', 'Я не знаю.', 'Где туалет?'], answer: 0, tags: ['listening', 'survival'] }),
    ex({ type: 'dictation', audio: 'Nem értem.', ru: 'Я не понимаю.', answers: ['Nem értem.'], tags: ['listening', 'survival'] }),
    ex({ type: 'input', prompt: 'Напишите по-венгерски: «Где туалет?»', answers: ['Hol van a mosdó?', 'Hol van a WC?', 'Hol a mosdó?'], lang: 'hu', tags: ['survival', 'writing'] }),
    ex({ type: 'speak', text: 'Lassabban, kérem!', ru: 'Помедленнее, пожалуйста!', tags: ['speaking', 'survival'] }),
    ex({ type: 'speak', text: 'Hogy mondják magyarul?', ru: 'Как это сказать по-венгерски?', tags: ['speaking', 'survival'] }),
  ],
};
