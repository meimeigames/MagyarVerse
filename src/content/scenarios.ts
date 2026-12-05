import type { CefrLevel } from './types';

/**
 * Сценарии разговорной практики с ИИ.
 * `role` и `situation` попадают в системный промпт; всё остальное — в интерфейс.
 */
export interface Scenario {
  id: string;
  title: string;
  icon: string;
  level: CefrLevel;
  /** Описание для ученика (рус.). */
  description: string;
  /** Кого играет ИИ (для промпта). */
  role: string;
  /** Ситуация (для промпта). */
  situation: string;
  /** Задача ученика (рус.) — показывается в интерфейсе и передаётся ИИ. */
  goal: string;
  /** Первая реплика ИИ. */
  opening: { hu: string; ru: string };
  /** Полезные фразы-подсказки. */
  phrases: [string, string][];
  /** Тон: на «ты» или на «вы». */
  register: 'te' | 'ön';
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'cafe',
    title: 'В кафе',
    icon: '☕',
    level: 'A0',
    description: 'Закажите кофе и десерт, спросите цену и расплатитесь.',
    role: 'a friendly waiter in a small café in Budapest',
    situation: 'The student has just sat down at a table. Take their order, answer questions about prices, and bring the bill when asked.',
    goal: 'Заказать напиток и что-нибудь к нему, узнать цену и попросить счёт.',
    opening: { hu: 'Jó napot! Mit kér?', ru: 'Добрый день! Что желаете?' },
    phrases: [
      ['Egy kávét kérek.', 'Кофе, пожалуйста.'],
      ['Mennyibe kerül?', 'Сколько стоит?'],
      ['A számlát, kérem.', 'Счёт, пожалуйста.'],
      ['Kártyával fizethetek?', 'Можно заплатить картой?'],
    ],
    register: 'ön',
  },
  {
    id: 'meeting',
    title: 'Знакомство',
    icon: '🤝',
    level: 'A0',
    description: 'Познакомьтесь с венгерским студентом на вечеринке.',
    role: 'a Hungarian university student named Bence at a friendly party',
    situation: 'You meet the student for the first time. Ask their name, where they are from, what languages they speak and why they learn Hungarian.',
    goal: 'Представиться, рассказать, откуда вы, и задать собеседнику хотя бы два вопроса.',
    opening: { hu: 'Szia! Bence vagyok. Hogy hívnak?', ru: 'Привет! Я Бенце. Как тебя зовут?' },
    phrases: [
      ['A nevem …', 'Меня зовут …'],
      ['Oroszországból jövök.', 'Я из России.'],
      ['Egy kicsit beszélek magyarul.', 'Я немного говорю по-венгерски.'],
      ['És te?', 'А ты?'],
    ],
    register: 'te',
  },
  {
    id: 'shop',
    title: 'В магазине',
    icon: '🛒',
    level: 'A1',
    description: 'Купите продукты на рынке или в магазине.',
    role: 'a market seller at the Great Market Hall (Nagycsarnok) in Budapest',
    situation: 'The student wants to buy fruit and vegetables. Offer products, tell prices in forints, ask how much they want.',
    goal: 'Купить три разных продукта, узнать цены и количество.',
    opening: { hu: 'Jó napot! Mit adhatok?', ru: 'Добрый день! Что вам дать?' },
    phrases: [
      ['Kérek egy kiló almát.', 'Мне килограмм яблок.'],
      ['Mennyibe kerül a paradicsom?', 'Сколько стоят помидоры?'],
      ['Ennyi elég, köszönöm.', 'Этого достаточно, спасибо.'],
    ],
    register: 'ön',
  },
  {
    id: 'directions',
    title: 'Как пройти?',
    icon: '🧭',
    level: 'A1',
    description: 'Спросите дорогу у прохожего.',
    role: 'a helpful passer-by on a street in central Budapest',
    situation: 'The student is lost and asks how to get somewhere (metro, post office, a square). Give simple directions: straight, left, right, near, far.',
    goal: 'Узнать, как добраться до нужного места, и переспросить, если не поняли.',
    opening: { hu: 'Segíthetek valamiben?', ru: 'Могу чем-то помочь?' },
    phrases: [
      ['Elnézést, hol van a metró?', 'Извините, где метро?'],
      ['Messze van?', 'Это далеко?'],
      ['Balra vagy jobbra?', 'Налево или направо?'],
      ['Lassabban, kérem!', 'Помедленнее, пожалуйста!'],
    ],
    register: 'ön',
  },
  {
    id: 'doctor',
    title: 'У врача',
    icon: '🩺',
    level: 'A2',
    description: 'Расскажите врачу, что вас беспокоит.',
    role: 'a general practitioner (háziorvos) in a Hungarian clinic',
    situation: 'The student feels ill. Ask about symptoms, how long they have had them, allergies; give simple advice.',
    goal: 'Описать симптомы, ответить на вопросы врача и понять рекомендации.',
    opening: { hu: 'Jó napot! Mi a panasza?', ru: 'Добрый день! На что жалуетесь?' },
    phrases: [
      ['Fáj a fejem.', 'У меня болит голова.'],
      ['Lázas vagyok.', 'У меня температура.'],
      ['Két napja beteg vagyok.', 'Я болею два дня.'],
    ],
    register: 'ön',
  },
  {
    id: 'flat',
    title: 'Аренда квартиры',
    icon: '🏠',
    level: 'A2',
    description: 'Позвоните арендодателю и узнайте о квартире.',
    role: 'a landlord renting out a flat in Budapest',
    situation: 'The student calls about a flat listing. Answer about rent, utilities (rezsi), deposit (kaució), size and when it can be viewed.',
    goal: 'Узнать цену, коммунальные платежи, залог и договориться о просмотре.',
    opening: { hu: 'Halló, tessék!', ru: 'Алло, слушаю!' },
    phrases: [
      ['A hirdetés miatt hívom.', 'Я звоню по объявлению.'],
      ['Mennyi a rezsi?', 'Сколько коммунальные платежи?'],
      ['Mikor lehet megnézni?', 'Когда можно посмотреть?'],
    ],
    register: 'ön',
  },
  {
    id: 'job',
    title: 'Собеседование',
    icon: '💼',
    level: 'B1',
    description: 'Пройдите собеседование на работу в венгерской компании.',
    role: 'an HR manager at a Hungarian company',
    situation: 'Conduct a short job interview: experience, strengths, language skills, salary expectations, start date.',
    goal: 'Рассказать о себе и опыте, ответить на вопросы и задать свои.',
    opening: { hu: 'Jó napot kívánok! Kérem, mutatkozzon be röviden.', ru: 'Здравствуйте! Пожалуйста, коротко представьтесь.' },
    phrases: [
      ['Öt éve dolgozom informatikusként.', 'Я пять лет работаю IT-специалистом.'],
      ['Mikor kezdhetnék?', 'Когда я мог(ла) бы начать?'],
    ],
    register: 'ön',
  },
  {
    id: 'free',
    title: 'Свободный разговор',
    icon: '💬',
    level: 'A1',
    description: 'Разговор на любую тему: о погоде, хобби, планах.',
    role: 'a friendly Hungarian conversation partner named Zsófi',
    situation: 'Have a casual conversation on any everyday topic the student chooses. Ask follow-up questions to keep the conversation going.',
    goal: 'Поддерживать разговор: отвечать и задавать встречные вопросы.',
    opening: { hu: 'Szia! Mi újság?', ru: 'Привет! Что нового?' },
    phrases: [
      ['Semmi különös.', 'Ничего особенного.'],
      ['És veled mi újság?', 'А у тебя что нового?'],
    ],
    register: 'te',
  },
];

export const SCENARIO_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));
