// Every caption in the app in Tagalog, in one place, so the wording can be changed without touching a screen.
// The other languages have a file each, like words-en.js, and wika.js picks one: a new caption goes in all of them.
// An amount is written with peso(), which puts the sign of the alkansya's own currency. One in a fixed caption needs a `get`.
// Money, dates and warnings stay plain; the jokes sit beside them, never in place of them.
import { clock, day, fullDay, money, peso } from './format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from './sabi.js'

export const APP = {
  name: 'Punô, ipon challenge',
  title: ['Aking alkansyang', 'digital'],
  pitch: ['Mas madali nang mag\u2011ipon ngayon!', 'Ang ipon challenge na hawak mo sa iyong kamay!'],
  start: 'Simulang mag\u2011ipon',
  restore: 'May dati ka nang ipon? Ibalik natin.',
  again: 'Ipon tayo ulit?',
  againOld: 'Ituloy natin ang dating ipon', againNew: 'Bagong alkansya naman ngayon',
  moved: 'Lumipat na si Punô.', movedText: (url) => `Nasa ${url} na siya. Kasama mong lilipat ang ipon mo, basta may signal.`, movedAct: 'Buksan ang bagong Punô',
  heroAlt: 'Babaeng naghuhulog ng piso sa lata ng alkansya',
  lolaAlt: 'Lolang yakap ang punô niyang alkansya',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Tansan', 'tansan'], ['history', 'Listahan', 'listahan'], ['settings', 'Settings', 'ayos']]

// ---------- more than one at a time ----------
export const LIPAT = {
  title: 'Mga alkansya mo', now: 'nakabukas', add: 'Magdagdag ng alkansya', full: 'Tatlo na ang sabay mong ipon. Tapusin o ihinto muna ang isa bago magdagdag.',
  old: 'Ituloy natin ang dating ipon?',
}

// ---------- Punô Unlimited ----------
// The price itself is in unlimited.js. It is in Philippine pesos whatever currency is picked in Settings, and every language says so.
export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'Walang limit na alkansya', once: 'Isang bayad lang, sa piso ng Pilipinas.',
  soon: 'Malapit na', isa: 'Isang bayad lang', more: 'Alamin pa',
  full: 'Sagad na ang tatlo mong sabay na alkansya.',
  why: [
    ['alkansya', 'Kahit ilang alkansya', 'Sabay-sabay, para sa bawat pangarap. Libre pa rin ang unang tatlo.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Salitang ipon kasama ang mga kakilala mo, dito rin sa Punô. Ginagawa pa namin ito. Paglabas nito, host lang ang kailangang may Unlimited, walang dagdag na bayad. Libreng sumali ang mga inimbitahan.'],
    ['pahinga', 'Walang monthly subscription', 'Bayad ngayon, tapos na. Walang susunod na singil.'],
    ['listahan', 'Walang magbabago sa ipon mo', 'Nandito pa rin ang lahat ng hulog, total at listahan mo.'],
  ],
  buy: (a) => `Bayaran ang ${peso(a)}`, opening: 'Binubuksan ang bayaran…', again: 'Ituloy ang bayad',
  how: 'GCash, Maya, QR Ph o card, sa page ng PayMongo. Hindi nakikita ng Punô ang card o e-wallet mo. Bayad ito para sa app, hindi hulog sa ipon mo.',
  have: 'May recovery code ako',
  waiting: 'Hinihintay ang bayad mo', waitingText: 'Bubukas ito agad kapag nakumpirma. Puwede mo itong isara, tuloy pa rin ang ipon mo.', unpaid: 'Hindi pa ako nakapagbayad',
  elsewhere: 'Wala rito ang bayad na hinahanap', elsewhereText: 'Kung nagbayad ka na, bumalik sa Punô kung saan mo pinindot ang bayad. Doon ito bubukas.',
  failed: 'Hindi pumasok ang bayad', failedText: 'Puwede mong subukan ulit, o gumamit ng ibang paraan ng pagbabayad.',
  cancelled: 'Hindi natuloy ang bayad', cancelledText: 'Ayos lang. Nandito lang ito kapag handa ka na.', cancel: 'Kanselahin ang bayad',
  refunded: 'Na-refund na ang bayad mo', refundedText: 'Walang nabura: tuloy ang lahat ng alkansya mo. Tatlo na ulit ang puwedeng sabay kapag nagdagdag.',
  lost: 'Ibalik natin ang Unlimited mo', lostText: 'Hindi na kilala ang phone na ito. Ilagay ang recovery code mo para bumukas ulit.',
  stale: 'Matagal nang walang signal', staleText: 'Kumonekta sandali para masilip ulit ang Unlimited mo. Tuloy pa rin ang mga alkansya mo.', retry: 'Subukan ulit',
  done: 'Unlimited na!', doneText: 'Salamat! Magdagdag ka ng alkansya kahit ilan.', add: 'Magdagdag ng alkansya',
  doneToast: 'Bukas na ang Punô Unlimited!',
  row: (a) => `${peso(a)}, isang bayad lang`, rowOwned: 'Bukas na. Salamat!',
  problem: { slow: 'Ang dami nang subok. Magpahinga muna ng isang oras.', other: 'Hindi maabot ang server. Tingnan ang signal at subukan ulit.' },
}
export const CODE = {
  title: 'Recovery code', make: 'Gumawa ng recovery code', makeAgain: 'Gumawa ng bagong recovery code',
  why: 'Ito lang ang susi mo kapag nagpalit ka ng phone o nabura ang app. Walang email o password ang Punô.',
  row: 'Para sa bagong phone', rowNone: 'Wala ka pa nito. Gumawa na ngayon.',
  replace: 'Kapag gumawa ng bago, hindi na gagana ang luma.', act: 'Gumawa ng code', making: 'Ginagawa…',
  once: 'Isang beses lang itong ipapakita. Itago sa lugar na ikaw lang ang nakakakita: ang may hawak nito, may hawak ng Unlimited mo.',
  copy: 'Kopyahin', copied: 'Nakopya na!', save: 'I-save bilang file', kept: 'Naitago ko na',
  fileText: (code) => `Punô Unlimited recovery code\n\n${code}\n\nSa bagong phone: buksan ang Punô, ${SETTINGS.title}, ${UNLIMITED.have}.\nHuwag itong ibigay sa iba.\n`,
  enter: 'Ilagay ang recovery code', label: 'Recovery code mo', hint: 'Nagsisimula sa PUNO. Ayos lang ang maliit na letra o walang gitling.', restore: 'Ibalik ang Unlimited', restoring: 'Sinusuri…',
  notRecord: 'Ang Unlimited lang ang ibinabalik nito. Para sa mga ipon mo, gamitin ang backup file.',
  wrong: 'Hindi tugma ang code. Pakitingnan ulit.', refunded: 'Na-refund na ang Unlimited ng code na ito.', slow: 'Ang dami nang maling subok. Subukan ulit makalipas ang isang oras.',
}

// ---------- the six alkansyas ----------
export const PICK = 'Pumili ng alkansya'
export const KINDS = {
  same: { title: 'Lata', what: 'Pare-pareho ang bawat hulog.', open: 'Buksan ang lata!' },
  growing: { title: 'Kawayan', what: 'Palaki nang palaki, paliit nang paliit, o halo\u2011halo.', open: 'Biyakin ang kawayan!' },
  board: { title: 'Kahon', get what() { return `Pumili ng numero, iyon ang ihuhulog\u00a0mo. ${laki(1)}\u00a0hanggang\u00a0${laki(100)}, walang\u00a0ulitan.` }, open: 'Buksan ang kahon!' },
  bill: { title: 'Porselanang Baboy', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Itago ang bawat ${peso(a)} na dumaan. Siya ang tataba, ikaw ang yayaman.`, open: 'Basagin ang baboy!' },
  dates: { title: 'Lumang Kalendaryo', what: 'Isang nakatuping papel sa bawat petsa, hanggang matakpan ang buwan.', whatOf: (a) => `Isang nakatuping ${peso(a)} sa bawat petsa, hanggang matakpan ang buwan.`, open: 'Kolektahin lahat!' },
  bottle: { title: 'Plastic na Bote', what: 'Kahit anong barya, kahit kailan. Punuin hanggang leeg.', open: 'Gupitin ang bote!' },
}

// ---------- setting one up ----------
export const SETUP = {
  name: 'Mag-iipon ako para...', namePlaceholder: 'Bagong phone', noName: 'Basta ipon',
  often: 'Maghuhulog ako tuwing...',
  daily: ['Daily', 'Barya araw-araw.'], weekly: ['Weekly', 'Isang beses kada linggo.'], biweekly: ['Bi-weekly', 'Tuwing sahod, bago maubos.'], monthly: ['Monthly', 'Kasabay ng mga bayarin.'],
  daily365: 'Ang 365-day ipon challenge.',
  payday: 'Kailan ang sahod?', semi: '15 at katapusan', every2: 'Kada 2 linggo',
  amount: 'Maghuhulog ako ng halagang...', least: 'Ang pinakamaliit na mahuhulog ko ay...', leastHint: 'Ganito rin ang agwat ng bawat hulog.',
  quick: 'Mabilisang pili', get amountError() { return `Mula ${peso(money().least)} hanggang ${peso(money().most)} lang.` },
  order: 'Gusto kong maghulog umpisa sa...', small: 'Maliit', big: 'Malaki', mix: 'Halo-halo',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Parang bunutan sa tindahan: ${peso(c.amount)} hanggang ${peso(Math.max(...c.circles.map((x) => x.amount)))}, hindi sunod-sunod.`,
  bill: 'Anong papel ang itatago mo?',
  months: 'Tatakpan ko ang mga petsa sa loob ng...', monthsOf: { 1: '1 buwan', 3: '3 buwan', 6: '6 buwan', 12: '1 taon' }, monthsHint: (n, a) => `${n} petsa, ${peso(a)} bawat isa.`,
  goal: 'Ang target kong mapuno ay...', goalHint: 'Kahit magkano ang bawat hulog, hanggang umabot dito.',
  start: 'Uumpisahan kong maghulog sa...', startError: 'Pumili ng petsa mula ngayon.',
  plan: 'Aking pangako', full: 'Ako’y makaka-ipon ng', reason: 'Para panggastos sa',
  firstDrop: 'Uumpisahan ko sa', lastDrop: 'At matatapos sa', count: 'Skedyul ng Hulog',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 numero, walang late', countBill: (a) => `100 piraso ng ${peso(a)}`, countBottle: 'Kahit anong barya, kahit kailan',
  go: 'Simulan na!', sum: 'ang maiipon ko',
}
export const HOW_OFTEN = { daily: 'araw-araw', weekly: 'linggo-linggo', biweekly: 'kada 2 linggo', semi: 'tuwing 15 at katapusan', monthly: 'buwan-buwan' }
const UNIT = { daily: 'Day', weekly: 'Week', biweekly: 'Sahod', semi: 'Sahod', monthly: 'Month' }
const unitOf = (c) => ({ board: 'Numero', bill: 'Tago', bottle: 'Barya' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

// ---------- the alkansya ----------
const piso = () => (money().code === 'PHP' ? 'piso' : 'halaga')
export const HOME = {
  region: 'Ang alkansya mo', goal: 'Target', meter: 'Naipon na',
  drop: (a) => `Ihulog ang ${peso(a)}`, hide: (a) => `Itago ang ${peso(a)}`, stick: (a) => `Idikit ang ${peso(a)}`,
  today: 'ngayon', on: (d) => day(d), bill: 'basta may dumaan', coins: 'Maghulog ng barya', coinsLine: 'kahit magkano, kahit kailan',
  finishWith: (a) => `Tapusin na sa ${peso(a)}`,
  allIn: 'Kumpleto na ang hulog', allInLine: 'May nasungkit lang, kaya hindi pa punô. Dagdagan, o tapusin na rito.',
  pick: 'Pumili ng numero', get pickLine() { return `Ihulog ang ganoong ${piso()}, tapos i‑tap ito.` }, picked: (list) => `Naihulog ngayon: ${list}`, pickedLine: 'Puwede pang humirit ng isa.',
  missed: (n, a) => `${n} hulog ang naiwan: ${peso(a)}`, missedLine: 'Walang tubo. Ihulog kung kailan kaya.', dropOld: (c, x) => `Ihulog ang ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'Mga hulog mo', count: (done, all) => (all ? `${done} sa ${all} hulog` : done ? `${done} hulog na` : 'Wala pang hulog'), each: (a) => `${peso(a)} bawat isa`, get board() { return `${laki(1)} hanggang ${laki(100)}` }, bottle: 'kahit anong barya, kahit kailan',
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` of ${all}` : ''}`, loose: (a) => `Dagdag: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'naihulog na' : `hindi pa${due ? `, ${day(due)}` : ''}`}`,
  more: 'Dagdag o sungkit', streak: (n) => `${n} sunod na!`, rest: (n, d) => `${n} sunod na! Kita‑kits ulit sa ${day(d)}.`,
}
// Behind the i: how the page works, so the alkansya itself stays clean.
export const PAANO = {
  title: 'Paano ito?', open: 'Paano gamitin ang alkansya',
  steps: (c, paged, many) => [
    ['alkansya', 'Maghulog', {
      board: `I‑tap ang numero kapag naihulog mo na ang ganoong ${piso()}.`,
      dates: 'I‑tap ang dilaw na button kapag naitago mo na ang pera, at ididikit ang papel sa petsa. Puwede ring i‑tap ang mismong petsa.',
      bottle: 'Bilangin ang barya, i‑tap ang dilaw na button, at ilagay kung ilan ang bawat isa. Tataas ang laman ng bote.',
    }[c.kind] ?? 'I‑tap ang dilaw na button kapag naihulog mo na ang pera. Puwede ring i‑tap ang mismong numero.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Buklatin', 'Pataas para sa susunod na buwan, pababa para bumalik.'] : ['swipe', 'Mag-swipe', `Pakaliwa o pakanan, para makita ang ibang ${unitOf(c)}.`]),
    ['dagdag', 'Dagdag', { dates: 'May sobrang barya? Babagsak ito sa ilalim ng mga petsa.', bottle: 'May papel, o may natipid? Dito ilagay, at sasama rin sa laman ng bote.' }[c.kind] ?? 'May sobrang barya? Babagsak ito sa ilalim ng mga numero.'],
    ['listahan', 'Iba pang alkansya', 'I‑tap ang pangalan sa itaas para lumipat o magdagdag' + (many ? ', kahit ilan.' : ', hanggang tatlo.')],
    ['magnet', 'Sungkit', { dates: 'Kapag may kinuha ka, uunahin ang mga dagdag. Kapag kulang, isusunod ang mga huling hulog, at magbubukas ulit ang petsa nila.', bottle: 'Kapag may kinuha ka, bababa ang laman ng bote.' }[c.kind] ?? 'Kapag may kinuha ka, uunahin ang mga dagdag. Kapag kulang, isusunod ang mga huling hulog, at magbubukas ulit ang numero nila.'],
  ].filter(Boolean),
}
// What the alkansya sounds like when you shake it, from empty to nearly full.
const SHAKE = [[0, 'Kalog-kalog… wala pang tunog.'], [1e-9, 'Klang! May laman na.'], [10, 'Klang-klang! Kumakalansing na.'], [25, 'Maingay na. Huwag iparinig sa mga utol.'],
  [50, 'Kalahati na! Bumibigat na, parang mata pagkatapos ng tanghalian.'], [75, 'Siksik na. Halos hindi na kumakalog.'], [92, 'Konting siksik na lang!']]
// Paper bills do not clink, and the pig gets fatter.
const RUSTLE = [[0, 'Kalog-kalog… gutom pa ang baboy.'], [1e-9, 'Kaluskos! May papel na.'], [10, 'Kaluskos nang kaluskos. Tumataba na.'], [25, 'Bumibilog na. Ilayo sa lechonan.'],
  [50, 'Kalahati na! Bundat na ang baboy.'], [75, 'Siksik na. Halos hindi na makatayo.'], [92, 'Konting subo na lang!']]
// The calendar has no inside to rattle: it flaps against the wall.
const PAGPAG = [[0, 'Pagpag-pagpag… puro petsa pa lang.'], [1e-9, 'Kaluskos! May natakpan nang petsa.'], [10, 'Kaluskos nang kaluskos. Kumakapal na.'], [25, 'Makapal na. Parang kalendaryo ng panaderya.'],
  [50, 'Kalahati na! Halos hindi na mabasa ang petsa.'], [75, 'Siksik na. Kapit lang, pako!'], [92, 'Konting petsa na lang!']]
export const shake = shakeOf(SHAKE, RUSTLE, PAGPAG)

// What follows a hulog. Each one comes up once before any comes back.
const PASOK = [', pasok!', ', pasok! Isang milk tea ang nagtampo.', ', pasok! Ang sarap pakinggan.', ', pasok! Hindi ka nabudol today.', ', pasok! Mahal ka ng future mo.', ', pasok! Tinalo mo ang add to cart.',
  ...`Budol-proof ka muna ngayon!
Shopee, wag ka muna!
Deserve mong yumaman!
Hindi lahat ng cravings sinusunod!
May self-control ka pala!
Isang checkout ang naiwasan!
Dasurv ng future self mo!
Hindi ka na naman marupok!
Proud sa’yo ang future self mo!
Little steps, big dreams!
May pangarap kang pinoprotektahan!
Isang hakbang palapit sa goals mo!
Thank you, past self!
You’re doing great!
Alagang-alaga ang future mo!
Unti-unti, makakarating ka rin!
Small ipon, big achievement!
Let’s freaking go!
Walang atrasan!
Consistency is the key!
Ipon mode: ON!
Palaki nang palaki ang pangarap!
Another win unlocked!
Hindi ka papatalo sa gastos!
Future millionaire in progress!
Kayang-kaya mo ’yan!
One step closer!
Hindi muna tayo mag-Jollibee!
Paumanhin, cravings!
Si Lord na bahala sa wants mo!
Hindi lahat ng sale kailangan bilhin!
Mayaman sa disiplina!
Bawal maging marupok sa 11.11!
Talo ang budol!
Nagtipid ka, hindi ka naghirap!
Resibo ng pagiging responsible!
Ang wallet mo ay nagpapasalamat!`.split('\n').map((x) => ` pasok! ${x}`)]
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

// Said once, when the money in the alkansya gets there: an amount, a part of the target, or both, one after the other.
const HALAGA = [[100, 'Uy, may progress!'], [500, 'Hindi na biro ’to!'], [1000, 'First thousand unlocked!', 'Another level unlocked!'], [2000, 'Unti-unti nang lumalaki!'], [5000, 'Angas mo naman!'], [10000, 'Future self mo, umiiyak sa tuwa!']]
const BAHAGI = [[25, 'Tuloy ang laban!'], [50, 'Halfway to your dreams!'], [75, 'Konting kembot na lang!'], [100, 'LEGENDARY IPON ACHIEVED!']]
export const reached = reachedOf(HALAGA, BAHAGI, (a, line) => `${a} na! ${line}`, (percent, line) => `${percent}% complete! ${line}`)

// ---------- tansan, the badges: name, how to get it, and what is left when saving more brings it closer ----------
export const TANSAN = {
  title: 'Tansan', line: 'Dati, pinupulot sa kalsada. Ngayon, sa ipon.', count: (n, all) => `${n} sa ${all} ang nakuha mo`,
  next: 'Susunod na tansan:', got: 'Nakuha na', not: 'Hindi pa',
  row: (n) => `${n} sunod`, rowLine: 'Walang laktaw. Tuloy lang!',
}
const drops = (n) => `${n} hulog na lang`, pesos = (a) => `${peso(a)} na lang`
export const BADGES = {
  buena: { name: 'Buena mano', how: 'Unang hulog', left: drops },
  pito: { name: 'Pitong sunod', how: '7 hulog na walang laktaw', left: drops },
  tipid: { name: 'Iwas-gastos', how: '3 dagdag mula sa tinipid', left: (n) => `${n} dagdag na lang mula sa tinipid` },
  bawi: { name: 'Bumawi', how: 'Inihulog pa rin ang naiwan' },
  dosena: { name: 'Isang dosena', how: '12 hulog na walang laktaw', left: drops },
  libo: { get name() { return ilan(1000, 'Isang libo') }, get how() { return `Umabot ng ${laki(1000)}` }, left: pesos },
  sandaan: { name: 'Sandaan', how: '100 hulog, lahat-lahat', left: drops },
  kalahati: { name: 'Kalahati', how: 'Nangalahati sa target', left: pesos },
  tibay: { name: 'Selyado', how: 'Nangalahati nang walang sinungkit' },
  sampu: { get name() { return ilan(10000, 'Sampung libo') }, get how() { return `Umabot ng ${laki(10000)}` }, left: pesos },
  puno: { name: 'Punong-punô', how: 'Napuno ang alkansya', left: pesos },
  isapa: { name: 'Isa pa', how: 'Naghulog sa pangalawang alkansya' },
}

export const FULL = {
  title: 'Punô na!', line: (name) => `Hindi na kumakalog. Para sa “${name}”.`, open: 'May mga hulog pang bukas, pero abot na ang target.',
  title2: 'Heto na!', line2: (c) => `Mula ${fullDay(c.start)}, hulog ka nang hulog. Ngayon, may madudukot na.`, warn: (name) => `Paalala: para sa “${name}” ’yan, hindi panlibre sa buong barangay.`,
  finish: 'Tapusin ang challenge', got: 'Nakuha ko na', closedAlt: 'Punong alkansya, may nakausli pang hulog', openAlt: 'Bukas na alkansya, umaapaw ang laman',
}

// ---------- the moment it is opened, and the cards to share ----------
export const BUKAS = {
  silip: 'Silipin muna natin ang loob…', laktaw: 'Laktawan', saya: 'Babaeng nakataas ang dalawang kamay sa tuwa',
  gamit: { same: 'Abrelata, please!', growing: 'Itak time! Atras muna.', board: 'Martilyo! Sa gilid lang ang palo.', bill: 'Sorry, baboy. Para sa pangarap ’to.', dates: 'Kolekta time! Bawat pahina, walang iiwan.', bottle: 'Gunting! Hati sa gitna.' },
}
const para = (name) => (name === SETUP.noName ? '' : ` para sa “${name}”`)
export const KARD = {
  open: 'Gumawa ng share card', titleStart: 'Simula na!', titleFull: 'Ipagyabang mo na!', lineStart: 'I-share mo ang unang araw mo, para may kasabay kang mag-ipon.', lineFull: 'Baka mahawa sila at mag-ipon din.',
  selfie: 'Mag-selfie', again: 'Ulitin ang selfie', remove: 'Alisin ang selfie', share: 'I-share', save: 'I-save sa phone', later: 'Mamaya na', saved: 'Na-save ang card.',
  note: 'Sa phone mo lang ginawa ang card na ito. Walang picture na itinatago ang Punô, at walang halagang nakasulat.',
  start: ['Simula na ng', 'ipon ko!'], startLine: (name) => `Nag-iipon ako${para(name)}. Walang bibitaw!`, first: (c) => (c.kind === 'bottle' ? ['Unang', 'barya'] : [`${c.kind === 'board' ? 'Hulog' : unitOf(c)} 1`, `of ${c.circles.length}`]),
  full: ['Punô na ang', 'alkansya ko!'], fullLine: (name) => `Nakaipon ako${para(name)}. Barya-barya lang, umabot din!`,
  early: ['Nabuksan ko na', 'ang alkansya ko!'], alt: 'Ang share card mo',
  invite: 'Ikaw naman! Mag-ipon na sa', url: 'puno-iponchallenge.vercel.app', text: 'Ikaw naman! Mag-ipon na sa Punô: https://puno-iponchallenge.vercel.app', file: 'puno-ipon-challenge.jpg',
}

// ---------- sheets ----------
export const COMMON = { cancel: 'Cancel', close: 'Isara', save: 'I-save', back: 'Bumalik', dot: '.' }
export const MONEY = {
  title: 'Dagdag o sungkit', what: 'Ano ang nangyari?', extra: 'Dagdag hulog', out: 'May sinungkit', amount: 'Magkano?',
  extraHint: 'Bukod ito sa mga hulog mo. Dagdag agad sa total.',
  from: 'Nakatipid sa...', choose: 'Pumili rito', skipped: ['Naglakad na lang', 'Nagbaon na lang', 'Nagkabonus', 'Nagpart-time', 'Diet ako eh', 'Mukhang may di nabayarang bill'],
  other: 'Iba', otherHint: 'Isulat dito', otherBack: 'Pumili sa listahan',
  outHint: '’Wag kang mag-alala, babawi tayo sa mga susunod na araw. Mauunang masungkit ang mga dagdag, saka ang mga huling naihulog.',
  coins: 'Ilang barya?', coinsLine: 'I‑tap ang barya para dagdagan, o isulat kung ilan.', coin: (a) => `Dagdagan ang ${peso(a)}`, less: (a) => `Bawasan ang ${peso(a)}`, many: (a) => `Ilang ${peso(a)}?`, drop: 'Ihulog', noCoins: 'Maglagay ng kahit isang barya.',
  spent: 'Nasungkit na ang bahagi ng perang ito, kaya kukulangin ang laman.',
  tooMuch: (a) => `${peso(a)} lang ang laman ng alkansya.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} na dagdag`}, pasok!`, outDone: (a) => `${peso(a)} ang nasungkit. Tuloy pa rin ang ipon.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Barya' : 'Dagdag') : 'Nasungkit'), date: 'Kailan?', time: 'Anong oras?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Ngayon o mas maaga lang.', changed: 'Nabago na.', change: 'Baguhin', delete: 'Burahin', deleted: 'Nabura na.',
}
export const MOVE = {
  title: 'Iusog ang mga petsa', act: 'Iusog', done: 'Naiusog na. Tuloy ang pila.', row: 'Para sa mga naiwang hulog',
  first: (c, x) => `Ang ${isa(c, x.n)}, ${peso(x.amount)}, ay lilipat sa`, rest: 'Susunod ang iba, parang pila sa MRT.', last: 'Ang huling hulog ay magiging', goal: (a) => `Walang bawas sa target: ${peso(a)} pa rin.`,
}
export const REMIND = {
  title: 'Paalala', row: (time) => (time ? `Naka-set, ${clock(time)}` : 'Wala pa. I-set na natin.'), time: 'Anong oras?',
  line: (c, first) => `Magdadagdag tayo ng paalala sa calendar ng phone mo para sa hulog ng ${c.name}, simula ${fullDay(first)}.`,
  google: 'Idagdag sa Google Calendar', mine: 'Idagdag sa calendar ko', other: 'Ibang calendar app',
  note: 'Susundin ang alert settings mo sa Google Calendar (karaniwang 30 minuto bago ang bawat hulog). Maaari mo itong baguhin bago idagdag ang paalala.', moveFirst: 'Iusog muna ang mga petsa, para may susunod na ipapaalala.',
  ask: 'Na-save mo na ba sa calendar?', askText: 'Kailangan ang paalala sa bawat alkansya, para maging habit ang ipon.', yes: 'Oo, naka-set na', have: 'May paalala na ako nito',
  event: (c) => `Hulog para sa ${c.name}`, details: (url) => `Ilagay sa alkansya, bangko o e-wallet, tapos i-tap ang Ihulog sa Punô: ${url}`,
}
export const TIPS = {
  title: 'Ilagay sa home screen', text: 'Ilagay ang icon sa home screen para mas madaling mabuksan', add: 'Ilagay ang icon', later: 'Mamaya na',
  iphone: 'Sa Safari, i‑tap ang Share, tapos Add to Home Screen.', android: 'Sa menu ng browser, i‑tap ang Add to home screen o Install app.',
}

// ---------- listahan, settings, warnings ----------
export const LIST = {
  title: 'Listahan', line: 'Uy, bawal utang dito. Puro ipon lang.', slide: 'I-slide pakaliwa para baguhin, pakanan para burahin.', saved: (a) => `${peso(a)} ang naipon`, empty: 'Wala pang laman. Buena mano na!',
  earlier: 'Mga dating alkansya', status: { finished: 'tapos na', stopped: 'nakahinto' }, of: (a, goal) => `${peso(a)} sa ${peso(goal)}`,
  each: 'Naipon kada buwan', resume: 'Ituloy ang hulog', busy: 'Tatlo na ang sabay mong ipon. Tapusin o ihinto muna ang isa para maituloy ito.', delete: 'Burahin ang challenge',
}
export const SETTINGS = {
  title: 'Settings', stop: 'Ihinto ang Pag-iipon', stopSub: 'Pansamantalang ihihinto ang ipon', early: 'Buksan agad ang Alkansya', earlySub: 'Kahit hindi pa punô',
  sound: 'Musika at tunog', soundOn: 'Naka-on, pati oink ng baboy', soundOff: 'Naka-off. Shh, secret ang ipon.',
  record: 'Mga tala sa Punô', backup: 'Mag-backup', backupSub: 'Wala pang backup. I-save bilang file.', lastBackup: (d) => `Huling backup: ${fullDay(d)}`, restore: 'Ibalik ang backup', restoreSub: 'Magbukas ng backup file',
  note: 'Lahat ng record mo ay naka-save lang sa phone mo. Para hindi mawala ang iyong ipon at progreso, mag-backup nang regular!',
  privacy: 'Privacy Policy',
}
// Both languages are on the row, for someone who cannot read the one that shows.
export const WIKA = {
  title: 'Wika at pera', both: 'Language and currency', wika: 'Wika (Language)', pera: 'Pera (Currency)',
  note: 'Ang perang pinili mo ay para sa susunod mong alkansya. Ang mga nasimulan mo na ay mananatili sa dati nilang pera.',
}
export const DONE = { finished: 'Tapos na ang challenge!', stopped: (name) => `Nakahinto muna ang “${name}”.`, resumed: 'Balik-hulog na!', restored: 'Naibalik na ang backup.', backup: 'Na-save ang backup.' }
const ringing = 'Tutunog pa rin ang paalala nito, kaya burahin mo na lang sa calendar mo.'
export const WARN = {
  stop: (name) => `Ihinto muna ang “${name}”?`, stopText: `Naka-save ang total at listahan mo, at puwede mong ituloy kahit kailan. ${ringing}`, stopKeep: 'Tuloy ang ipon', stopAct: 'Ihinto muna',
  early: (name) => `Buksan agad ang “${name}”?`, earlyText: (c, a) => `${a ? `${peso(a)} pa lang ang laman` : 'Wala pa itong laman'}, at ${peso(c.goal)} ang target. Kapag binuksan, tapos na ang challenge at lilipat ito sa Listahan. ${ringing}`, earlyKeep: 'Huwag muna', earlyAct: 'Buksan na',
  backup: 'Na-save ba ang backup?', backupText: (file) => `Hanapin ang ${file} sa Downloads ng phone mo.`, backupKeep: 'Hindi', backupAct: 'Oo, naka-save na',
  entry: (title, a) => `Burahin ang ${title}, ${a}?`, entryText: (e) => (e.type === 'out' ? `Babalik ang ${peso(e.amount)} sa naipon mo.` : `Mababawas ang ${peso(e.amount)} sa naipon mo${e.n ? ', at magbubukas ulit ang numero nito' : ''}.`),
  delete: (name) => `Burahin ang “${name}”?`, deleteText: 'Kasama ang buong listahan nito. Hindi na ito maibabalik.', deleteKeep: 'Huwag', deleteAct: 'Burahin',
  replace: 'Palitan ang laman ng phone na ito?', replaceText: (c, a) => `Laman ng backup: ${c ? `${c.name}, ${peso(a)} ang naipon` : 'walang challenge na tumatakbo'}. Papalitan nito ang lahat ng nandito, at hindi na maibabalik.`, replaceKeep: 'Itira ang nandito', replaceAct: 'Palitan',
  finish: (name) => `Tapusin na ang “${name}”?`, finishText: 'Lilipat ito sa Listahan, at hindi na mahuhulugan.', finishKeep: 'Huwag muna', finishAct: 'Tapusin na',
  notSaved: 'Hindi na-save', notSavedText: 'Walang bakanteng storage ang phone, o naka-block ito.', notSavedAct: 'Mag-backup na',
  badFile: 'Hindi mabuksan ang file', badFileText: 'Hindi ito backup ng Punô, o sira ang file.', unchanged: 'Walang nabago.',
}
