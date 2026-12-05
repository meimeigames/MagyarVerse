import type { RawSection } from './parse';

/* Формат: венгерский | русский | часть речи | уровень | пример (венг = рус) | формы | примечание */

export const BASICS: RawSection[] = [
  {
    category: 'greetings',
    data: `
szia | привет; пока (одному человеку, на «ты») | interj | A0 | Szia, Péter! = Привет, Петер! | | Универсально: и при встрече, и при прощании.
sziasztok | привет; пока (нескольким людям, на «ты») | interj | A0 | Sziasztok, gyerekek! = Привет, дети!
helló | привет (разг.) | interj | A0 | Helló, mi újság? = Привет, что нового?
jó reggelt | доброе утро | phr | A0 | Jó reggelt kívánok! = Доброе утро! (вежливо)
jó napot | добрый день | phr | A0 | Jó napot! = Добрый день!
jó napot kívánok | добрый день (очень вежливо, «желаю доброго дня») | phr | A0 | Jó napot kívánok, egy jegyet kérek. = Добрый день, один билет, пожалуйста.
jó estét | добрый вечер | phr | A0 | Jó estét kívánok! = Добрый вечер!
jó éjszakát | спокойной ночи | phr | A0 | Jó éjszakát, szép álmokat! = Спокойной ночи, сладких снов!
viszontlátásra | до свидания (вежливо) | interj | A0 | Köszönöm, viszontlátásra! = Спасибо, до свидания!
viszlát | до свидания (короче, нейтрально) | interj | A0
köszönöm | спасибо | interj | A0 | Köszönöm a segítséget. = Спасибо за помощь.
köszönöm szépen | большое спасибо | phr | A0
köszi | спасибо (разг.) | interj | A0
szívesen | пожалуйста (в ответ на «спасибо»); охотно | adv | A0 | — Köszönöm! — Szívesen! = — Спасибо! — Пожалуйста!
kérem | пожалуйста (просьба, на «вы»); прошу | interj | A0 | Kérem, üljön le! = Пожалуйста, садитесь!
kérlek | пожалуйста (просьба, на «ты») | interj | A0 | Segíts, kérlek! = Помоги, пожалуйста!
bocsánat | извините, простите | interj | A0 | Bocsánat, hol van a posta? = Извините, где почта?
elnézést | извините (вежливо, чтобы привлечь внимание) | interj | A0 | Elnézést, beszél angolul? = Извините, вы говорите по-английски?
bocsi | извини (разг.) | interj | A1 | Bocsi, késtem! = Извини, я опоздал!
igen | да | part | A0 | Igen, értem. = Да, понимаю.
nem | нет; не | part | A0 | Nem értem. = Я не понимаю.
hogy vagy? | как дела? (на «ты») | phr | A0 | Szia, hogy vagy? = Привет, как дела?
hogy van? | как поживаете? (на «вы») | phr | A0 | Jó napot, hogy van? = Добрый день, как поживаете?
jól vagyok | у меня всё хорошо | phr | A0 | Jól vagyok, köszönöm. = Хорошо, спасибо.
és te? | а ты? | phr | A0
és ön? | а вы? | phr | A0
megvagyok | нормально, потихоньку | phr | A1 | — Hogy vagy? — Megvagyok. = — Как дела? — Нормально.
nagyon jól | очень хорошо | phr | A0
mi újság? | что нового? | phr | A1 | Szia! Mi újság? = Привет! Что нового?
semmi különös | ничего особенного | phr | A1
további szép napot | хорошего дня (при прощании) | phr | A1
jó étvágyat | приятного аппетита | phr | A0
egészségedre | будь здоров (тост; ответ на чих) | phr | A1 | | | На «вы»: egészségére.
gratulálok | поздравляю | phr | A1 | Gratulálok a vizsgához! = Поздравляю с экзаменом!
boldog születésnapot | с днём рождения | phr | A1
boldog új évet | с Новым годом | phr | A1
kellemes ünnepeket | приятных праздников | phr | A1
sok sikert | удачи, успехов | phr | A1 | Sok sikert a munkához! = Успехов в работе!
jó utat | счастливого пути | phr | A1
viszont | взаимно; однако | conj | A1 | — Jó étvágyat! — Viszont! = — Приятного аппетита! — Взаимно!
isten hozott | добро пожаловать (на «ты») | phr | A2
üdvözöljük | добро пожаловать (официально, на вывесках) | phr | A2 | Üdvözöljük Budapesten! = Добро пожаловать в Будапешт!
csókolom | здравствуйте (дети и молодёжь — взрослым женщинам и пожилым) | interj | A2 | | | Сокращение от «kezét csókolom» — «целую ручку».
üdv | привет (в письмах, неформально) | interj | A2
tessék | пожалуйста (протягивая что-то); слушаю; что-что? | interj | A0 | — Tessék, a kávéja. = — Пожалуйста, ваш кофе. | | Универсальное слово: «вот, возьмите», «слушаю вас», а с вопросительной интонацией — «простите, что?».
puszi | поцелуйчик (при прощании с близкими, в сообщениях) | n | A2 | Puszi, holnap találkozunk! = Целую, завтра увидимся!
`,
  },
  {
    category: 'introductions',
    data: `
ember | человек | n | A1 | Kedves ember. = Приятный человек. | мн. emberek · вин. embert
férfi | мужчина | n | A1 | | мн. férfiak · вин. férfit | Исключение из гармонии: при передних гласных принимает задние окончания — férfinak, férfival, férfiak.
nő | женщина | n | A1 | | мн. nők · вин. nőt
nem értem | я не понимаю | phr | A0 | Bocsánat, nem értem. = Извините, я не понимаю.
nem tudom | я не знаю | phr | A0 | Nem tudom, hol van. = Я не знаю, где это.
még egyszer | ещё раз | phr | A0 | Még egyszer, kérem! = Ещё раз, пожалуйста!
lassabban | медленнее | adv | A0 | Lassabban, kérem! = Помедленнее, пожалуйста!
hogy mondják magyarul? | как это сказать по-венгерски? | phr | A0 | Hogy mondják magyarul, hogy «спасибо»? = Как по-венгерски «спасибо»?
mit jelent? | что значит? | phr | A0 | Mit jelent ez a szó? = Что значит это слово?
név | имя | n | A1 | Mi a neved? = Как тебя зовут? | мн. nevek · вин. nevet
a nevem | меня зовут | phr | A0 | A nevem Anna. = Меня зовут Анна.
hogy hívnak? | как тебя зовут? | phr | A0 | — Hogy hívnak? — Ivánnak. = — Как тебя зовут? — Иван.
hogy hívják? | как вас зовут? (вежливо) | phr | A0
vezetéknév | фамилия | n | A2 | | | В венгерском фамилия ставится перед именем: Kovács Anna.
keresztnév | личное имя | n | A2
nagyon örülök | очень приятно (при знакомстве) | phr | A0 | Nagyon örülök, Anna vagyok. = Очень приятно, я Анна.
honnan jössz? | откуда ты? | phr | A1 | — Honnan jössz? — Oroszországból. = — Откуда ты? — Из России.
hány éves vagy? | сколько тебе лет? | phr | A1 | — Hány éves vagy? — Huszonöt. = — Сколько тебе лет? — Двадцать пять.
éves | ...летний (о возрасте) | adj | A1 | Huszonöt éves vagyok. = Мне двадцать пять лет.
hol laksz? | где ты живёшь? | phr | A1 | — Hol laksz? — Budapesten. = — Где ты живёшь? — В Будапеште.
orosz | русский (о языке, человеке) | adj | A0 | Orosz vagyok. = Я русский / русская.
oroszul | по-русски | adv | A0 | Beszélek oroszul. = Я говорю по-русски.
magyar | венгерский; венгр | adj | A0 | Ő magyar. = Он (она) венгр (венгерка).
magyarul | по-венгерски | adv | A0 | Beszélsz magyarul? = Ты говоришь по-венгерски?
angol | английский; англичанин | adj | A1
angolul | по-английски | adv | A1 | Beszél angolul? = Вы говорите по-английски?
német | немецкий; немец | adj | A1
németül | по-немецки | adv | A1
ukrán | украинский; украинец | adj | A1
francia | французский; француз | adj | A1
olasz | итальянский; итальянец | adj | A1
spanyol | испанский; испанец | adj | A1
lengyel | польский; поляк | adj | A1
kínai | китайский; китаец | adj | A2
Magyarország | Венгрия | n | A0 | Magyarországon élek. = Я живу в Венгрии.
Oroszország | Россия | n | A0 | Oroszországból jöttem. = Я приехал(а) из России.
Ukrajna | Украина | n | A1
Németország | Германия | n | A1
Ausztria | Австрия | n | A1
Szlovákia | Словакия | n | A2
Románia | Румыния | n | A2
Szerbia | Сербия | n | A2
Horvátország | Хорватия | n | A2
Anglia | Англия | n | A1
Európa | Европа | n | A1
nyelv | язык (речь; орган) | n | A1 | Milyen nyelveken beszélsz? = На каких языках ты говоришь? | мн. nyelvek · вин. nyelvet
anyanyelv | родной язык | n | A2 | Az anyanyelvem orosz. = Мой родной язык — русский.
külföldi | иностранец; иностранный | adj | A1
barát | друг | n | A1 | Ő a barátom. = Он мой друг. | мн. barátok · вин. barátot
barátnő | подруга; девушка (партнёрша) | n | A1
ismerős | знакомый | n | A2
nős | женат (о мужчине) | adj | A2 | Nős vagyok. = Я женат.
férjnél van | замужем | phr | A2
egyedülálló | одинокий, не состоящий в браке | adj | A2
foglalkozás | профессия, род занятий | n | A2
mivel foglalkozol? | чем ты занимаешься? | phr | A2
bemutatkozik | представляться | v | A2 | | inf: bemutatkozni; én bemutatkozom
megismerkedik | знакомиться | v | A2 | | inf: megismerkedni
`,
  },
  {
    category: 'family',
    data: `
család | семья | n | A1 | Nagy a családom. = У меня большая семья. | мн. családok · вин. családot
anya | мать | n | A1 | | мн. anyák · вин. anyát
apa | отец | n | A1 | | мн. apák · вин. apát
anyu | мама | n | A1 | Anyu, hol vagy? = Мама, где ты?
apu | папа | n | A1
szülő | родитель | n | A1 | A szüleim Moszkvában élnek. = Мои родители живут в Москве. | мн. szülők · вин. szülőt
gyerek | ребёнок | n | A1 | Két gyerekem van. = У меня двое детей. | мн. gyerekek · вин. gyereket
gyermek | ребёнок (книжн.) | n | A2
fiú | сын; мальчик, парень | n | A1 | | мн. fiúk · вин. fiút
lány | дочь; девочка, девушка | n | A1 | | мн. lányok · вин. lányt
testvér | брат или сестра | n | A1 | Van testvéred? = У тебя есть брат или сестра? | мн. testvérek · вин. testvért | В венгерском есть отдельные слова для старших и младших братьев и сестёр.
báty | старший брат | n | A1 | A bátyám orvos. = Мой старший брат — врач.
öcs | младший брат | n | A1 | Az öcsém tizenöt éves. = Моему младшему брату пятнадцать лет.
nővér | старшая сестра; медсестра | n | A1
húg | младшая сестра | n | A1
férj | муж | n | A1 | A férjem magyar. = Мой муж — венгр. | мн. férjek · вин. férjet
feleség | жена | n | A1 | | мн. feleségek · вин. feleséget
nagymama | бабушка | n | A1
nagypapa | дедушка | n | A1
nagyszülő | дедушка или бабушка | n | A2
unoka | внук, внучка | n | A2
házas | женатый, замужняя | adj | A2 | Házasok vagyunk. = Мы женаты.
házaspár | супружеская пара | n | B1
pár | пара; партнёр | n | A2
szerelem | любовь (романтическая) | n | A2
esküvő | свадьба | n | A2
baba | малыш, младенец; кукла | n | A1
iker | близнец | n | B1
`,
  },
  {
    category: 'relatives',
    data: `
rokon | родственник | n | A2 | | мн. rokonok · вин. rokont
nagybácsi | дядя | n | A2
nagynéni | тётя | n | A2
unokatestvér | двоюродный брат или сестра | n | A2
unokaöcs | племянник | n | B1
unokahúg | племянница | n | B1
após | тесть; свёкор | n | B1
anyós | тёща; свекровь | n | B1
sógor | шурин, деверь, зять (муж сестры) | n | B1
sógornő | невестка, золовка, свояченица | n | B1
meny | невестка (жена сына) | n | B1
vő | зять (муж дочери) | n | B1
dédnagymama | прабабушка | n | B1
dédnagyapa | прадедушка | n | B1
mostohaanya | мачеха | n | B2
mostohaapa | отчим | n | B2
keresztanya | крёстная мать | n | B2
keresztapa | крёстный отец | n | B2
özvegy | вдова; вдовец | n | B2
árva | сирота | n | B2
rokonság | родня | n | B2
ős | предок | n | B2
`,
  },
  {
    category: 'numbers',
    data: `
nulla | ноль | num | A0
egy | один; (неопределённый артикль) | num | A0 | Egy kávét kérek. = Один кофе, пожалуйста.
kettő | два (самостоятельно) | num | A0 | — Hány? — Kettő. = — Сколько? — Два. | | Перед существительным — két: két ház.
két | два (перед существительным) | num | A0 | két kávé = два кофе
három | три | num | A0
négy | четыре | num | A0
öt | пять | num | A0
hat | шесть | num | A0
hét | семь | num | A0
nyolc | восемь | num | A0
kilenc | девять | num | A0
tíz | десять | num | A0
tizenegy | одиннадцать | num | A0
tizenkettő | двенадцать | num | A0
húsz | двадцать | num | A0
huszonegy | двадцать один | num | A0
harminc | тридцать | num | A0
negyven | сорок | num | A0
ötven | пятьдесят | num | A0
hatvan | шестьдесят | num | A0
hetven | семьдесят | num | A0
nyolcvan | восемьдесят | num | A0
kilencven | девяносто | num | A0
száz | сто | num | A0
ezer | тысяча | num | A0
millió | миллион | num | A1
milliárd | миллиард | num | A2
első | первый | num | A1 | az első nap = первый день
második | второй | num | A1
harmadik | третий | num | A1
negyedik | четвёртый | num | A1
ötödik | пятый | num | A1
hatodik | шестой | num | A1
hetedik | седьмой | num | A1
nyolcadik | восьмой | num | A1
kilencedik | девятый | num | A1
tizedik | десятый | num | A1
utolsó | последний | adj | A1
szám | число; номер | n | A1 | Mi a telefonszámod? = Какой у тебя номер телефона?
darab | штука (при счёте) | n | A1 | Két darabot kérek. = Две штуки, пожалуйста.
páros | чётный | adj | B1
páratlan | нечётный | adj | B1
sok | много | adv | A0 | Sok munkám van. = У меня много работы.
kevés | мало | adv | A1
néhány | несколько | num | A1 | néhány perc = несколько минут
dupla | двойной | adj | A2
`,
  },
  {
    category: 'time',
    data: `
idő | время; погода | n | A1 | Nincs időm. = У меня нет времени. | мн. idők · вин. időt
óra | час; часы; урок | n | A0 | Hány óra van? = Который час? | мн. órák · вин. órát
perc | минута | n | A1 | Öt perc múlva jövök. = Я приду через пять минут. | мн. percek · вин. percet
másodperc | секунда | n | A2
nap | день; солнце | n | A0 | Szép napot! = Хорошего дня! | мн. napok · вин. napot
hét | неделя | n | A1 | Jövő héten szabadságon vagyok. = На следующей неделе я в отпуске. | мн. hetek · вин. hetet
hónap | месяц | n | A1 | | мн. hónapok · вин. hónapot
év | год | n | A1 | Boldog új évet! = С Новым годом! | мн. évek · вин. évet
évszázad | век, столетие | n | B1
reggel | утро; утром | n | A0 | Reggel kávét iszom. = Утром я пью кофе.
délelőtt | время до полудня; утром (с 9 до 12) | n | A1
dél | полдень; юг | n | A1 | Délben ebédelünk. = В полдень мы обедаем.
délután | после полудня, днём | n | A1
este | вечер; вечером | n | A0 | Este otthon vagyok. = Вечером я дома.
éjszaka | ночь; ночью | n | A0
éjfél | полночь | n | A2
ma | сегодня | adv | A0 | Ma hétfő van. = Сегодня понедельник.
holnap | завтра | adv | A0
tegnap | вчера | adv | A0
holnapután | послезавтра | adv | A1
tegnapelőtt | позавчера | adv | A1
most | сейчас | adv | A0 | Most nem érek rá. = Сейчас мне некогда.
mindig | всегда | adv | A1
soha | никогда | adv | A1 | Soha nem késem. = Я никогда не опаздываю.
gyakran | часто | adv | A1
néha | иногда | adv | A1
ritkán | редко | adv | A2
korán | рано | adv | A1
későn | поздно | adv | A1
mindjárt | сейчас, через минуту | adv | A1 | Mindjárt jövök! = Сейчас приду!
azonnal | немедленно | adv | A2
már | уже | adv | A1
még | ещё | adv | A1 | Még nem tudom. = Я ещё не знаю.
majd | потом; (указатель будущего) | adv | A1
aztán | потом, затем | adv | A1
előtt | перед, до (послелог) | post | A1 | vacsora előtt = перед ужином
után | после (послелог) | post | A1 | munka után = после работы
alatt | под; в течение (послелог) | post | A1 | egy óra alatt = за час
múlva | через (о времени, послелог) | post | A1 | két hét múlva = через две недели
óta | с (какого-то момента, послелог) | post | A2 | 2020 óta = с 2020 года
negyed | четверть | n | A1 | negyed három = четверть третьего (2:15) | | Венгры считают «вперёд»: negyed három — это 2:15.
fél | половина | num | A1 | fél három = половина третьего (2:30)
háromnegyed | три четверти | num | A1 | háromnegyed három = без четверти три (2:45)
pontosan | точно, ровно | adv | A1 | Pontosan nyolc óra van. = Ровно восемь часов.
időpont | назначенное время (встречи, приёма) | n | A2 | Szeretnék időpontot kérni. = Я хотел бы записаться (на приём).
határidő | срок, дедлайн | n | B1
hétvége | выходные | n | A1 | Hétvégén kirándulunk. = На выходных мы едем на экскурсию.
munkanap | рабочий день | n | A2
szabadnap | выходной день | n | A2
`,
  },
  {
    category: 'dates',
    data: `
hétfő | понедельник | n | A0 | Hétfőn dolgozom. = В понедельник я работаю. | | «в понедельник» — hétfőn
kedd | вторник | n | A0 | | | «во вторник» — kedden
szerda | среда | n | A0 | | | «в среду» — szerdán
csütörtök | четверг | n | A0 | | | «в четверг» — csütörtökön
péntek | пятница | n | A0 | | | «в пятницу» — pénteken
szombat | суббота | n | A0 | | | «в субботу» — szombaton
vasárnap | воскресенье; в воскресенье | n | A0 | Vasárnap pihenek. = В воскресенье я отдыхаю. | | Без окончания: vasárnap — и «воскресенье», и «в воскресенье».
január | январь | n | A0 | | | Месяцы пишутся со строчной буквы.
február | февраль | n | A0
március | март | n | A0 | március 15. = 15 марта (национальный праздник)
április | апрель | n | A0
május | май | n | A0
június | июнь | n | A0
július | июль | n | A0
augusztus | август | n | A0 | augusztus 20. = 20 августа (День святого Иштвана)
szeptember | сентябрь | n | A0
október | октябрь | n | A0 | október 23. = 23 октября (годовщина революции 1956 года)
november | ноябрь | n | A0
december | декабрь | n | A0
tavasz | весна | n | A1 | | | «весной» — tavasszal
nyár | лето | n | A1 | | мн. nyarak · вин. nyarat | «летом» — nyáron
ősz | осень | n | A1 | | | «осенью» — ősszel
tél | зима | n | A1 | | мн. telek · вин. telet | «зимой» — télen
évszak | время года | n | A1
dátum | дата | n | A1
naptár | календарь | n | A1
születésnap | день рождения | n | A1 | Mikor van a születésnapod? = Когда у тебя день рождения?
névnap | именины | n | A1 | | | В Венгрии именины отмечают почти так же, как день рождения.
ünnep | праздник | n | A1
szilveszter | канун Нового года (31 декабря) | n | A1
karácsony | Рождество | n | A1 | Boldog karácsonyt! = Счастливого Рождества!
húsvét | Пасха | n | A1
évforduló | годовщина | n | B1
idén | в этом году | adv | A2
tavaly | в прошлом году | adv | A2
jövőre | в следующем году | adv | A2
hányadika van ma? | какое сегодня число? | phr | A2
`,
  },
  {
    category: 'colors',
    data: `
szín | цвет | n | A1 | Mi a kedvenc színed? = Какой твой любимый цвет?
piros | красный (яркий) | adj | A0 | piros alma = красное яблоко | | piros — яркий красный (светофор, яблоко), vörös — тёмно-красный.
vörös | красный (тёмный; о вине, волосах) | adj | A1 | vörösbor = красное вино
fehér | белый | adj | A0 | fehér bor = белое вино
fekete | чёрный | adj | A0 | fekete kávé = чёрный кофе
kék | синий, голубой | adj | A0 | kék ég = синее небо
zöld | зелёный | adj | A0
sárga | жёлтый | adj | A0
narancssárga | оранжевый | adj | A1
lila | фиолетовый, сиреневый | adj | A1
rózsaszín | розовый | adj | A1
barna | коричневый; каштановый | adj | A1
szürke | серый | adj | A1
világoskék | голубой (светло-синий) | adj | A1
sötétkék | тёмно-синий | adj | A1
arany | золото; золотой | n | A2
ezüst | серебро; серебряный | n | A2
színes | цветной | adj | A2
világos | светлый | adj | A1
sötét | тёмный | adj | A1
bézs | бежевый | adj | B1
`,
  },
  {
    category: 'body',
    data: `
test | тело | n | A1
fej | голова | n | A1 | Fáj a fejem. = У меня болит голова. | мн. fejek · вин. fejet
haj | волосы | n | A1 | Szép a hajad. = У тебя красивые волосы. | вин. hajat | По-венгерски «волосы» — единственное число.
arc | лицо | n | A1
szem | глаз | n | A1 | Kék a szeme. = У него голубые глаза. | мн. szemek · вин. szemet | Парные части тела обычно в единственном числе.
fül | ухо | n | A1 | | мн. fülek · вин. fület
orr | нос | n | A1 | | мн. orrok · вин. orrot
száj | рот | n | A1 | | мн. szájak · вин. szájat
fog | зуб | n | A1 | Fáj a fogam. = У меня болит зуб. | мн. fogak · вин. fogat
nyak | шея | n | A1
váll | плечо | n | A1
kar | рука (от плеча до кисти) | n | A1 | | | kar — рука целиком, kéz — кисть руки.
kéz | рука (кисть) | n | A1 | Mosd meg a kezed! = Помой руки! | мн. kezek · вин. kezet
ujj | палец | n | A1
láb | нога; ступня | n | A1 | | мн. lábak · вин. lábat
térd | колено | n | A1
has | живот | n | A1 | Fáj a hasam. = У меня болит живот.
hát | спина | n | A1 | Fáj a hátam. = У меня болит спина.
mell | грудь | n | A2
szív | сердце | n | A1
tüdő | лёгкое | n | B1
gyomor | желудок | n | A2
máj | печень | n | B1
vese | почка | n | B1
bőr | кожа | n | A2
csont | кость | n | A2
vér | кровь | n | A2
izom | мышца | n | B1
derék | талия, поясница | n | A2
könyök | локоть | n | A2
csukló | запястье | n | B1
boka | лодыжка | n | B1
homlok | лоб | n | A2
torok | горло | n | A2 | Fáj a torkom. = У меня болит горло.
ajak | губа | n | B1
szemöldök | бровь | n | B1
szakáll | борода | n | A2
bajusz | усы | n | A2
köröm | ноготь | n | B1
agy | мозг | n | B1
`,
  },
  {
    category: 'emotions',
    data: `
boldog | счастливый | adj | A1 | Nagyon boldog vagyok. = Я очень счастлив(а).
szomorú | грустный | adj | A1
vidám | весёлый | adj | A1
fáradt | уставший | adj | A1 | Fáradt vagyok. = Я устал(а).
ideges | нервный, раздражённый | adj | A2
dühös | злой, разъярённый | adj | A2
mérges | сердитый | adj | A2
nyugodt | спокойный | adj | A2
izgatott | взволнованный | adj | A2
meglepett | удивлённый | adj | B1
csalódott | разочарованный | adj | B1
féltékeny | ревнивый | adj | B1
magányos | одинокий | adj | B1
büszke | гордый | adj | B1 | Büszke vagyok rád. = Я горжусь тобой.
szégyen | стыд, позор | n | B1
félelem | страх | n | B1
fél | бояться | v | A2 | Félek a kutyáktól. = Я боюсь собак. | inf: félni; én félek
öröm | радость | n | A2
harag | гнев | n | B2
szeretet | любовь (к близким), привязанность | n | B1 | | | szerelem — романтическая любовь, szeretet — любовь к близким.
szerelmes | влюблённый | adj | A2 | Szerelmes vagyok. = Я влюблён (влюблена).
unatkozik | скучать (от безделья) | v | A2 | | inf: unatkozni; én unatkozom
hiányzik | не хватать; скучать по кому-то | v | B1 | Hiányzol. = Я скучаю по тебе. | inf: hiányozni
sír | плакать | v | A2 | | inf: sírni; én sírok
nevet | смеяться | v | A2 | | inf: nevetni; én nevetek
mosolyog | улыбаться | v | A2 | | inf: mosolyogni; én mosolygok
aggódik | беспокоиться, волноваться | v | B1 | Ne aggódj! = Не волнуйся! | inf: aggódni
érzés | чувство | n | A2
hangulat | настроение; атмосфера | n | A2
jókedv | хорошее настроение | n | B1
stressz | стресс | n | B1
`,
  },
  {
    category: 'character',
    data: `
kedves | милый, добрый; дорогой (в обращении) | adj | A1 | Nagyon kedves vagy. = Ты очень милый (милая).
barátságos | дружелюбный | adj | A2
okos | умный | adj | A1
buta | глупый | adj | A2
szorgalmas | прилежный, трудолюбивый | adj | A2
lusta | ленивый | adj | A2
türelmes | терпеливый | adj | B1
türelmetlen | нетерпеливый | adj | B1
őszinte | искренний | adj | B1
becsületes | честный, порядочный | adj | B1
udvarias | вежливый | adj | A2
udvariatlan | невежливый | adj | B1
vicces | смешной, забавный | adj | A2
komoly | серьёзный | adj | A2
szerény | скромный | adj | B1
önző | эгоистичный | adj | B1
bátor | смелый | adj | B1
félénk | робкий | adj | B1
szégyenlős | стеснительный | adj | B1
nyitott | открытый (человек) | adj | B1
megbízható | надёжный | adj | B1
pontos | пунктуальный; точный | adj | A2
segítőkész | отзывчивый, готовый помочь | adj | B1
nagyvonalú | щедрый, великодушный | adj | B2
makacs | упрямый | adj | B1
szigorú | строгий | adj | B1
tehetséges | талантливый | adj | B1
kíváncsi | любопытный | adj | A2
`,
  },
  {
    category: 'function',
    data: `
én | я | pron | A0 | Én Anna vagyok. = Я Анна.
te | ты | pron | A0
ő | он; она | pron | A0 | Ő a tanárom. = Он (она) мой учитель. | | В венгерском нет грамматического рода: ő — и «он», и «она».
mi | мы | pron | A0
mi | что? | pron | A0 | Mi ez? = Что это?
ti | вы (несколько человек, на «ты») | pron | A0
ők | они | pron | A0
ön | вы (вежливо, одному человеку) | pron | A0 | Ön magyar? = Вы венгр? | | Глагол с ön ставится в 3-е лицо: Ön beszél angolul?
önök | вы (вежливо, нескольким) | pron | A1
maga | вы (вежливо, разговорное); сам | pron | A1
ki | кто? | pron | A0 | Ki ez? = Кто это?
hol | где? | adv | A0 | Hol van a mosdó? = Где туалет?
hová | куда? | adv | A1 | Hová mész? = Куда ты идёшь?
honnan | откуда? | adv | A1
mikor | когда? | adv | A0 | Mikor jössz? = Когда ты придёшь?
miért | почему? зачем? | adv | A0
hogyan | как? каким образом? | adv | A1
hogy | как?; что (союз) | adv | A0 | Hogy mondják magyarul? = Как это сказать по-венгерски?
mennyi | сколько? (о неисчисляемом, о цене) | pron | A0 | Mennyibe kerül? = Сколько стоит?
hány | сколько? (о предметах, которые можно посчитать) | pron | A0 | Hány éves vagy? = Сколько тебе лет?
milyen | какой? | pron | A0 | Milyen az idő? = Какая погода?
melyik | который? какой из? | pron | A1 | Melyik busz megy a központba? = Какой автобус идёт в центр?
ez | это; этот | pron | A0 | Ez egy ház. = Это дом.
az | то; тот | pron | A0 | Az a posta. = То — почта.
itt | здесь | adv | A0 | Itt lakom. = Я живу здесь.
ott | там | adv | A0
ide | сюда | adv | A1 | Gyere ide! = Иди сюда!
oda | туда | adv | A1
innen | отсюда | adv | A1
onnan | оттуда | adv | A1
és | и | conj | A0 | kávé és tea = кофе и чай
vagy | или | conj | A0 | Kávét vagy teát kérsz? = Ты будешь кофе или чай?
de | но | conj | A0
mert | потому что | conj | A1 | Nem jövök, mert beteg vagyok. = Я не приду, потому что болею.
ha | если | conj | A1
hanem | а (после отрицания) | conj | A2 | Nem orosz, hanem ukrán. = Он не русский, а украинец.
pedig | а, же | conj | A2
mint | как; чем (при сравнении) | conj | A2 | Nagyobb, mint a házunk. = Больше, чем наш дом.
tehát | итак, значит | conj | B1
vagyis | то есть | conj | B1
amikor | когда (союз) | conj | A2
is | тоже, и | part | A0 | Én is. = Я тоже.
sem | тоже не | part | A1 | Én sem. = Я тоже нет.
csak | только | part | A1 | Csak egy kicsit. = Только чуть-чуть.
nagyon | очень | adv | A0
kicsit | немного, чуть-чуть | adv | A0 | Egy kicsit beszélek magyarul. = Я немного говорю по-венгерски.
talán | может быть | adv | A1
persze | конечно | part | A0
természetesen | естественно, конечно | adv | A1
sajnos | к сожалению | adv | A1 | Sajnos nem tudok jönni. = К сожалению, я не могу прийти.
a | (определённый артикль перед согласной) | part | A0 | a ház = (этот) дом
az | (определённый артикль перед гласной) | part | A0 | az alma = (это) яблоко
van | есть, имеется; находится | v | A0 | Hol van a mosdó? = Где туалет? | inf: lenni; én vagyok, te vagy, ő van
nincs | нет, не имеется; не находится | v | A0 | Nincs pénzem. = У меня нет денег.
minden | всё; каждый | pron | A1 | Minden rendben. = Всё в порядке.
semmi | ничего | pron | A1 | Semmi baj. = Ничего страшного.
valami | что-то | pron | A1
valaki | кто-то | pron | A1
senki | никто | pron | A1
mindenki | все (люди) | pron | A1
sehol | нигде | adv | A2
valahol | где-то | adv | A2
mindenhol | везде | adv | A2
ugye | не так ли?, правда? | part | A2 | Szép, ugye? = Красиво, правда?
hát | ну (вводное слово) | part | A1 | Hát, nem tudom. = Ну, не знаю.
na | ну (разг.) | part | A1 | Na, mi van? = Ну, что такое?
nélkül | без (послелог) | post | A1 | cukor nélkül = без сахара
mellett | рядом с, возле (послелог) | post | A1 | a ház mellett = рядом с домом
között | между (послелог) | post | A1
mögött | за, позади (послелог) | post | A1
fölött | над (послелог) | post | A2
szerint | по (мнению), согласно (послелог) | post | A2 | szerintem = по-моему
helyett | вместо (послелог) | post | A2
miatt | из-за (послелог) | post | A2
körül | вокруг; около (послелог) | post | A2
felé | по направлению к (послелог) | post | A2
aki | который (о человеке), кто | pron | A2
ami | что, который | pron | A2
`,
  },
];
