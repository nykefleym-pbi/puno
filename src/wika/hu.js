// Every caption in Hungarian, in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf, tapos } from '../sabi.js'

export const APP = {
  name: 'Punô, spórolós kihívás',
  title: ['A digitális', 'alkansyám'],
  pitch: ['Spórolni most lett könnyebb!', 'Az alkansya egy Fülöp-szigeteki persely. Ez itt elfér a kezedben!'],
  start: 'Kezdjünk spórolni',
  restore: 'Spóroltál már itt? Hozd vissza.',
  again: 'Spórolunk megint?',
  againOld: 'Egy régi folytatása', againNew: 'Most egy új alkansya',
  moved: 'A Punô elköltözött.', movedText: (url) => `Az új címe: ${url}. A megtakarításod veled költözik, ha van térerőd.`, movedAct: 'Az új Punô megnyitása',
  heroAlt: 'Egy nő érmét dob egy konzervdoboz-perselybe',
  lolaAlt: 'Egy nagymama átöleli a teli alkansyáját',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Kupakok', 'tansan'], ['history', 'Napló', 'listahan'], ['settings', 'Beállítások', 'ayos']]

export const LIPAT = {
  title: 'Az alkansyáid', now: 'most nyitva', add: 'Új alkansya', full: 'Már három fut egyszerre. Fejezz be vagy szüneteltess egyet, mielőtt újat kezdesz.',
  old: 'Folytatnál egy régit?',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'Annyi alkansya, amennyit csak akarsz', once: 'Egyszer fizetsz, Fülöp-szigeteki pesóban.',
  soon: 'Hamarosan', isa: 'Csak egyszer fizetsz', more: 'További információ',
  full: 'Mind a három ingyenes alkansyád használatban van.',
  why: [
    ['alkansya', 'Korlátlan számú alkansya', 'Mind egyszerre, minden álmodra egy. Az első három ingyenes marad.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Közös spórolás ismerősökkel, itt a Punôban, ahol sorban mindenki megkapja az összeget. Még dolgozunk rajta. Ha elkészül, csak a szervezőnek kell Unlimited, felár nélkül. A meghívottak ingyen csatlakoznak.'],
    ['pahinga', 'Nincs havi előfizetés', 'Most fizetsz, és kész. Később nem vonunk le semmit.'],
    ['listahan', 'A megtakarításod nem változik', 'Minden befizetésed, összeged és bejegyzésed megmarad.'],
  ],
  buy: (a) => `${peso(a)} kifizetése`, opening: 'Nyílik a fizetési oldal…', again: 'Fizetés folytatása',
  how: 'GCash, Maya, QR Ph vagy kártya, a PayMongo oldalán. A Punô soha nem látja a kártyádat vagy az e-pénztárcádat. Ez az app ára, nem a megtakarításodba kerül.',
  have: 'Van helyreállító kódom',
  waiting: 'Várjuk a fizetésedet', waitingText: 'Amint megerősítik, rögtön megnyílik. Ezt nyugodtan bezárhatod, és spórolhatsz tovább.', unpaid: 'Még nem fizettem',
  elsewhere: 'Ez a fizetés nincs itt', elsewhereText: 'Ha már fizettél, menj vissza abba a Punôba, ahol a fizetésre koppintottál. Ott nyílik meg.',
  failed: 'Nem sikerült a fizetés', failedText: 'Megpróbálhatod újra, vagy fizethetsz más módon.',
  cancelled: 'A fizetés félbemaradt', cancelledText: 'Semmi gond. Itt megtalálod, amikor készen állsz.', cancel: 'Fizetés törlése',
  refunded: 'Visszatérítettük a fizetésedet', refundedText: 'Semmi sem törlődött, minden alkansyád fut tovább. Újat megint csak akkor kezdhetsz, ha háromnál kevesebb fut.',
  lost: 'Hozzuk vissza az Unlimitedet', lostText: 'Ezt a telefont már nem ismerjük fel. Írd be a helyreállító kódodat, hogy újra megnyíljon.',
  stale: 'Rég nem volt internet', staleText: 'Csatlakozz egy pillanatra, hogy újra ellenőrizhessük az Unlimitedet. Az alkansyáid továbbra is működnek.', retry: 'Újra',
  done: 'Tiéd az Unlimited!', doneText: 'Köszönjük! Annyi alkansyát indíthatsz, amennyit csak akarsz.', add: 'Új alkansya',
  doneToast: 'Megnyílt a Punô Unlimited!',
  row: (a) => `${peso(a)}, egyszeri fizetés`, rowOwned: 'Nyitva van. Köszönjük!',
  problem: { slow: 'Ez sok próbálkozás volt. Pihenj egy órát.', other: 'A szerver nem érhető el. Nézd meg az internetet, és próbáld újra.' },
}
export const CODE = {
  title: 'Helyreállító kód', make: 'Helyreállító kód készítése', makeAgain: 'Új helyreállító kód készítése',
  why: 'Ez az egyetlen kulcsod, ha telefont cserélsz, vagy törlődik az app. A Punôhoz nincs e-mail és jelszó.',
  row: 'Új telefonhoz', rowNone: 'Még nincs kódod. Készíts egyet most.',
  replace: 'Ha újat készítesz, a régi nem működik többé.', act: 'Kód készítése', making: 'Készül…',
  once: 'Csak egyszer mutatjuk meg. Olyan helyre tedd, ahol csak te látod: akié a kód, azé az Unlimited.',
  copy: 'Másolás', copied: 'Kimásolva!', save: 'Mentés fájlba', kept: 'Eltettem',
  fileText: (code) => `Punô Unlimited helyreállító kód\n\n${code}\n\nÚj telefonon: nyisd meg a Punôt, ${SETTINGS.title}, ${UNLIMITED.have}.\nNe add oda senkinek.\n`,
  enter: 'Írd be a kódot', label: 'A helyreállító kódod', hint: 'PUNO az eleje. Kisbetűvel is jó, a kötőjelek el is maradhatnak.', restore: 'Unlimited visszahozása', restoring: 'Ellenőrzés…',
  notRecord: 'Ez csak az Unlimitedet hozza vissza. A megtakarításodhoz a mentett fájlt használd.',
  wrong: 'Ez a kód nem egyezik. Nézd meg még egyszer.', refunded: 'Az ehhez a kódhoz tartozó Unlimitedet visszatérítettük.', slow: 'Túl sok hibás próbálkozás. Próbáld újra egy óra múlva.',
}

export const PICK = 'Válassz alkansyát'
export const KINDS = {
  same: { title: 'Konzervdoboz', what: 'Minden alkalommal ugyanannyi.', open: 'Nyissuk ki!' },
  growing: { title: 'Bambusz', what: 'Egyre több, egyre kevesebb, vagy jól összekeverve.', open: 'Hasítsuk szét!' },
  board: { title: 'Faláda', get what() { return `Válassz egy számot, annyit dobsz be. Legkevesebb ${laki(1)}, legtöbb ${laki(100)}, mindegyik csak egyszer.` }, open: 'Nyissuk ki a ládát!' },
  bill: { title: 'Malacpersely', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Tegyél félre minden bankjegyet, ami az utadba kerül: ${peso(a)}. A malac hízik, te gazdagodsz.`, open: 'Törjük össze a malacot!' },
  dates: { title: 'Régi falinaptár', what: 'Minden napra egy összehajtott bankjegy, amíg be nem telik a hónap.', whatOf: (a) => `Minden napra egy összehajtott bankjegy, ${peso(a)}, amíg be nem telik a hónap.`, open: 'Szedjük össze mindet!' },
  bottle: { title: 'Műanyag palack', what: 'Bármilyen érme, bármelyik nap. Töltsd meg a nyakáig.', open: 'Vágjuk szét a palackot!' },
}

export const SETUP = {
  name: 'Erre spórolok...', namePlaceholder: 'Új telefon', noName: 'Csak úgy spórolok',
  often: 'Ilyen gyakran spórolok...',
  daily: ['Naponta', 'Aprópénz, napról napra.'], weekly: ['Hetente', 'Hetente egyszer.'], biweekly: ['Fizetéskor', 'Rögtön fizetéskor, mielőtt elfogy.'], monthly: ['Havonta', 'A számlákkal együtt.'],
  daily365: 'A 365 napos spórolós kihívás.',
  payday: 'Mikor van fizetés?', semi: '15-én és hó végén', every2: 'Kéthetente',
  amount: 'Minden alkalommal ennyit dobok be...', least: 'A legkisebb összeg, amit bedobok...', leastHint: 'Minden bedobás ennyivel nő is.',
  quick: 'Gyors választás', get amountError() { return `Legalább ${peso(money().least)}, legfeljebb ${peso(money().most)}.` },
  order: 'Ezzel szeretném kezdeni...', small: 'Legkisebb', big: 'Legnagyobb', mix: 'Vegyesen',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Mint a tombolán, összevissza: a legkisebb ${peso(c.amount)}, a legnagyobb ${peso(Math.max(...c.circles.map((x) => x.amount)))}.`,
  bill: 'Melyik bankjegyet teszed félre?',
  months: 'Minden napot beborítok ennyi ideig:', monthsOf: { 1: '1 hónap', 3: '3 hónap', 6: '6 hónap', 12: '1 év' }, monthsHint: (n, a) => `${n} nap, egyenként ${peso(a)}.`,
  goal: 'Eddig szeretném megtölteni:', goalHint: 'Minden alkalommal annyit dobsz be, amennyit szeretnél, amíg el nem éred.',
  start: 'Ekkor kezdem...', startError: 'Válaszd a mai napot vagy egy későbbit.',
  plan: 'Az ígéretem', full: 'Összespórolok', reason: 'Erre',
  firstDrop: 'Első nap', lastDrop: 'Utolsó nap', count: 'Bedobások',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 szám, soha nem késő', countBill: (a) => `100 bankjegy, egyenként ${peso(a)}`, countBottle: 'Bármilyen érme, bármelyik nap',
  go: 'Kezdjük!', sum: 'gyűlik majd össze',
}
export const HOW_OFTEN = { daily: 'minden nap', weekly: 'minden héten', biweekly: 'kéthetente', semi: '15-én és hó végén', monthly: 'minden hónapban' }
const UNIT = { daily: 'nap', weekly: 'hét', biweekly: 'fizetés', semi: 'fizetés', monthly: 'hónap' }
const unitOf = (c) => ({ board: 'szám', bill: 'bankjegy' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => (c.kind === 'board' ? `Szám: ${n}` : `${n}. ${unitOf(c)}`))

export const HOME = {
  region: 'Az alkansyád', goal: 'Cél', meter: 'Eddig összegyűlt',
  drop: (a) => `Bedobok: ${peso(a)}`, hide: (a) => `Félreteszek: ${peso(a)}`, stick: (a) => `Felragasztok: ${peso(a)}`,
  today: 'ma', on: (d) => day(d), bill: 'amikor kerül egy', coins: 'Érméket dobok be', coinsLine: 'bármennyit, bármikor',
  finishWith: (a) => `Befejezem: ${peso(a)}`,
  allIn: 'Minden bedobás megvan', allInLine: 'Kivettél belőle, ezért még nincs tele. Tegyél bele, vagy fejezd be itt.',
  pick: 'Válassz egy számot', pickLine: 'Dobj be annyit, aztán koppints rá itt.', picked: (list) => `Ma bedobva: ${list}`, pickedLine: 'Még egy belefér, ha szeretnéd.',
  missed: (n, a) => `${n} bedobás elmaradt: ${peso(a)}`, missedLine: 'Nincs kamat, nincs szidás. Dobd be, amikor tudod.', dropOld: (c, x) => `Bedobom: ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'A bedobásaid', count: (done, all) => (all ? `${all} bedobásból ${done} megvan` : done ? `Eddig ${done} bedobás` : 'Még nincs bedobás'), each: (a) => `egyenként ${peso(a)}`, get board() { return `${laki(1)} - ${laki(100)}` }, bottle: 'bármilyen érme, bármelyik nap',
  page: (c, a, b, all) => `${a} - ${b}. ${unitOf(c)}${all ? `, összesen ${all}` : ''}`, loose: (a) => `Ráadás: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'bedobva' : `még nincs${due ? `, ${day(due)}` : ''}`}`,
  more: 'Be vagy ki', streak: (n) => `${n} egymás után!`, rest: (n, d) => `${n} egymás után! ${tapos(`A következő: ${day(d)}`)}`,
}
export const PAANO = {
  title: 'Hogyan működik?', open: 'Az alkansya használata',
  steps: (c, paged, many) => [
    ['alkansya', 'Bedobás', {
      board: 'Koppints egy számra, ha már félretettél annyit.',
      dates: 'Koppints a sárga gombra, ha már félretetted a pénzt, és a bankjegy a napjára ragad. Magára a napra is koppinthatsz.',
      bottle: 'Számold meg az érméket, koppints a sárga gombra, és írd be, melyikből mennyi van. A palack egyre telik.',
    }[c.kind] ?? 'Koppints a sárga gombra, ha már félretetted a pénzt. Magára a számra is koppinthatsz.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Lapozás', 'Felfelé a következő hónap, lefelé vissza.'] : ['swipe', 'Lapozás', 'Húzd balra vagy jobbra, hogy lásd a többi bedobást.']),
    ['dagdag', 'Ráadás', { dates: 'Maradt aprópénzed? Az aljára esik, a napok alá.', bottle: 'Van egy bankjegyed, vagy megspóroltál valamit? Add hozzá itt, az is a palackot tölti.' }[c.kind] ?? 'Maradt aprópénzed? Az aljára esik, a számok alá.'],
    ['listahan', 'Más alkansyák', 'Koppints felül a névre, ha váltanál vagy újat kezdenél. ' + (many ? 'Annyi lehet, amennyit csak akarsz.' : 'Három lehet egyszerre.')],
    ['magnet', 'Kivétel', { dates: 'Ha kiveszel belőle, először a ráadás megy el. Ha az nem elég, az utolsó bedobások következnek, és a napjaik újra megnyílnak.', bottle: 'Ha kiveszel belőle, a palack szintje csökken.' }[c.kind] ?? 'Ha kiveszel belőle, először a ráadás megy el. Ha az nem elég, az utolsó bedobások következnek, és a számaik újra megnyílnak.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'Rázzuk, rázzuk… még semmi hang.'], [1e-9, 'Csing! Van benne valami.'], [10, 'Csing-csing! Kezd csörögni.'], [25, 'Egyre hangosabb. Meg ne hallják a tesóid!'],
    [50, 'Félig van! Nehéz, mint a szemhéjad ebéd után.'], [75, 'Tömve van. Már alig csörög.'], [92, 'Már csak egy kicsit kell beletuszkolni!']],
  [[0, 'Rázzuk, rázzuk… a malac még éhes.'], [1e-9, 'Zizz! Papír van benne.'], [10, 'Zizz, zizz. Hízik.'], [25, 'Kerekedik. Tartsd távol a grilltől.'],
    [50, 'Félig van! Micsoda pocak.'], [75, 'Tömve van. Alig áll a lábán.'], [92, 'Még egy falat!']],
  [[0, 'Libeg, lobog… egyelőre csak napok.'], [1e-9, 'Zizz! Egy nap már be van borítva.'], [10, 'Zizz, zizz. Egyre vastagabb.'], [25, 'Szép vastag, mint a pékség naptára.'],
    [50, 'Félúton! Már alig látszanak a napok.'], [75, 'Tele van. Tarts ki, kis szög!'], [92, 'Már csak pár nap!']],
)

const PASOK = [' bekerült!', ' bekerült! Valahol egy tejes tea durcázik.', ' bekerült! De szép hangja van.', ' bekerült! Ma nincs hirtelen vásárlás.', ' bekerült! A jövőbeli éned imád.', ' bekerült! Az online kosár vesztett.',
  ' bekerült! Kis lépések, nagy álmok!', ' bekerült! Mégis van önuralmad!', ' bekerült! Egy lépéssel közelebb a célhoz!', ' bekerült! Spórolós mód: BE!', ' bekerült! Innen nincs visszaút!',
  ' bekerült! A pénztárcád köszöni!', ' bekerült! Nem kell megvenni csak azért, mert akciós!', ' bekerült! Fegyelemből gazdag vagy!', ' bekerült! Apránként odaérsz!', ' bekerült! Köszönöm, múltbeli énem!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Hé, ez már haladás!'], [500, 'Ez már nem vicc!'], [1000, 'Megvan az első ezres!', 'Megvan a következő szint!'], [2000, 'Nézd, hogy nő!'], [5000, 'Téged semmi sem állít meg!'], [10000, 'A jövőbeli éned örömkönnyeket sír!']],
  [[25, 'Csak így tovább!'], [50, 'Félúton az álmodhoz!'], [75, 'Már csak egy kicsi hiányzik!'], [100, 'LEGENDÁS SPÓROLÁS!']],
  (a, line) => `Már ${a}! ${line}`, (percent, line) => `${percent}% megvan! ${line}`,
)

export const TANSAN = {
  title: 'Kupakok', line: 'A Fülöp-szigeteken a gyerekek az utcán gyűjtötték ezeket. Te a spórolásért kapod.', count: (n, all) => `${n} megvan, összesen ${all}`,
  next: 'Következő kupak:', got: 'Megvan', not: 'Még nincs',
  row: (n) => `${n} egymás után`, rowLine: 'Egyet sem hagytál ki. Csak így tovább!',
}
const drops = (n) => `Még ${n} bedobás`, left = (a) => `Még ${peso(a)}`
export const BADGES = {
  buena: { name: 'A legelső', how: 'Az első bedobásod', left: drops },
  pito: { name: 'Hét egymás után', how: '7 bedobás kihagyás nélkül', left: drops },
  tipid: { name: 'Költésgátló', how: '3 ráadás el nem költött pénzből', left: (n) => `Még ${n} ráadás el nem költött pénzből` },
  bawi: { name: 'Visszatérés', how: 'Egy elmaradt bedobás pótolva' },
  dosena: { name: 'Egy tucat', how: '12 bedobás kihagyás nélkül', left: drops },
  libo: { get name() { return ilan(1000, 'Ezer') }, get how() { return `Összegyűlt: ${laki(1000)}` }, left },
  sandaan: { name: 'Száz', how: 'Összesen 100 bedobás', left: drops },
  kalahati: { name: 'Félút', how: 'Egy cél fele megvan', left },
  tibay: { name: 'Lepecsételve', how: 'A feléig, kivétel nélkül' },
  sampu: { get name() { return ilan(10000, 'Tízezer') }, get how() { return `Összegyűlt: ${laki(10000)}` }, left },
  puno: { name: 'Csordultig', how: 'Megtelt egy alkansya', left },
  isapa: { name: 'Még egy', how: 'Bedobás egy második alkansyába' },
}

export const FULL = {
  title: 'Megtelt!', line: (name) => `Már nem is csörög. A cél: „${name}”.`, open: 'Néhány bedobás még nyitva van, de a célt elérted.',
  title2: 'Itt van!', line2: (c) => `A kezdés napja: ${tapos(fullDay(c.start))} Azóta csak dobáltad, dobáltad. Most már van mit kivenni.`, warn: (name) => `Emlékeztető: ez erre van: „${name}”, nem arra, hogy az egész utcát meghívd.`,
  finish: 'Kihívás befejezése', got: 'Nálam van', closedAlt: 'Egy teli alkansya, amiből kilóg egy bedobás', openAlt: 'Egy nyitott, túlcsorduló alkansya',
}

export const BUKAS = {
  silip: 'Előbb kukkantsunk bele…', laktaw: 'Átugrom', saya: 'Egy nő örömében mindkét karját felemeli',
  gamit: { same: 'Konzervnyitót kérek!', growing: 'Jön a penge! Hátrébb.', board: 'Kalapács! Csak az oldalát.', bill: 'Bocs, malacka. Az álomért van.', dates: 'Ideje összeszedni! Minden lapról, egy se maradjon.', bottle: 'Olló! Pont a közepén.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` A cél: „${name}”.`)
export const KARD = {
  open: 'Megosztható kártya', titleStart: 'Elindultunk!', titleFull: 'Na, mutasd meg!', lineStart: 'Oszd meg az első napodat, hátha valaki veled spórol.', lineFull: 'Hátha ragadós, és mások is elkezdik.',
  selfie: 'Szelfi készítése', again: 'Új szelfi', remove: 'Szelfi törlése', share: 'Megosztás', save: 'Mentés', later: 'Talán később', saved: 'Kártya mentve.',
  note: 'Ez a kártya itt, a telefonodon készült. A Punô nem őriz meg képet, és összeg sem látszik rajta.',
  start: ['Ma elkezdek', 'spórolni!'], startLine: (name) => `Spórolok, és nem adom fel!${forName(name)}`, first: (c) => (c.kind === 'bottle' ? ['Az első', 'érméim'] : [`1. ${c.kind === 'board' ? 'bedobás' : unitOf(c)}`, `összesen ${c.circles.length}`]),
  full: ['Tele van az', 'alkansyám!'], fullLine: (name) => `Összegyűlt, érméről érmére!${forName(name)}`,
  early: ['Kinyitottam az', 'alkansyámat!'], alt: 'A megosztható kártyád',
  invite: 'Te jössz! Spórolj itt:', text: 'Te jössz! Spórolj a Punôval: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'Mégse', close: 'Bezárás', save: 'Mentés', back: 'Vissza', dot: '.' }
export const MONEY = {
  title: 'Be vagy ki', what: 'Mi történt?', extra: 'Ráadást teszek be', out: 'Kivettem belőle', amount: 'Mennyit?',
  extraHint: 'Ez a bedobásaidon felül van. Rögtön hozzáadódik az összeghez.',
  from: 'Azért maradt meg, mert...', choose: 'Válassz egyet', skipped: ['Inkább gyalog mentem', 'Otthonról vittem ebédet', 'Kaptam egy bónuszt', 'Volt egy mellékmunkám', 'Diétázom, na', 'Lehet, hogy elfelejtettem egy számlát'],
  other: 'Valami más', otherHint: 'Írd ide', otherBack: 'Választás a listából',
  outHint: 'Ne aggódj, majd pótoljuk. Először a ráadás megy el, aztán az utolsó bedobások.',
  coins: 'Hány érme?', coinsLine: 'Koppints egy érmére, hogy hozzáadj egyet, vagy írd be, hány van.', coin: (a) => `Hozzáadás: ${peso(a)}`, less: (a) => `Elvétel: ${peso(a)}`, many: (a) => `Hány darab van? ${peso(a)}`, drop: 'Bedobom', noCoins: 'Tegyél bele legalább egy érmét.',
  spent: 'Ennek a pénznek egy részét már kivetted, ezért nem maradna benne elég.',
  tooMuch: (a) => `Az alkansyában csak ennyi van: ${peso(a)}.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} ráadás`}, bekerült!`, outDone: (a) => `${peso(a)} kivéve. Spórolunk tovább.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Érmék' : 'Ráadás') : 'Kivétel'), date: 'Melyik nap?', time: 'Mikor?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Csak a mai vagy korábbi nap.', changed: 'Módosítva.', change: 'Módosítás', delete: 'Törlés', deleted: 'Törölve.',
}
export const MOVE = {
  title: 'Dátumok áthelyezése', act: 'Áthelyezés', done: 'Áthelyezve. Megy tovább a sor.', row: 'Az elmaradt bedobásokhoz',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, új napja:`, rest: 'A többi követi, mint a sor az állomáson.', last: 'Az utolsó bedobás napja:', goal: (a) => `A cél ugyanaz marad: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Emlékeztető', row: (time) => (time ? `Beállítva: ${clock(time)}` : 'Még nincs. Állítsunk be egyet.'), time: 'Hány órakor?',
  line: (c, first) => `Tegyünk emlékeztetőt a telefonod naptárába a bedobásaidhoz. Alkansya: ${c.name}. ${tapos(`Kezdés: ${fullDay(first)}`)}`,
  google: 'Hozzáadás a Google Naptárhoz', mine: 'Hozzáadás a naptáramhoz', other: 'Másik naptáralkalmazás',
  note: 'A Google Naptárad értesítési beállításait követi (általában 30 perccel minden bedobás előtt). Ezt módosíthatod, mielőtt hozzáadod az emlékeztetőt.', moveFirst: 'Előbb helyezd át a dátumokat, hogy legyen következő bedobás, amire emlékeztethet.',
  ask: 'Elmentetted a naptáradba?', askText: 'Minden alkansyához kell emlékeztető, hogy a spórolás szokássá váljon.', yes: 'Igen, beállítottam', have: 'Már van erre emlékeztetőm',
  event: (c) => `Bedobás: ${c.name}`, details: (url) => `Tedd a perselyedbe, a bankba vagy az e-pénztárcádba, aztán koppints a Bedobok gombra a Punôban: ${url}`,
}
export const TIPS = {
  title: 'Hozzáadás a kezdőképernyőhöz', text: 'Tedd az ikont a kezdőképernyőre, hogy gyorsabban megnyisd', add: 'Ikon hozzáadása', later: 'Talán később',
  iphone: 'A Safariban koppints a Megosztás gombra, majd a „Főképernyőhöz adás” lehetőségre.', android: 'A böngésző menüjében koppints a „Hozzáadás a kezdőképernyőhöz” vagy az „Alkalmazás telepítése” lehetőségre.',
}

export const LIST = {
  title: 'Napló', line: 'Hé, itt nincs adósság. Csak megtakarítás.', slide: 'Húzd balra a módosításhoz, jobbra a törléshez.', saved: (a) => `${peso(a)} összegyűjtve`, empty: 'Még nincs itt semmi. Jöjjön az első bedobás!',
  earlier: 'Korábbi alkansyák', status: { finished: 'befejezve', stopped: 'szünetel' }, of: (a, goal) => `${peso(a)} / ${peso(goal)}`,
  each: 'Havi megtakarítás', resume: 'Folytatom', busy: 'Már három fut egyszerre. Fejezz be vagy szüneteltess egyet, hogy ezt folytathasd.', delete: 'Kihívás törlése',
}
export const SETTINGS = {
  title: 'Beállítások', stop: 'Az alkansya szüneteltetése', stopSub: 'Egy kis pihenő a spórolásban', early: 'Az alkansya kinyitása most', earlySub: 'Akkor is, ha még nincs tele',
  sound: 'Zene és hangok', soundOn: 'Be, malacröfögéssel együtt', soundOff: 'Ki. Pszt, a spórolás titok.',
  record: 'A Punô-adataid', backup: 'Biztonsági mentés', backupSub: 'Még nincs mentés. Mentsd el fájlba.', lastBackup: (d) => `Utolsó mentés: ${fullDay(d)}`, restore: 'Mentés visszaállítása', restoreSub: 'Mentett fájl megnyitása',
  note: 'Minden adatod csak ezen a telefonon van elmentve. Néha készíts róla mentést, hogy soha ne vesszen el!',
  privacy: 'Adatvédelem (angolul)',
}
export const WIKA = {
  title: 'Nyelv és pénznem', both: 'Language and currency', wika: 'Nyelv (Language)', pera: 'Pénznem (Currency)',
  note: 'A választott pénznem a következő alkansyádra érvényes. A már elkezdettek megtartják a saját pénznemüket.',
}
export const DONE = { finished: 'Kihívás teljesítve!', stopped: (name) => `„${name}” szünetel.`, resumed: 'Spórolunk tovább!', restored: 'Visszajött a mentésed.', backup: 'Mentés elkészült.' }
const ringing = 'Az emlékeztetője továbbra is szól majd, ezért töröld a naptáradból.'
export const WARN = {
  stop: (name) => `Szünetelteted ezt: „${name}”?`, stopText: `Az összeg és a napló megmarad, és bármikor folytathatod. ${ringing}`, stopKeep: 'Spórolok tovább', stopAct: 'Szüneteltetem',
  early: (name) => `Kinyitod most ezt: „${name}”?`, earlyText: (c, a) => `${a ? `Még csak ennyi van benne: ${peso(a)}` : 'Még nincs benne semmi'}, a cél pedig ${peso(c.goal)}. Ha kinyitod, a kihívás véget ér, és a Naplóba kerül. ${ringing}`, earlyKeep: 'Még nem', earlyAct: 'Kinyitom',
  backup: 'Elmentődött a biztonsági mentés?', backupText: (file) => `Keresd ezt a telefonod letöltései között: ${file}`, backupKeep: 'Nem', backupAct: 'Igen, megvan',
  entry: (title, a) => `Törlöd ezt: ${title}, ${a}?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} visszakerül a megtakarításodba.` : `A megtakarításod ennyivel csökken: ${peso(e.amount)}${e.n ? ', és a száma újra megnyílik' : ''}.`),
  delete: (name) => `Törlöd ezt: „${name}”?`, deleteText: 'A teljes naplója is törlődik. Ezt nem lehet visszavonni.', deleteKeep: 'Megtartom', deleteAct: 'Törlöm',
  replace: 'Lecseréled, ami ezen a telefonon van?', replaceText: (c, a) => `A mentésben: ${c ? `${c.name}, ${peso(a)} összegyűjtve` : 'nincs futó kihívás'}. Mindent lecserél, ami most itt van, és ezt nem lehet visszavonni.`, replaceKeep: 'Maradjon, ami itt van', replaceAct: 'Lecserélem',
  finish: (name) => `Befejezed ezt: „${name}”?`, finishText: 'A Naplóba kerül, és már nem lehet bele dobni.', finishKeep: 'Még nem', finishAct: 'Befejezem',
  notSaved: 'Nincs elmentve', notSavedText: 'Betelt a telefonod tárhelye, vagy a mentés le van tiltva.', notSavedAct: 'Mentés most',
  badFile: 'Ez a fájl nem nyitható meg', badFileText: 'Nem Punô-mentés, vagy megsérült.', unchanged: 'Semmi sem változott.',
}
