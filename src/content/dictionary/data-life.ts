import type { RawSection } from './parse';

export const LIFE: RawSection[] = [
  {
    category: 'medicine',
    data: `
egészség | здоровье | n | A2
egészséges | здоровый | adj | A2
beteg | больной; пациент | adj | A1 | Beteg vagyok. = Я болен (больна).
betegség | болезнь | n | A2
fáj | болеть (о части тела) | v | A1 | Mi fáj? = Что болит? | inf: fájni
fájdalom | боль | n | B1
orvos | врач | n | A1 | Orvoshoz kell mennem. = Мне нужно к врачу. | мн. orvosok · вин. orvost
háziorvos | семейный врач, терапевт | n | A2 | | | В Венгрии сначала обращаются к háziorvos по месту жительства.
fogorvos | стоматолог | n | A2
láz | температура, жар | n | A2 | Lázas vagyok. = У меня температура.
lázas | с температурой | adj | A2
megfázás | простуда | n | A2
megfázik | простудиться | v | A2 | Megfáztam. = Я простудился (простудилась). | inf: megfázni
köhög | кашлять | v | A2 | | inf: köhögni
nátha | насморк | n | B1
influenza | грипп | n | A2
fejfájás | головная боль | n | A2
hasmenés | диарея | n | B1
hányinger | тошнота | n | B1
allergia | аллергия | n | B1
sérülés | травма | n | B1
vizsgálat | обследование, осмотр | n | B1
tünet | симптом | n | B1
egészségbiztosítás | медицинская страховка | n | B1
TAJ-kártya | карта медицинского страхования (TAJ) | n | B1 | | | TAJ — номер социального страхования в Венгрии.
mentő | скорая помощь | n | A2 | Hívjon mentőt! = Вызовите скорую!
`,
  },
  {
    category: 'hospital',
    data: `
kórház | больница | n | A1 | | мн. kórházak · вин. kórházat
rendelő | поликлиника, кабинет врача | n | A2
rendelési idő | часы приёма | phr | B1
ápoló | медбрат, медсестра | n | B1
nővér | медсестра | n | A1
beutaló | направление (к врачу) | n | B1
műtét | операция | n | B1
sürgősségi osztály | отделение неотложной помощи | phr | B1
osztály | отделение; класс | n | A2
vérvétel | забор крови | n | B1
recept | рецепт | n | A2
`,
  },
  {
    category: 'pharmacy',
    data: `
gyógyszertár | аптека | n | A2
patika | аптека (разг.) | n | A2
gyógyszer | лекарство | n | A2
tabletta | таблетка | n | A2
fájdalomcsillapító | обезболивающее | n | B1
lázcsillapító | жаропонижающее | n | B1
köhögés elleni szirup | сироп от кашля | phr | B1
vény nélkül | без рецепта | phr | B1
naponta háromszor | три раза в день | phr | A2
mellékhatás | побочный эффект | n | B2
kötszer | бинт, перевязочный материал | n | B1
`,
  },
  {
    category: 'work',
    data: `
munka | работа | n | A1 | Hol van a munkahelyed? = Где ты работаешь? | мн. munkák · вин. munkát
dolgozik | работать | v | A1 | Egy irodában dolgozom. = Я работаю в офисе. | inf: dolgozni; én dolgozom
munkahely | место работы | n | A2
állás | должность, вакансия | n | B1 | Állást keresek. = Я ищу работу.
munkatárs | коллега, сотрудник | n | A2
kolléga | коллега | n | A2
főnök | начальник | n | A2
cég | фирма, компания | n | A2
fizetés | зарплата | n | A2
munkaidő | рабочее время | n | B1
túlóra | сверхурочная работа | n | B1
szerződés | договор, контракт | n | B1 | Munkaszerződést írok alá. = Я подписываю трудовой договор.
munkaszerződés | трудовой договор | n | B1
állásinterjú | собеседование | n | B1
önéletrajz | резюме | n | B1
pályázik | подавать заявку (на вакансию, грант) | v | B1 | | inf: pályázni
felmond | увольняться (по своему желанию) | v | B2 | | inf: felmondani
munkanélküli | безработный | adj | B1
nyugdíj | пенсия | n | B1
nyugdíjas | пенсионер | n | B1
`,
  },
  {
    category: 'professions',
    data: `
tanár | учитель, преподаватель | n | A1 | A tanárom magyar. = Мой учитель — венгр. | мн. tanárok · вин. tanárt
orvos | врач | n | A1
ápoló | медбрат, медсестра | n | B1
mérnök | инженер | n | A1
programozó | программист | n | A1
informatikus | IT-специалист | n | A2
ügyvéd | адвокат | n | B1
bíró | судья | n | B1
rendőr | полицейский | n | A2
tűzoltó | пожарный | n | A2
eladó | продавец | n | A1
pincér | официант | n | A1
szakács | повар | n | A2
pék | пекарь | n | A2
sofőr | водитель | n | A2
pilóta | пилот | n | A2
újságíró | журналист | n | B1
író | писатель | n | A2
művész | художник, деятель искусства | n | B1
festő | художник (живописец); маляр | n | B1
zenész | музыкант | n | A2
színész | актёр | n | A2
fodrász | парикмахер | n | A2
titkár | секретарь | n | A2
könyvelő | бухгалтер | n | B1
közgazdász | экономист | n | B1
építész | архитектор | n | B1
fogorvos | стоматолог | n | A2
gyógyszerész | фармацевт | n | B1
villanyszerelő | электрик | n | B1
vízvezeték-szerelő | сантехник | n | B1
takarító | уборщик, уборщица | n | B1
postás | почтальон | n | A2
katona | солдат | n | B1
diák | ученик, студент | n | A1
`,
  },
  {
    category: 'office',
    data: `
iroda | офис | n | A1 | | мн. irodák · вин. irodát
számítógép | компьютер | n | A1 | | мн. számítógépek · вин. számítógépet
nyomtató | принтер | n | A2
papír | бумага | n | A1
toll | ручка; перо | n | A1 | | мн. tollak · вин. tollat
ceruza | карандаш | n | A1
füzet | тетрадь | n | A1
mappa | папка | n | A2
értekezlet | совещание | n | B1
megbeszélés | обсуждение, встреча | n | B1 | Délután megbeszélésünk van. = После обеда у нас встреча.
e-mail | электронное письмо | n | A1
határidő | срок | n | B1
feladat | задача, задание | n | A2
jelentés | отчёт; значение | n | B1
irodaszer | канцтовары | n | B2
`,
  },
  {
    category: 'business',
    data: `
üzlet | бизнес; сделка; магазин | n | A2
vállalat | предприятие | n | B1
vállalkozás | предпринимательство, бизнес | n | B1
ügyfél | клиент | n | B1
partner | партнёр | n | B1
ajánlat | предложение (коммерческое) | n | B1
számla | счёт (фактура) | n | A1
bevétel | доход, выручка | n | B2
kiadás | расход; издание | n | B2
nyereség | прибыль | n | B2
veszteség | убыток | n | B2
befektetés | инвестиция | n | B2
piac | рынок | n | A1
termék | продукт, товар | n | B1
szolgáltatás | услуга | n | B1
tárgyalás | переговоры | n | B2
`,
  },
  {
    category: 'education',
    data: `
tanul | учиться, учить | v | A0 | Magyarul tanulok. = Я учу венгерский. | inf: tanulni; én tanulok
tanít | учить, преподавать | v | A1 | | inf: tanítani
tanulás | учёба | n | A2
oktatás | образование, обучение | n | B1
nyelvtanfolyam | языковые курсы | n | A2
tanfolyam | курс(ы) | n | A2
lecke | урок (учебный материал) | n | A1
óra | урок, занятие; час | n | A0
vizsga | экзамен | n | A2 | Holnap vizsgám van. = Завтра у меня экзамен.
dolgozat | контрольная работа | n | B1
jegy² | оценка (школьная) | n | A1 | | | В Венгрии пятибалльная система: 5 (jeles) — лучшая оценка.
bizonyítvány | аттестат, свидетельство | n | B1
nyelvtan | грамматика | n | A2
szó | слово | n | A1 | Mit jelent ez a szó? = Что значит это слово? | мн. szavak · вин. szót
szótár | словарь | n | A1
mondat | предложение | n | A1
kérdés | вопрос | n | A1
válasz | ответ | n | A1
hiba | ошибка | n | A1
gyakorlat | упражнение; практика | n | A2
házi feladat | домашнее задание | phr | A2
ért | понимать | v | A0 | Nem értem. = Я не понимаю. | inf: érteni; én értek
tud | знать; уметь, мочь | v | A1 | Tudsz magyarul? = Ты знаешь венгерский? | inf: tudni
felejt | забывать | v | A2 | | inf: felejteni
ismétel | повторять | v | A2 | Ismételje meg, kérem! = Повторите, пожалуйста! | inf: ismételni
`,
  },
  {
    category: 'university',
    data: `
egyetem | университет | n | A1 | Az egyetemen tanulok. = Я учусь в университете. | мн. egyetemek · вин. egyetemet
főiskola | институт, колледж | n | B1
egyetemista | студент университета | n | A2
hallgató | студент; слушатель | n | B1
kar² | факультет | n | B1
előadás | лекция; спектакль | n | B1
szeminárium | семинар | n | B1
félév | семестр | n | B1
ösztöndíj | стипендия | n | B1
kollégium | общежитие | n | B1
diákigazolvány | студенческий билет | n | B1
szakdolgozat | дипломная работа | n | B2
diploma | диплом | n | B1
professzor | профессор | n | B1
`,
  },
  {
    category: 'school',
    data: `
iskola | школа | n | A1 | | мн. iskolák · вин. iskolát
óvoda | детский сад | n | A2
általános iskola | общеобразовательная школа (1–8 классы) | phr | B1
gimnázium | гимназия (старшая школа) | n | B1
osztály | класс | n | A2
osztálytárs | одноклассник | n | A2
tanóra | школьный урок | n | B1
szünet | перемена; каникулы | n | A2
tábla | доска | n | A1
tankönyv | учебник | n | A2
iskolatáska | школьный портфель | n | A2
matematika | математика | n | A2
történelem | история (предмет) | n | A2
földrajz | география | n | B1
`,
  },
  {
    category: 'technology',
    data: `
technológia | технология | n | B1
gép | машина, аппарат | n | A1
telefon | телефон | n | A0 | | мн. telefonok · вин. telefont
mobil | мобильный телефон | n | A1
okostelefon | смартфон | n | A2
töltő | зарядное устройство | n | A2 | Van töltőd? = У тебя есть зарядка?
akkumulátor | аккумулятор | n | B1
képernyő | экран | n | B1
alkalmazás | приложение | n | A2
app | приложение (разг.) | n | A2
mesterséges intelligencia | искусственный интеллект | phr | B1
robot | робот | n | B1
feltalál | изобретать | v | B2 | | inf: feltalálni
`,
  },
  {
    category: 'computers',
    data: `
laptop | ноутбук | n | A1
billentyűzet | клавиатура | n | B1
egér | мышь (компьютерная; животное) | n | A2
program | программа | n | A2
fájl | файл | n | A2
mappa | папка | n | A2
ment | сохранять; спасать | v | B1 | Mentsd el a fájlt! = Сохрани файл! | inf: menteni
töröl | удалять | v | B1 | | inf: törölni
letölt | скачивать | v | A2 | | inf: letölteni
feltölt | загружать (на сервер); заряжать | v | A2 | | inf: feltölteni
jelszó | пароль | n | A2
felhasználónév | имя пользователя | n | B1
bejelentkezik | входить (в систему) | v | B1 | | inf: bejelentkezni
`,
  },
  {
    category: 'internet',
    data: `
internet | интернет | n | A1
wifi | вайфай | n | A1 | Mi a jelszó a wifihez? = Какой пароль от вайфая?
honlap | сайт | n | A2
weboldal | веб-страница | n | A2
közösségi média | социальные сети | phr | B1
üzenet | сообщение | n | A1 | Írj üzenetet! = Напиши сообщение!
ír | писать | v | A1 | | inf: írni; én írok
keres | искать | v | A1 | | inf: keresni
link | ссылка | n | A2
online | онлайн | adv | A1
megoszt | делиться (в сети) | v | B1 | | inf: megosztani
posztol | публиковать пост | v | B1 | | inf: posztolni
lájkol | лайкать | v | B1 | | inf: lájkolni
`,
  },
  {
    category: 'games',
    data: `
játék | игра; игрушка | n | A1
játszik | играть | v | A1 | A gyerekek a parkban játszanak. = Дети играют в парке. | inf: játszani; én játszom
társasjáték | настольная игра | n | B1
kártyajáték | карточная игра | n | B1
sakk | шахматы | n | A2
videojáték | видеоигра | n | A2
hobbi | хобби | n | A1 | Mi a hobbid? = Какое у тебя хобби?
szabadidő | свободное время | n | A2
olvas | читать | v | A0 | Szeretek olvasni. = Я люблю читать. | inf: olvasni; én olvasok
kirándul | ходить в поход, на экскурсию | v | A2 | | inf: kirándulni
`,
  },
  {
    category: 'sport',
    data: `
sport | спорт | n | A1 | Milyen sportot űzöl? = Каким спортом ты занимаешься?
sportol | заниматься спортом | v | A1 | | inf: sportolni
foci | футбол (разг.) | n | A1
labdarúgás | футбол (офиц.) | n | B1
kosárlabda | баскетбол | n | A2
kézilabda | гандбол | n | A2
vízilabda | водное поло | n | A2 | | | Водное поло — один из самых успешных видов спорта Венгрии.
úszás | плавание | n | A2
úszik | плавать | v | A1 | | inf: úszni; én úszom
fut | бегать | v | A1 | Minden reggel futok. = Каждое утро я бегаю. | inf: futni
futás | бег | n | A2
tenisz | теннис | n | A2
síel | кататься на лыжах | v | B1 | | inf: síelni
edzés | тренировка | n | A2
edző | тренер | n | A2
konditerem | тренажёрный зал | n | B1
csapat | команда | n | A2
meccs | матч | n | A2
labda | мяч | n | A1
nyer | выигрывать | v | A2 | | inf: nyerni
veszít | проигрывать | v | A2 | | inf: veszíteni
gól | гол | n | A2
olimpia | Олимпийские игры | n | B1
`,
  },
];
