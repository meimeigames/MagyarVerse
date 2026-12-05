import type { RawSection } from './parse';

export const WORLD: RawSection[] = [
  {
    category: 'nature',
    data: `
természet | природа | n | A2 | Szeretem a természetet. = Я люблю природу.
fa | дерево | n | A1 | | мн. fák · вин. fát
virág | цветок | n | A1 | | мн. virágok · вин. virágot
rózsa | роза | n | A1 | | мн. rózsák · вин. rózsát
fű | трава | n | A2
erdő | лес | n | A1 | | мн. erdők · вин. erdőt
hegy | гора | n | A1 | | мн. hegyek · вин. hegyet | Самая высокая точка Венгрии — гора Кекеш (1014 м).
domb | холм | n | A2
völgy | долина | n | B1
folyó | река | n | A1 | A Duna Budapesten folyik keresztül. = Дунай протекает через Будапешт. | мн. folyók · вин. folyót
Duna | Дунай | n | A1 | | | Дунай делит Будапешт на Буду и Пешт.
Tisza | Тиса | n | A2
Balaton | Балатон (озеро) | n | A1 | Nyáron a Balatonon nyaralunk. = Летом мы отдыхаем на Балатоне. | | Крупнейшее озеро Центральной Европы; говорят «a Balatonon» — «на Балатоне».
tó | озеро | n | A1 | | мн. tavak · вин. tavat
tenger | море | n | A1 | | мн. tengerek · вин. tengert
part | берег | n | A2
sziget | остров | n | A2 | Margitsziget = остров Маргит
ég | небо | n | A1 | | мн. egek · вин. eget
föld | земля | n | A1 | | мн. földek · вин. földet
kő | камень | n | A2 | | мн. kövek · вин. követ
homok | песок | n | B1
barlang | пещера | n | B1
mező | поле, луг | n | B1
táj | пейзаж, местность | n | B1
környezet | окружающая среда | n | B1
`,
  },
  {
    category: 'animals',
    data: `
állat | животное | n | A1 | | мн. állatok · вин. állatot
kutya | собака | n | A0 | Van egy kutyám. = У меня есть собака. | мн. kutyák · вин. kutyát
macska | кошка | n | A0 | | мн. macskák · вин. macskát
cica | котёнок, киска | n | A1
ló | лошадь | n | A1 | | мн. lovak · вин. lovat
tehén | корова | n | A1
disznó | свинья | n | A2
malac | поросёнок | n | A2
birka | овца | n | A2
kecske | коза | n | A2
tyúk | курица (живая) | n | A2
kakas | петух | n | A2
kacsa | утка | n | A2
liba | гусь | n | A2
madár | птица | n | A1 | | мн. madarak · вин. madarat
hal | рыба | n | A1
egér | мышь | n | A2
nyúl | кролик, заяц | n | A2
medve | медведь | n | A2
farkas | волк | n | A2
róka | лиса | n | A2
őz | косуля | n | B1
szarvas | олень | n | B1
kígyó | змея | n | B1
béka | лягушка | n | B1
méh | пчела | n | B1
pók | паук | n | B1
légy | муха | n | B1
szúnyog | комар | n | B1
gólya | аист | n | B1
sas | орёл | n | B1
pulyka | индейка | n | B1
oroszlán | лев | n | A2
elefánt | слон | n | A2
majom | обезьяна | n | A2
háziállat | домашнее животное | n | A2
vizsla | венгерская легавая (порода собак) | n | B1 | | | Национальные породы собак Венгрии: vizsla, puli, komondor.
`,
  },
  {
    category: 'weather',
    data: `
idő | погода; время | n | A1 | Milyen az idő? = Какая погода?
időjárás | погода (метеорологическая) | n | A2
időjárás-jelentés | прогноз погоды | n | B1
meleg | тёплый; тепло, жарко | adj | A1 | Meleg van. = Тепло.
hideg | холодный; холодно | adj | A1 | Nagyon hideg van. = Очень холодно.
hőség | жара | n | B1
nap | солнце; день | n | A0
napos | солнечный | adj | A1
süt a nap | светит солнце | phr | A1 | Ma süt a nap. = Сегодня светит солнце.
eső | дождь | n | A1 | | мн. esők · вин. esőt
esik | идти (о дожде, снеге); падать | v | A1 | Esik az eső. = Идёт дождь. | inf: esni
esős | дождливый | adj | A2
hó | снег | n | A1 | Esik a hó. = Идёт снег. | мн. havak · вин. havat
havazik | идёт снег | v | A2
szél | ветер | n | A1 | Fúj a szél. = Дует ветер. | мн. szelek · вин. szelet
szeles | ветреный | adj | A2
felhő | облако | n | A2 | | мн. felhők · вин. felhőt
felhős | облачный | adj | A2
köd | туман | n | A2
vihar | гроза, буря | n | A2
villámlik | сверкает молния | v | B1
dörög | гремит гром | v | B1
fok | градус | n | A1 | Huszonöt fok van. = Двадцать пять градусов.
fagy | мороз | n | B1
jég | лёд | n | A2
szivárvány | радуга | n | B1
`,
  },
  {
    category: 'politics',
    data: `
politika | политика | n | B1
kormány | правительство | n | B1
miniszterelnök | премьер-министр | n | B1
köztársasági elnök | президент республики | phr | B1
parlament | парламент | n | B1 | | | Здание венгерского парламента — одно из самых больших в Европе.
Országgyűlés | Государственное собрание (парламент Венгрии) | n | B2
választás | выборы; выбор | n | B1
párt | партия | n | B1
szavaz | голосовать | v | B1 | | inf: szavazni
törvény | закон | n | B1
demokrácia | демократия | n | B1
ellenzék | оппозиция | n | B2
állampolgár | гражданин | n | B1
állampolgárság | гражданство | n | B1
Európai Unió | Европейский союз | phr | B1
`,
  },
  {
    category: 'economy',
    data: `
gazdaság | экономика | n | B1
infláció | инфляция | n | B1
munkanélküliség | безработица | n | B2
költségvetés | бюджет | n | B2
export | экспорт | n | B1
import | импорт | n | B1
ipar | промышленность | n | B1
mezőgazdaság | сельское хозяйство | n | B1
fejlődés | развитие | n | B1
válság | кризис | n | B2
`,
  },
  {
    category: 'history',
    data: `
történelem | история | n | A2
honfoglalás | обретение родины (приход венгров в Карпатский бассейн, 895–896) | n | B1 | | | Ключевое событие венгерской истории.
király | король | n | A2 | Szent István az első magyar király. = Святой Иштван — первый венгерский король.
királyság | королевство | n | B1
háború | война | n | B1
béke | мир (отсутствие войны) | n | B1
forradalom | революция | n | B1 | | | Революции 1848 и 1956 годов — главные даты новой истории Венгрии.
szabadságharc | освободительная война | n | B2
török hódoltság | османское владычество (XVI–XVII вв.) | phr | B2
kiegyezés | компромисс 1867 года (Австро-Венгрия) | n | B2
rendszerváltás | смена режима (1989–1990) | n | B2
trianoni békeszerződés | Трианонский договор (1920) | phr | B2
vár | крепость, замок | n | A2 | A Budai Vár = Будайская крепость
évszázad | век | n | B1
`,
  },
  {
    category: 'culture',
    data: `
kultúra | культура | n | A2
hagyomány | традиция | n | B1
szokás | обычай, привычка | n | B1
nemzeti ünnep | национальный праздник | phr | B1
farsang | масленица, карнавальный сезон | n | B1
busójárás | бусояраш (карнавал в Мохаче) | n | B2
népviselet | народный костюм | n | B2
népzene | народная музыка | n | B1
néptánc | народный танец | n | B1
táncház | танцхаз (вечер народных танцев) | n | B2
pogácsa | погача (солёная булочка) | n | A2
Hungarikum | хунгарикум (национальное достояние Венгрии) | n | B2
koccint | чокаться | v | B1 | | inf: koccintani | По традиции венгры не чокаются пивом: легенда связывает этот обычай с событиями 1849 года.
`,
  },
  {
    category: 'art',
    data: `
művészet | искусство | n | B1
kép | картина; изображение | n | A1 | | мн. képek · вин. képet
festmény | картина (живопись) | n | B1
szobor | скульптура, статуя | n | B1
kiállítás | выставка | n | B1
galéria | галерея | n | A2
múzeum | музей | n | A1
építészet | архитектура | n | B2
stílus | стиль | n | B1
`,
  },
  {
    category: 'music',
    data: `
zene | музыка | n | A1 | Milyen zenét hallgatsz? = Какую музыку ты слушаешь?
dal | песня | n | A2
ének | пение; песня | n | A2
énekel | петь | v | A1 | | inf: énekelni
hallgat | слушать; молчать | v | A1 | Zenét hallgatok. = Я слушаю музыку. | inf: hallgatni
koncert | концерт | n | A1
hangszer | музыкальный инструмент | n | B1
zongora | фортепиано | n | A2
gitár | гитара | n | A2
hegedű | скрипка | n | A2
dob | барабан | n | B1
opera | опера | n | A2
zeneszerző | композитор | n | B1 | | | Ференц Лист, Бела Барток, Золтан Кодаи — венгерские композиторы.
`,
  },
  {
    category: 'cinema',
    data: `
film | фильм | n | A1 | Láttad ezt a filmet? = Ты видел этот фильм?
mozi | кино, кинотеатр | n | A1
sorozat | сериал | n | A2
tévé | телевизор; ТВ | n | A1
csatorna | канал | n | B1
rendező | режиссёр | n | B1
színész | актёр | n | A2
színésznő | актриса | n | A2
főszereplő | главный герой (роль) | n | B1
felirat | субтитры; надпись | n | B1 | Felirattal nézem. = Я смотрю с субтитрами.
szinkron | дубляж | n | B1
vígjáték | комедия | n | B1
`,
  },
  {
    category: 'literature',
    data: `
irodalom | литература | n | B1
könyv | книга | n | A0 | Ez egy érdekes könyv. = Это интересная книга. | мн. könyvek · вин. könyvet
regény | роман | n | B1
vers | стихотворение | n | A2
költő | поэт | n | B1 | | | Шандор Петёфи — национальный поэт Венгрии.
író | писатель | n | A2
mese | сказка | n | A2
novella | новелла, рассказ | n | B1
fejezet | глава | n | B1
oldal | страница; сторона | n | A2
olvasó | читатель | n | B1
`,
  },
  {
    category: 'news',
    data: `
hír | новость | n | A2
hírek | новости (выпуск) | n | A2 | Este megnézem a híreket. = Вечером я посмотрю новости.
újság | газета; новость | n | A2 | Mi újság? = Что нового?
cikk | статья | n | B1
média | СМИ | n | B1
riport | репортаж | n | B1
interjú | интервью | n | B1
esemény | событие | n | B1
`,
  },
  {
    category: 'legal',
    data: `
jog | право | n | B1
jogász | юрист | n | B1
ügyvéd | адвокат | n | B1
bíróság | суд | n | B1
per | судебный процесс | n | B2
bűncselekmény | преступление | n | B2
lopás | кража | n | B1
feljelentés | заявление (в полицию) | n | B2
tanú | свидетель | n | B1
aláírás | подпись | n | B1
aláír | подписывать | v | B1 | Itt kell aláírni. = Здесь нужно подписать. | inf: aláírni
szabály | правило | n | A2
tilos | запрещено | adj | A2 | Tilos a dohányzás! = Курить запрещено!
kötelező | обязательный | adj | B1
`,
  },
  {
    category: 'government',
    data: `
hivatal | учреждение, ведомство | n | B1
kormányablak | «правительственное окно» (центр госуслуг) | n | B1 | | | Здесь оформляют документы, адресную карту и т. п.
önkormányzat | местное самоуправление | n | B2
ügyintézés | оформление (дел, документов) | n | B1
ügyintéző | сотрудник (который ведёт дело) | n | B1
nyomtatvány | бланк | n | B1
űrlap | форма, анкета | n | B1
kitölt | заполнять (бланк) | v | B1 | Töltse ki ezt az űrlapot! = Заполните эту форму! | inf: kitölteni
személyi igazolvány | удостоверение личности | phr | B1
lakcímkártya | адресная карта (подтверждение адреса) | n | B1
tartózkodási engedély | вид на жительство | phr | B1
bevándorlási hivatal | иммиграционное ведомство | phr | B2
adóazonosító jel | налоговый номер | phr | B1
anyakönyvi kivonat | выписка из книги актов гражданского состояния (свидетельство) | phr | B2
igazolás | справка | n | B1
sorszám | номерок (в очереди) | n | B1 | Húzzon sorszámot! = Возьмите номерок!
sor | очередь; ряд | n | A2
ügyfélszolgálat | служба поддержки клиентов | n | B1
`,
  },
  {
    category: 'problems',
    data: `
probléma | проблема | n | A2
baj | беда, проблема | n | A2 | Semmi baj! = Ничего страшного!
gond | забота, проблема | n | A2 | Nincs gond. = Нет проблем.
elromlik | ломаться | v | A2 | Elromlott a mosógép. = Сломалась стиральная машина. | inf: elromlani
rossz | плохой; сломанный | adj | A1 | A lift rossz. = Лифт не работает.
nem működik | не работает | phr | A2 | Nem működik a fűtés. = Не работает отопление.
megjavít | чинить | v | B1 | Meg tudja javítani? = Вы можете это починить? | inf: megjavítani
szerelő | мастер, монтёр | n | B1
csőtörés | прорыв трубы | n | B2
áramszünet | отключение электричества | n | B1
dugulás | засор | n | B2
elveszít | терять | v | A2 | Elvesztettem a kulcsomat. = Я потерял(а) ключ. | inf: elveszíteni
segítség | помощь | n | A1 | Segítség! = Помогите!
segít | помогать | v | A1 | Tudna segíteni? = Не могли бы вы помочь? | inf: segíteni
`,
  },
  {
    category: 'colloquial',
    data: `
oké | окей, ладно | interj | A0
jó | хорошо; хороший; ладно | adj | A0 | Jó, akkor holnap. = Хорошо, тогда завтра.
rendben | в порядке, ладно | adv | A1 | Rendben, megbeszéltük. = Ладно, договорились.
persze | конечно | part | A0
naná | ещё бы! конечно! | interj | B1
semmi gond | без проблем | phr | A2
nyugi | спокойно! не волнуйся | interj | B1
mindegy | всё равно | adv | A2 | Nekem mindegy. = Мне всё равно.
tényleg? | правда? серьёзно? | phr | A2
komolyan? | серьёзно? | phr | A2
ugyan már! | да брось! перестань! | phr | B1
szuper | супер | adj | A2
tök | очень, совсем (разг. усилитель) | adv | B1 | Tök jó! = Очень круто! | | Буквально «тыква».
király | круто! (букв. «король») | adj | B1 | Ez király! = Это круто!
kösz | спасибо (разг.) | interj | A1
szevasz | привет (фам., чаще у старшего поколения) | interj | B1
szió | привет (разг.) | interj | B1
`,
  },
  {
    category: 'slang',
    data: `
csá | привет / пока (очень неформально) | interj | B1 | | | Только с друзьями.
cső | привет (молодёжн.) | interj | B1 | | | Буквально «труба».
mizu? | как дела? что нового? (от «mi újság») | phr | B1
haver | приятель | n | B1
srác | парень | n | B1
csaj | девчонка (разг.) | n | B1 | | | Может звучать фамильярно.
buli | вечеринка, тусовка | n | A2 | Jössz a buliba? = Придёшь на вечеринку?
bulizik | тусоваться | v | B1 | | inf: bulizni
menő | крутой, модный | adj | B1
ciki | неловко, стыдно, кринж | adj | B1 | Ez nagyon ciki. = Это очень неловко.
gáz | отстой, позор (букв. «газ») | adj | B1 | Ez gáz. = Это отстой.
béna | отстойный, неуклюжий | adj | B1
durva | жёстко; круто (о чём-то сильном) | adj | B1 | Durva volt a koncert! = Концерт был отпад!
para | проблема, напряг | n | B2 | Nem para. = Не проблема.
kamu | враньё, фейк | n | B2
lóvé | бабки (деньги) | n | B2
pia | выпивка | n | B2
cuki | милый, миленький | adj | A2 | De cuki! = Какой милый!
dumál | болтать | v | B1 | | inf: dumálni
csekkol | проверять (англ. check) | v | B2 | | inf: csekkolni
`,
  },
];
