import type { RawSection } from './parse';

export const HOME: RawSection[] = [
  {
    category: 'home',
    data: `
ház | дом | n | A0 | A ház nagy. = Дом большой. | мн. házak · вин. házat
lakás | квартира | n | A1 | Kétszobás lakásban lakom. = Я живу в двухкомнатной квартире. | мн. lakások · вин. lakást
otthon | дом (домашний очаг); дома | n | A1 | Otthon vagyok. = Я дома.
szoba | комната | n | A1 | | мн. szobák · вин. szobát
konyha | кухня | n | A1 | | мн. konyhák · вин. konyhát
fürdőszoba | ванная комната | n | A1
hálószoba | спальня | n | A1
nappali | гостиная | n | A1
előszoba | прихожая | n | A2
mosdó | туалет (в общественных местах); раковина | n | A0 | Hol van a mosdó? = Где туалет?
vécé | туалет | n | A1 | | | Пишется также WC.
erkély | балкон | n | A1
terasz | терраса | n | A2
kert | сад | n | A0 | A kertben virágok vannak. = В саду есть цветы. | мн. kertek · вин. kertet
ablak | окно | n | A1 | | мн. ablakok · вин. ablakot
ajtó | дверь | n | A1 | Csukd be az ajtót! = Закрой дверь! | мн. ajtók · вин. ajtót
fal | стена | n | A1 | | мн. falak · вин. falat
padló | пол | n | A2
plafon | потолок | n | A2
lépcső | лестница | n | A1
lift | лифт | n | A1
emelet | этаж | n | A1 | A harmadik emeleten lakom. = Я живу на четвёртом этаже. | | Счёт этажей: földszint — первый (цокольный), első emelet — второй по-русски.
földszint | первый этаж (уровень земли) | n | A1
pince | подвал | n | A2
padlás | чердак | n | B1
tető | крыша | n | A2
kulcs | ключ | n | A1 | Hol a kulcsom? = Где мой ключ? | мн. kulcsok · вин. kulcsot
csengő | дверной звонок | n | A2
kapu | ворота; подъезд (вход в дом) | n | A2
garázs | гараж | n | A2
lakótelep | жилой массив, микрорайон | n | B1
albérlet | съёмное жильё | n | A2 | Albérletet keresek. = Я ищу жильё для аренды.
bérleti díj | арендная плата | phr | B1
rezsi | коммунальные платежи | n | B1 | Mennyi a rezsi? = Сколько стоят коммунальные услуги?
főbérlő | арендодатель | n | B1
lakótárs | сосед по квартире | n | A2
szomszéd | сосед | n | A1 | A szomszédom nagyon kedves. = Мой сосед очень милый.
fűtés | отопление | n | B1
villany | электричество; свет | n | A2 | Kapcsold fel a villanyt! = Включи свет!
áram | электрический ток, электричество | n | B1
gáz | газ | n | A2
`,
  },
  {
    category: 'furniture',
    data: `
bútor | мебель | n | A1 | | | В венгерском bútor можно считать: két bútor — два предмета мебели.
asztal | стол | n | A0 | A könyv az asztalon van. = Книга на столе. | мн. asztalok · вин. asztalt
szék | стул | n | A0 | | мн. székek · вин. széket
ágy | кровать | n | A1 | | мн. ágyak · вин. ágyat
kanapé | диван | n | A1
fotel | кресло | n | A1
szekrény | шкаф | n | A1
ruhásszekrény | платяной шкаф | n | A2
polc | полка | n | A1
könyvespolc | книжная полка | n | A2
íróasztal | письменный стол | n | A1
lámpa | лампа | n | A1
tükör | зеркало | n | A1 | | мн. tükrök · вин. tükröt
szőnyeg | ковёр | n | A2
függöny | штора, занавеска | n | A2
párna | подушка | n | A2
takaró | одеяло, плед | n | A2
ágynemű | постельное бельё | n | B1
fiók | ящик (выдвижной) | n | A2
hűtő | холодильник (разг.) | n | A1
hűtőszekrény | холодильник | n | A2
tűzhely | плита | n | A2
sütő | духовка | n | A2
mikró | микроволновка (разг.) | n | A2
mosógép | стиральная машина | n | A2
mosogatógép | посудомоечная машина | n | B1
porszívó | пылесос | n | B1
kád | ванна | n | A2
zuhany | душ | n | A2
mosogató | кухонная мойка | n | B1
csap | кран | n | B1
`,
  },
  {
    category: 'clothes',
    data: `
ruha | одежда; платье | n | A1 | Új ruhát vettem. = Я купила новое платье.
ing | рубашка | n | A1
póló | футболка | n | A1
pulóver | свитер | n | A1
nadrág | брюки | n | A1 | | | В венгерском nadrág — единственное число: egy nadrág.
farmer | джинсы | n | A1
szoknya | юбка | n | A1
kabát | пальто | n | A1 | Vedd fel a kabátod, hideg van! = Надень пальто, холодно!
dzseki | куртка | n | A1
zakó | пиджак | n | A2
öltöny | костюм (мужской) | n | A2
cipő | обувь, ботинки | n | A1 | | | cipő — тоже единственное число: egy cipő = пара обуви.
csizma | сапоги | n | A2
papucs | тапочки | n | A2
zokni | носки | n | A1
harisnya | колготки | n | A2
sapka | шапка | n | A1
kalap | шляпа | n | A2
sál | шарф | n | A1
kesztyű | перчатки | n | A2
öv | ремень, пояс | n | A2
táska | сумка | n | A1 | | мн. táskák · вин. táskát
zseb | карман | n | A2
fehérnemű | нижнее бельё | n | B1
pizsama | пижама | n | A2
fürdőruha | купальник | n | A2
esernyő | зонт | n | A2
szemüveg | очки | n | A2
méret | размер | n | A2 | Milyen méretben kéri? = Какой размер вам нужен?
felpróbál | примерять | v | A2 | Felpróbálhatom? = Можно примерить? | inf: felpróbálni
öltözik | одеваться | v | A2 | | inf: öltözni; én öltözöm
`,
  },
  {
    category: 'food',
    data: `
étel | блюдо, еда | n | A1
kaja | еда (разг.) | n | A2
reggeli | завтрак | n | A1 | Mit eszel reggelire? = Что ты ешь на завтрак?
ebéd | обед | n | A1
vacsora | ужин | n | A1
kenyér | хлеб | n | A0 | Kérek egy kenyeret. = Дайте, пожалуйста, хлеб. | мн. kenyerek · вин. kenyeret
kifli | рогалик | n | A1 | | | Самая популярная венгерская выпечка к завтраку.
zsemle | булочка | n | A1
vaj | сливочное масло | n | A1
sajt | сыр | n | A1
tojás | яйцо | n | A1
sonka | ветчина | n | A1
kolbász | колбаса (копчёная) | n | A1
szalámi | салями | n | A1
hús | мясо | n | A1 | | мн. húsok · вин. húst
csirke | курица | n | A1
marhahús | говядина | n | A2
sertéshús | свинина | n | A2
hal | рыба | n | A1 | | мн. halak · вин. halat
leves | суп | n | A1 | | | Венгерский обед почти всегда начинается с супа.
gulyásleves | гуляш (суп) | n | A1 | | | Настоящий венгерский гуляш — это суп, а не второе блюдо.
pörkölt | пёркёльт (тушёное мясо с паприкой) | n | A2
paprikás csirke | курица в соусе из паприки | phr | A2
halászlé | рыбацкий суп | n | A2
lángos | лангош (жареная лепёшка) | n | A1
palacsinta | блинчики | n | A1
rizs | рис | n | A1
tészta | макароны; тесто; пирожное | n | A1
krumpli | картофель | n | A1
burgonya | картофель (офиц.) | n | B1
zöldség | овощ, овощи | n | A1
gyümölcs | фрукт, фрукты | n | A1
alma | яблоко | n | A0 | | мн. almák · вин. almát
körte | груша | n | A1
banán | банан | n | A1
narancs | апельсин | n | A1
citrom | лимон | n | A1
szőlő | виноград | n | A1
eper | клубника | n | A2
cseresznye | черешня | n | A2
meggy | вишня | n | A2 | | | Не путать с megy («идёт»): двойная согласная меняет слово.
barack | персик; абрикос | n | A2 | | | sárgabarack — абрикос, őszibarack — персик.
dinnye | дыня; арбуз | n | A2 | | | görögdinnye — арбуз, sárgadinnye — дыня.
paradicsom | помидор | n | A1
uborka | огурец | n | A1
paprika | перец (овощ); паприка | n | A1
hagyma | лук | n | A1
fokhagyma | чеснок | n | A2
répa | морковь | n | A1
káposzta | капуста | n | A2
gomba | гриб | n | A1
saláta | салат | n | A1
bab | фасоль | n | A2
borsó | горох | n | A2
kukorica | кукуруза | n | A2
só | соль | n | A1 | | | Не путать: só — «соль» (ш), szó — «слово» (с).
bors | перец (чёрный, специя) | n | A2
cukor | сахар | n | A1 | Cukor nélkül kérem. = Без сахара, пожалуйста.
méz | мёд | n | A1
liszt | мука | n | A2
olaj | масло (растительное) | n | A2
tejföl | сметана | n | A2 | | | Важнейший продукт венгерской кухни.
túró | творог | n | A2
joghurt | йогурт | n | A1
torta | торт | n | A1
sütemény | пирожное, выпечка | n | A1
csokoládé | шоколад | n | A1
fagylalt | мороженое | n | A1
fagyi | мороженое (разг.) | n | A1
pizza | пицца | n | A0
szendvics | бутерброд, сэндвич | n | A1
édes | сладкий | adj | A1
sós | солёный | adj | A1
csípős | острый | adj | A2 | Ez nagyon csípős! = Это очень остро!
savanyú | кислый | adj | A2
keserű | горький | adj | A2
finom | вкусный | adj | A0 | Nagyon finom! = Очень вкусно!
friss | свежий | adj | A1
éhes | голодный | adj | A1 | Éhes vagyok. = Я голоден (голодна).
`,
  },
  {
    category: 'drinks',
    data: `
ital | напиток | n | A1
víz | вода | n | A0 | Egy pohár vizet kérek. = Стакан воды, пожалуйста. | мн. vizek · вин. vizet
ásványvíz | минеральная вода | n | A1 | szénsavas ásványvíz = газированная минеральная вода
szódavíz | содовая, газированная вода | n | A2
csapvíz | вода из-под крана | n | A2
kávé | кофе | n | A0 | Kérek egy kávét. = Кофе, пожалуйста. | мн. kávék · вин. kávét
tea | чай | n | A0 | | мн. teák · вин. teát
tej | молоко | n | A1 | | вин. tejet
gyümölcslé | фруктовый сок | n | A1
narancslé | апельсиновый сок | n | A1
almalé | яблочный сок | n | A1
üdítő | безалкогольный напиток, газировка | n | A1
sör | пиво | n | A1 | Egy korsó sört kérek. = Кружку пива, пожалуйста. | мн. sörök · вин. sört
bor | вино | n | A1 | | мн. borok · вин. bort
vörösbor | красное вино | n | A1
fehérbor | белое вино | n | A1
fröccs | фрёч (вино с содовой) | n | A2 | | | Типичный венгерский летний напиток.
pálinka | палинка (фруктовая водка) | n | A2
pohár | стакан, бокал | n | A1 | | мн. poharak · вин. poharat
csésze | чашка | n | A1
üveg | бутылка; стекло | n | A1
korsó | кружка | n | A2
szomjas | испытывающий жажду | adj | A1 | Szomjas vagyok. = Я хочу пить.
egészségedre | на здоровье (тост) | phr | A1 | | | Произносится, когда чокаются.
`,
  },
  {
    category: 'restaurant',
    data: `
étterem | ресторан | n | A1 | | мн. éttermek · вин. éttermet
kávézó | кафе, кофейня | n | A1
cukrászda | кондитерская | n | A2
kocsma | пивная, бар | n | A2
pincér | официант | n | A1 | A pincér hozza az étlapot. = Официант приносит меню.
étlap | меню | n | A1 | Kérhetem az étlapot? = Можно меню?
itallap | меню напитков | n | A2
asztalfoglalás | бронирование столика | n | B1
foglal | бронировать | v | A2 | Szeretnék asztalt foglalni. = Я хотел бы забронировать столик. | inf: foglalni
rendel | заказывать | v | A1 | Mit rendelsz? = Что ты закажешь? | inf: rendelni
kér | просить; хотеть (заказать) | v | A0 | Egy kávét kérek. = Один кофе, пожалуйста. | inf: kérni; én kérek
számla | счёт | n | A1 | A számlát kérem! = Счёт, пожалуйста!
fizet | платить | v | A1 | Kártyával fizetek. = Я заплачу картой. | inf: fizetni
borravaló | чаевые | n | A2 | | | Обычно 10–15%; часто их называют сразу при оплате.
szervizdíj | плата за обслуживание | n | B1
előétel | закуска | n | A2
főétel | основное блюдо | n | A2
desszert | десерт | n | A1
köret | гарнир | n | A2
adag | порция | n | A2
villa | вилка | n | A1
kés | нож | n | A1
kanál | ложка | n | A1
tányér | тарелка | n | A1
szalvéta | салфетка | n | A2
vegetáriánus | вегетарианский; вегетарианец | adj | A2
foglalt | занято | adj | A1 | Ez a hely foglalt? = Это место занято?
szabad | свободно; свободный | adj | A1 | Szabad ez a hely? = Это место свободно?
`,
  },
  {
    category: 'supermarket',
    data: `
bolt | магазин | n | A0 | Megyek a boltba. = Я иду в магазин. | мн. boltok · вин. boltot
üzlet | магазин; сделка | n | A1
élelmiszerbolt | продуктовый магазин | n | A2
közért | продуктовый магазин (разг., старое название) | n | A2
szupermarket | супермаркет | n | A1
piac | рынок | n | A1 | | | Центральный рынок Будапешта — Nagycsarnok.
pék | пекарь; пекарня | n | A2
pékség | пекарня | n | A2
hentes | мясник; мясная лавка | n | B1
kosár | корзина | n | A2
bevásárlókocsi | тележка для покупок | n | B1
pénztár | касса | n | A1 | | | Здесь «касса» — место оплаты.
zacskó | пакет (полиэтиленовый) | n | A2 | Kér zacskót? = Вам нужен пакет?
akció | акция, скидка | n | A2
kilogramm | килограмм | n | A1
kiló | кило (разг.) | n | A1 | Egy kiló almát kérek. = Килограмм яблок, пожалуйста.
deka | 10 граммов (декаграмм) | n | A2 | Húsz deka sajtot kérek. = 200 граммов сыра, пожалуйста. | | Венгры взвешивают сыр и колбасу в «дека»: 10 deka = 100 г.
liter | литр | n | A1
doboz | коробка; банка | n | A2
csomag | пакет, упаковка; посылка | n | A2
kér még valamit? | вам ещё что-нибудь? | phr | A1 | — Kér még valamit? — Nem, köszönöm. = — Что-нибудь ещё? — Нет, спасибо.
más valamit? | что-нибудь ещё? | phr | A2
`,
  },
  {
    category: 'shopping',
    data: `
vásárol | делать покупки | v | A1 | Szombaton vásárolok. = В субботу я делаю покупки. | inf: vásárolni
bevásárol | закупаться (продуктами) | v | A2 | | inf: bevásárolni
vesz | покупать; брать | v | A1 | Mit veszel? = Что ты покупаешь? | inf: venni; én veszek
elad | продавать | v | A2 | | inf: eladni
eladó | продавец; продаётся | n | A1 | | | На объявлениях: «Eladó» — «Продаётся».
vevő | покупатель | n | A2
ár | цена | n | A1 | Mi az ára? = Какая цена?
olcsó | дешёвый | adj | A1
drága | дорогой (о цене); дорогой (в обращении) | adj | A1 | Ez túl drága. = Это слишком дорого.
kerül | стоить (о цене) | v | A1 | Mennyibe kerül? = Сколько стоит? | inf: kerülni
kedvezmény | скидка | n | B1
leárazás | распродажа | n | B1
nyitva | открыто | adv | A1 | | | Табличка на двери: «Nyitva» — «Открыто».
zárva | закрыто | adv | A1 | Vasárnap zárva. = В воскресенье закрыто.
nyitvatartás | часы работы | n | B1
bevásárlóközpont | торговый центр | n | A2
pláza | торговый центр (разг.) | n | A2
blokk | чек | n | A2 | Kéri a blokkot? = Вам нужен чек?
nyugta | квитанция, чек | n | B1
visszajáró | сдача | n | B1
csere | обмен | n | B1
garancia | гарантия | n | B1
`,
  },
  {
    category: 'money',
    data: `
pénz | деньги | n | A1 | Nincs nálam pénz. = У меня нет с собой денег. | вин. pénzt
forint | форинт (валюта Венгрии) | n | A0 | Ez ezer forint. = Это тысяча форинтов.
euró | евро | n | A1
készpénz | наличные | n | A2 | Készpénzzel fizetek. = Я заплачу наличными.
kártya | карта | n | A1 | Fizethetek kártyával? = Можно заплатить картой?
bankkártya | банковская карта | n | A2
bank | банк | n | A1
bankszámla | банковский счёт | n | B1 | Szeretnék bankszámlát nyitni. = Я хотел бы открыть банковский счёт.
számlaszám | номер счёта | n | B1
bankautomata | банкомат | n | A2
pénzváltó | обменный пункт | n | A2
árfolyam | курс (валюты) | n | B1
aprópénz | мелочь, мелкие деньги | n | A2
érme | монета | n | B1
bankjegy | банкнота | n | B1
fizetés | зарплата; оплата | n | A2
megtakarítás | сбережения | n | B2
kölcsön | заём; взаймы | n | B1
hitel | кредит | n | B1
adó | налог | n | B1
átutalás | банковский перевод | n | B1
befizet | вносить (платёж) | v | B1 | | inf: befizetni
költ | тратить | v | A2 | Sok pénzt költök ruhára. = Я трачу много денег на одежду. | inf: költeni
spórol | экономить, копить | v | A2 | | inf: spórolni
`,
  },
];
