import type { RawSection } from './parse';

export const TRAVEL: RawSection[] = [
  {
    category: 'transport',
    data: `
közlekedés | транспорт, движение | n | A2 | Budapesten jó a tömegközlekedés. = В Будапеште хороший общественный транспорт.
tömegközlekedés | общественный транспорт | n | A2
jegy | билет | n | A1 | Hol lehet jegyet venni? = Где можно купить билет? | мн. jegyek · вин. jegyet
bérlet | проездной | n | A2 | Havi bérletet szeretnék. = Я хотел бы месячный проездной.
menetrend | расписание | n | A2
megálló | остановка | n | A1 | Melyik megállónál kell leszállni? = На какой остановке нужно выйти?
állomás | станция | n | A1
gyalog | пешком | adv | A1 | Gyalog megyek. = Я иду пешком.
bicikli | велосипед | n | A1
kerékpár | велосипед (офиц.) | n | A2
taxi | такси | n | A0 | Hívnál egy taxit? = Вызовешь такси?
hajó | корабль, теплоход | n | A1
komp | паром | n | B1
felszáll | садиться (в транспорт) | v | A2 | | inf: felszállni
leszáll | выходить (из транспорта) | v | A2 | A következő megállónál leszállok. = Я выхожу на следующей остановке. | inf: leszállni
átszáll | пересаживаться | v | A2 | | inf: átszállni
utazik | ехать, путешествовать | v | A1 | Busszal utazom. = Я еду на автобусе. | inf: utazni; én utazom
jegyellenőr | контролёр | n | B1
érvényesít | компостировать, валидировать (билет) | v | B1 | | inf: érvényesíteni
bírság | штраф | n | B1
forgalom | движение (транспортное) | n | B1
dugó | пробка (на дороге) | n | B1
`,
  },
  {
    category: 'cars',
    data: `
autó | машина, автомобиль | n | A0 | Új autót vettünk. = Мы купили новую машину. | мн. autók · вин. autót
kocsi | машина (разг.); вагон | n | A1
vezet | водить, вести | v | A1 | Tudsz autót vezetni? = Ты умеешь водить машину? | inf: vezetni
jogosítvány | водительские права | n | B1
benzinkút | заправка | n | A2
benzin | бензин | n | A2
tankol | заправляться | v | B1 | | inf: tankolni
parkol | парковаться | v | A2 | Hol lehet parkolni? = Где можно припарковаться? | inf: parkolni
parkoló | парковка | n | A2
autópálya | автомагистраль | n | B1 | | | Для платных дорог нужна электронная виньетка — matrica.
matrica | виньетка (оплата автомагистрали); наклейка | n | B1
kerék | колесо | n | A2
kormány | руль; правительство | n | B1
fék | тормоз | n | B1
sebesség | скорость | n | B1
lámpa | светофор (разг.); лампа | n | A1
jelzőlámpa | светофор | n | B1
kereszteződés | перекрёсток | n | B1
autószerelő | автомеханик | n | B1
baleset | авария, несчастный случай | n | B1
`,
  },
  {
    category: 'trains',
    data: `
vonat | поезд | n | A1 | A vonat késik. = Поезд опаздывает. | мн. vonatok · вин. vonatot
pályaudvar | вокзал | n | A2 | Keleti pályaudvar = Восточный вокзал (Будапешт)
vasútállomás | железнодорожная станция | n | A2
vasút | железная дорога | n | B1
peron | перрон | n | A2
vágány | путь (номер пути) | n | B1 | A vonat a hármas vágányról indul. = Поезд отправляется с третьего пути.
indul | отправляться | v | A1 | Mikor indul a vonat? = Когда отправляется поезд? | inf: indulni
érkezik | прибывать | v | A1 | | inf: érkezni; én érkezem
helyjegy | плацкарта, билет с местом | n | B1
retúrjegy | билет туда и обратно | n | B1
oda-vissza | туда и обратно | adv | A2 | Oda-vissza kérem. = Туда и обратно, пожалуйста.
csak oda | только туда | phr | A2
kocsi | вагон; машина | n | A1
étkezőkocsi | вагон-ресторан | n | B1
késés | опоздание | n | B1
`,
  },
  {
    category: 'buses',
    data: `
busz | автобус | n | A0 | Busszal megyek. = Я еду на автобусе. | мн. buszok · вин. buszt
autóbusz | автобус (офиц.) | n | A2
villamos | трамвай | n | A1 | A hatos villamos = шестой трамвай | | Будапештские трамваи 4 и 6 ходят по Большому кольцу.
trolibusz | троллейбус | n | A2
troli | троллейбус (разг.) | n | A2
buszmegálló | автобусная остановка | n | A1
buszjegy | билет на автобус | n | A2
sofőr | водитель | n | A2
éjszakai járat | ночной маршрут | phr | B1
járat | маршрут, рейс | n | B1
`,
  },
  {
    category: 'metro',
    data: `
metró | метро | n | A1 | Metróval gyorsabb. = На метро быстрее. | | Будапештское метро — одно из старейших в мире (1896).
metróállomás | станция метро | n | A2
vonal | линия | n | A2 | A kettes metróvonal = вторая линия метро
mozgólépcső | эскалатор | n | B1
kijárat | выход | n | A1
bejárat | вход | n | A1
irány | направление | n | A2 | Kelenföld irányába = в направлении Келенфёльд
következő | следующий | adj | A1 | A következő megálló: Deák Ferenc tér. = Следующая остановка: площадь Деака Ференца.
végállomás | конечная станция | n | B1
`,
  },
  {
    category: 'travel',
    data: `
utazás | путешествие, поездка | n | A1
út | дорога; поездка | n | A1 | Jó utat! = Счастливого пути! | мн. utak · вин. utat
nyaralás | отдых (летний), отпуск | n | A2
szabadság | отпуск; свобода | n | A2 | Szabadságon vagyok. = Я в отпуске.
turista | турист | n | A1
bőrönd | чемодан | n | A2
csomag | багаж; посылка | n | A2
hátizsák | рюкзак | n | A2
térkép | карта (географическая) | n | A1
útlevél | паспорт (заграничный) | n | A2
vízum | виза | n | B1
határ | граница | n | B1
külföld | заграница | n | A2 | Külföldre utazom. = Я еду за границу.
látnivaló | достопримечательность | n | A2 | Milyen látnivalók vannak itt? = Какие здесь есть достопримечательности?
kirándulás | экскурсия, вылазка на природу | n | A2
idegenvezető | экскурсовод | n | B1
emlék | сувенир; воспоминание | n | B1
ajándék | подарок | n | A1
fénykép | фотография | n | A2
fényképez | фотографировать | v | A2 | | inf: fényképezni
`,
  },
  {
    category: 'airport',
    data: `
repülőtér | аэропорт | n | A1
reptér | аэропорт (разг.) | n | A2
repülő | самолёт | n | A1 | Repülővel jöttem. = Я прилетел(а) на самолёте.
repülőgép | самолёт (офиц.) | n | A2
repülőjegy | авиабилет | n | A2
járat | рейс | n | B1
beszállókártya | посадочный талон | n | B1
csomagfeladás | сдача багажа | n | B1
kézipoggyász | ручная кладь | n | B1
poggyász | багаж | n | B1
útlevél-ellenőrzés | паспортный контроль | n | B1
vám | таможня | n | B1
indulás | вылет, отправление | n | A2
érkezés | прилёт, прибытие | n | A2
kapu | выход на посадку (gate); ворота | n | A2
késik | задерживаться, опаздывать | v | A1 | A járat egy órát késik. = Рейс задерживается на час. | inf: késni; én késem
`,
  },
  {
    category: 'hotels',
    data: `
szálloda | гостиница | n | A1
hotel | отель | n | A1
szállás | жильё, ночлег | n | A2 | Szállást keresek. = Я ищу жильё (на ночь).
panzió | пансион | n | B1
recepció | ресепшн | n | A2
foglalás | бронирование | n | A2 | Van foglalásom. = У меня есть бронь.
egyágyas szoba | одноместный номер | phr | A2
kétágyas szoba | двухместный номер | phr | A2
reggelivel | с завтраком | phr | A2
éjszaka | ночь (о проживании) | n | A0 | Két éjszakára szeretnék szobát. = Я хотел бы номер на две ночи.
bejelentkezés | регистрация (заселение) | n | B1
kijelentkezés | выезд (из гостиницы) | n | B1
törölköző | полотенце | n | A2
szobaszám | номер комнаты | n | A2
`,
  },
  {
    category: 'city',
    data: `
város | город | n | A1 | Budapest szép város. = Будапешт — красивый город. | мн. városok · вин. várost
falu | деревня | n | A1
főváros | столица | n | A2 | Magyarország fővárosa Budapest. = Столица Венгрии — Будапешт.
központ | центр | n | A1 | Hogy jutok el a központba? = Как мне добраться до центра?
belváros | центр города | n | A2
utca | улица | n | A1 | | мн. utcák · вин. utcát
út | дорога; проспект (в адресах) | n | A1
hely | место | n | A1 | Szabad ez a hely? = Это место свободно? | мн. helyek · вин. helyet
tér | площадь | n | A1 | Hősök tere = площадь Героев
körút | кольцевая улица (бульвар) | n | A2
híd | мост | n | A1 | Lánchíd = Цепной мост
sarok | угол | n | A2 | a sarkon = на углу
park | парк | n | A1
templom | церковь | n | A1
múzeum | музей | n | A1
posta | почта | n | A1 | Hol van a posta? = Где почта?
kórház | больница | n | A1
iskola | школа | n | A1
egyetem | университет | n | A1
rendőrség | полиция | n | A2
könyvtár | библиотека | n | A1
mozi | кинотеатр | n | A1
színház | театр | n | A1
uszoda | бассейн | n | A2
fürdő | купальня, баня (термальная) | n | A1 | | | Будапешт знаменит термальными купальнями: Széchenyi, Gellért.
jobbra | направо | adv | A1 | Forduljon jobbra! = Поверните направо!
balra | налево | adv | A1
egyenesen | прямо | adv | A1 | Menjen egyenesen! = Идите прямо!
közel | близко | adv | A1 | Közel van? = Это близко?
messze | далеко | adv | A1
szemben | напротив | adv | A2
mellett | рядом с | post | A1
észak | север | n | A2
dél | юг; полдень | n | A1
kelet | восток | n | A2
nyugat | запад | n | A2
cím | адрес; заголовок | n | A1 | Mi a címed? = Какой у тебя адрес?
eltéved | заблудиться | v | A2 | Eltévedtem. = Я заблудился (заблудилась). | inf: eltévedni
`,
  },
];
