import type { RawSection } from './parse';

/** Самые частотные глаголы и прилагательные. Глаголы даны в словарной форме (3-е лицо ед. ч.). */
export const CORE: RawSection[] = [
  {
    category: 'verbs',
    data: `
lesz | становиться; будет | v | A2 | Holnap szép idő lesz. = Завтра будет хорошая погода. | inf: lenni; én leszek
megy | идти, ехать | v | A0 | Hová mész? = Куда ты идёшь? | inf: menni; én megyek, te mész, ő megy
jön | приходить, приезжать | v | A0 | Mikor jössz? = Когда ты придёшь? | inf: jönni; én jövök, te jössz, ő jön
eszik | есть (кушать) | v | A0 | Mit eszel? = Что ты ешь? | inf: enni; én eszem, te eszel, ő eszik
iszik | пить | v | A0 | Mit iszol? = Что ты пьёшь? | inf: inni; én iszom, te iszol, ő iszik
alszik | спать | v | A1 | A baba alszik. = Малыш спит. | inf: aludni; én alszom
beszél | говорить, разговаривать | v | A0 | Beszélek oroszul. = Я говорю по-русски. | inf: beszélni; én beszélek, te beszélsz
mond | сказать, говорить | v | A1 | Mit mondtál? = Что ты сказал? | inf: mondani
kérdez | спрашивать | v | A1 | | inf: kérdezni
válaszol | отвечать | v | A1 | | inf: válaszolni
lát | видеть | v | A1 | Látok egy házat. = Я вижу (какой-то) дом. | inf: látni
néz | смотреть | v | A1 | Tévét nézek. = Я смотрю телевизор. | inf: nézni
hall | слышать | v | A1 | | inf: hallani
szeret | любить; нравиться | v | A0 | Szeretem a kávét. = Я люблю кофе. | inf: szeretni
szeretne | хотел бы (вежливо) | v | A0 | Szeretnék egy kávét. = Я хотел бы кофе. | én szeretnék, te szeretnél, ő szeretne
akar | хотеть | v | A1 | Mit akarsz? = Чего ты хочешь? | inf: akarni
kell | надо, нужно | v | A1 | Mennem kell. = Мне надо идти.
lehet | можно; возможно | v | A1 | Itt lehet kártyával fizetni? = Здесь можно заплатить картой?
ad | давать | v | A1 | Adj egy tollat! = Дай ручку! | inf: adni
hoz | приносить | v | A1 | Hozok egy kávét. = Я принесу кофе. | inf: hozni
visz | нести, относить; везти | v | A1 | | inf: vinni; én viszek
tesz | класть, ставить | v | A1 | | inf: tenni; én teszek
csinál | делать | v | A1 | Mit csinálsz? = Что ты делаешь? | inf: csinálni
lakik | жить, проживать | v | A0 | Budapesten lakom. = Я живу в Будапеште. | inf: lakni; én lakom, te laksz, ő lakik
él | жить | v | A1 | Magyarországon élek. = Я живу в Венгрии. | inf: élni
ül | сидеть | v | A1 | | inf: ülni
áll | стоять | v | A1 | | inf: állni
fekszik | лежать | v | A2 | | inf: feküdni; én fekszem
főz | готовить (еду) | v | A1 | Ma én főzök. = Сегодня готовлю я. | inf: főzni
nyit | открывать | v | A1 | | inf: nyitni
zár | закрывать | v | A1 | | inf: zárni
kezd | начинать | v | A1 | | inf: kezdeni
befejez | заканчивать | v | A2 | | inf: befejezni
vár | ждать | v | A1 | Várok rád. = Я жду тебя. | inf: várni
talál | находить | v | A1 | | inf: találni
gondol | думать | v | A1 | Mire gondolsz? = О чём ты думаешь? | inf: gondolni
hisz | верить, полагать | v | A2 | | inf: hinni; én hiszek
tetszik | нравиться | v | A1 | Tetszik a város. = Мне нравится город. | inf: tetszeni
ismer | знать (быть знакомым) | v | A1 | Ismered Annát? = Ты знаешь Анну? | inf: ismerni
emlékszik | помнить | v | A2 | | inf: emlékezni; én emlékszem
találkozik | встречаться | v | A1 | Holnap találkozunk. = Завтра встретимся. | inf: találkozni; én találkozom
telefonál | звонить по телефону | v | A1 | | inf: telefonálni
hív | звать; звонить | v | A1 | | inf: hívni
küld | посылать | v | A1 | | inf: küldeni
kap | получать | v | A1 | | inf: kapni
marad | оставаться | v | A1 | | inf: maradni
pihen | отдыхать | v | A1 | | inf: pihenni
takarít | убирать | v | A2 | | inf: takarítani
mos | мыть, стирать | v | A2 | | inf: mosni
mosogat | мыть посуду | v | A2 | | inf: mosogatni
reggelizik | завтракать | v | A1 | | inf: reggelizni; én reggelizem
ebédel | обедать | v | A1 | | inf: ebédelni
vacsorázik | ужинать | v | A1 | | inf: vacsorázni; én vacsorázom
felkel | вставать | v | A1 | Hétkor kelek fel. = Я встаю в семь. | inf: felkelni
lefekszik | ложиться (спать) | v | A2 | | inf: lefeküdni; én lefekszem
sétál | гулять | v | A1 | | inf: sétálni
táncol | танцевать | v | A2 | | inf: táncolni
fordít | переводить | v | A2 | | inf: fordítani
bejön | входить (сюда) | v | A2 | Gyere be! = Входи! | inf: bejönni
kimegy | выходить | v | A2 | | inf: kimenni
elmegy | уходить, уезжать | v | A2 | | inf: elmenni
visszajön | возвращаться | v | A2 | | inf: visszajönni
megnéz | посмотреть | v | A2 | | inf: megnézni
megtanul | выучить | v | A2 | | inf: megtanulni
felhív | позвонить (кому-то) | v | A2 | Majd felhívlak. = Я тебе позвоню. | inf: felhívni
használ | использовать | v | A2 | | inf: használni
gyakorol | упражняться, практиковаться | v | A2 | Minden nap gyakorolok. = Я занимаюсь каждый день. | inf: gyakorolni
jelent | значить | v | A1 | Mit jelent ez? = Что это значит? | inf: jelenteni
tervez | планировать | v | B1 | | inf: tervezni
dönt | решать (принимать решение) | v | B1 | | inf: dönteni
változik | меняться | v | B1 | | inf: változni
`,
  },
  {
    category: 'adjectives',
    data: `
nagy | большой | adj | A0 | A ház nagy. = Дом большой.
kicsi | маленький | adj | A0 | A szoba kicsi. = Комната маленькая. | | Перед существительным обычно kis: kis szoba.
kis | маленький (перед существительным) | adj | A1 | egy kis ház = маленький дом
új | новый | adj | A0
régi | старый (о вещах); давний | adj | A1 | | | régi — о вещах, öreg — о живых существах.
öreg | старый (о людях и животных) | adj | A1
fiatal | молодой | adj | A1
szép | красивый | adj | A0 | Szép napot! = Хорошего дня!
csúnya | некрасивый, уродливый | adj | A1
hosszú | длинный | adj | A1
rövid | короткий | adj | A1
magas | высокий | adj | A1
alacsony | низкий | adj | A1
széles | широкий | adj | A2
keskeny | узкий | adj | A2
nehéz | тяжёлый; трудный | adj | A1 | A magyar nyelv nem nehéz! = Венгерский язык не трудный!
könnyű | лёгкий | adj | A1
gyors | быстрый | adj | A1
lassú | медленный | adj | A1
lassan | медленно | adv | A0 | Lassabban, kérem! = Помедленнее, пожалуйста!
gyorsan | быстро | adv | A1
érdekes | интересный | adj | A1
unalmas | скучный | adj | A1
fontos | важный | adj | A1
egyszerű | простой | adj | A1
bonyolult | сложный, запутанный | adj | B1
tiszta | чистый | adj | A1
piszkos | грязный | adj | A2
tele | полный, наполненный | adj | A2
üres | пустой | adj | A2
erős | сильный | adj | A1
gyenge | слабый | adj | A2
gazdag | богатый | adj | A2
szegény | бедный | adj | A2
igaz | верный, правдивый | adj | A2 | Ez igaz. = Это правда.
helyes | правильный | adj | A2
kész | готовый | adj | A1 | Kész vagyok. = Я готов(а).
híres | известный | adj | A2
kényelmes | удобный | adj | A2
kellemes | приятный | adj | A2
hangos | громкий | adj | A2
csendes | тихий | adj | A2
vastag | толстый (о предметах) | adj | A2
vékony | тонкий; худой | adj | A2
kövér | толстый (о человеке) | adj | A2
sovány | худой | adj | B1
`,
  },
];
