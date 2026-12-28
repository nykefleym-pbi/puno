// Every caption in the app, in one place, so the wording can be changed without touching a screen.
// Money, dates and warnings stay plain; the jokes sit beside them, never in place of them.
import { day, fullDay, peso } from './format.js'

export const APP = {
  name: 'Punô, ipon challenge',
  title: ['Aking alkansyang', 'digital'],
  pitch: ['Mas madali nang mag\u2011ipon ngayon!', 'Ang ipon challenge na hawak mo sa iyong kamay!'],
  start: 'Simulang mag\u2011ipon',
  restore: 'May dati ka nang ipon? Ibalik natin.',
  again: 'Isa pa?',
  againLine: 'Bagong alkansya, bagong simula. Nasa Listahan ang mga dati mong ipon.',
  againStart: 'Pumili ng bagong alkansya',
  heroAlt: 'Babaeng naghuhulog ng piso sa lata ng alkansya',
  lolaAlt: 'Lolang yakap ang punô niyang alkansya',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Tansan', 'tansan'], ['history', 'Listahan', 'listahan'], ['settings', 'Settings', 'ayos']]

// ---------- the four alkansyas ----------
export const PICK = 'Pumili ng alkansya'
export const KINDS = {
  same: { title: 'Lata', what: 'Pare-pareho ang bawat hulog.', open: 'Buksan ang lata!' },
  growing: { title: 'Kawayan', what: 'Palaki nang palaki, paliit nang paliit, o halo\u2011halo.', open: 'Biyakin ang kawayan!' },
  board: { title: 'Kahon', what: 'Pumili ng numero, iyon ang ihuhulog\u00a0mo. ₱1\u00a0hanggang\u00a0₱100, walang\u00a0ulitan.', open: 'Buksan ang kahon!' },
  bill: { title: 'Porselanang Baboy', what: 'Itago ang bawat ₱50 na dumaan. Siya ang tataba, ikaw ang yayaman.', whatOf: (a) => `Itago ang bawat ${peso(a)} na dumaan. Siya ang tataba, ikaw ang yayaman.`, open: 'Basagin ang baboy!' },
}

// ---------- setting one up ----------
export const SETUP = {
  name: 'Mag-iipon ako para...', namePlaceholder: 'Bagong phone', noName: 'Basta ipon',
  often: 'Maghuhulog ako tuwing...',
  daily: ['Daily', 'Barya araw-araw.'], weekly: ['Weekly', 'Isang beses kada linggo.'], biweekly: ['Bi-weekly', 'Tuwing sahod, bago maubos.'], monthly: ['Monthly', 'Kasabay ng mga bayarin.'],
  daily365: 'Ang 365-day ipon challenge.',
  payday: 'Kailan ang sahod?', semi: '15 at katapusan', every2: 'Kada 2 linggo',
  amount: 'Maghuhulog ako ng halagang...', least: 'Ang pinakamaliit na mahuhulog ko ay...', leastHint: 'Ganito rin ang agwat ng bawat hulog.',
  quick: 'Mabilisang pili', amountError: 'Mula ₱1 hanggang ₱1,000,000 lang.',
  order: 'Gusto kong maghulog umpisa sa...', small: 'Maliit', big: 'Malaki', mix: 'Halo-halo',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${unitOf(c)} ${x.n}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Parang bunutan sa tindahan: ${peso(c.amount)} hanggang ${peso(Math.max(...c.circles.map((x) => x.amount)))}, hindi sunod-sunod.`,
  bill: 'Anong papel ang itatago mo?',
  start: 'Uumpisahan kong maghulog sa...', startError: 'Pumili ng petsa mula ngayon.',
  plan: 'Aking pangako', full: 'Ako’y makaka-ipon ng', reason: 'Para panggastos sa',
  firstDrop: 'Uumpisahan ko sa', lastDrop: 'At matatapos sa', count: 'Skedyul ng Hulog',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 numero, walang late', countBill: (a) => `100 piraso ng ${peso(a)}`,
  go: 'Simulan na!', sum: 'ang maiipon ko',
}
export const HOW_OFTEN = { daily: 'araw-araw', weekly: 'linggo-linggo', biweekly: 'kada 2 linggo', semi: 'tuwing 15 at katapusan', monthly: 'buwan-buwan' }
const UNIT = { daily: 'Day', weekly: 'Week', biweekly: 'Sahod', semi: 'Sahod', monthly: 'Month' }
export const unitOf = (c) => ({ board: 'Numero', bill: 'Tago' }[c.kind] ?? UNIT[c.freq])

// ---------- the alkansya ----------
export const HOME = {
  region: 'Ang alkansya mo', goal: 'Target', meter: 'Naipon na',
  drop: (a) => `Ihulog ang ${peso(a)}`, hide: (a) => `Itago ang ${peso(a)}`,
  today: 'ngayon', on: (d) => day(d), bill: 'basta may dumaan',
  finishWith: (a) => `Tapusin na sa ${peso(a)}`,
  allIn: 'Kumpleto na ang hulog', allInLine: 'May nasungkit lang, kaya hindi pa punô. Dagdagan, o tapusin na rito.',
  pick: 'Pumili ng numero', pickLine: 'Ihulog ang ganoong piso, tapos i‑tap ito.', picked: (list) => `Naihulog ngayon: ${list}`, pickedLine: 'Puwede pang humirit ng isa.',
  missed: (n, a) => `${n} hulog ang naiwan: ${peso(a)}`, missedLine: 'Walang tubo. Ihulog kung kailan kaya.', dropOld: (c, x) => `Ihulog ang ${unitOf(c)} ${x.n}, ${peso(x.amount)}`,
  drops: 'Mga hulog mo', count: (done, all) => `${done} sa ${all} hulog`, each: (a) => `${peso(a)} bawat isa`, board: '₱1 hanggang ₱100',
  page: (unit, a, b, all) => `${unit} ${a} - ${b}${b - a + 1 < all ? ` of ${all}` : ''}`, loose: (a) => `Dagdag: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'naihulog na' : `hindi pa${due ? `, ${day(due)}` : ''}`}`,
  more: 'Dagdag o sungkit', streak: (n) => `${n} sunod na!`, rest: (n, d) => `${n} sunod na! Kita‑kits ulit sa ${day(d)}.`,
}
// Behind the i: how the page works, so the alkansya itself stays clean.
export const PAANO = {
  title: 'Paano ito?', open: 'Paano gamitin ang alkansya',
  steps: (c, paged) => [
    ['alkansya', 'Maghulog', c.kind === 'board' ? 'I‑tap ang numero kapag naihulog mo na ang ganoong piso.' : 'I‑tap ang dilaw na button kapag naihulog mo na ang pera. Puwede ring i‑tap ang mismong numero.'],
    paged && ['swipe', 'Mag-swipe', `Pakaliwa o pakanan, para makita ang ibang ${unitOf(c)}.`],
    ['dagdag', 'Dagdag', 'May sobrang barya? Babagsak ito sa ilalim ng mga numero.'],
    ['magnet', 'Sungkit', 'Kapag may kinuha ka, uunahin ang mga dagdag. Kapag kulang, isusunod ang mga huling hulog, at magbubukas ulit ang numero nila.'],
  ].filter(Boolean),
}
// What the alkansya sounds like when you shake it, from empty to nearly full.
const SHAKE = [[0, 'Kalog-kalog… wala pang tunog.'], [1e-9, 'Klang! May laman na.'], [10, 'Klang-klang! Kumakalansing na.'], [25, 'Maingay na. Huwag iparinig sa mga utol.'],
  [50, 'Kalahati na! Bumibigat na, parang mata pagkatapos ng tanghalian.'], [75, 'Siksik na. Halos hindi na kumakalog.'], [92, 'Konting siksik na lang!']]
// Paper bills do not clink, and the pig gets fatter.
const RUSTLE = [[0, 'Kalog-kalog… gutom pa ang baboy.'], [1e-9, 'Kaluskos! May papel na.'], [10, 'Kaluskos nang kaluskos. Tumataba na.'], [25, 'Bumibilog na. Ilayo sa lechonan.'],
  [50, 'Kalahati na! Bundat na ang baboy.'], [75, 'Siksik na. Halos hindi na makatayo.'], [92, 'Konting subo na lang!']]
export const shake = (percent, kind) => (kind === 'bill' ? RUSTLE : SHAKE).findLast(([from]) => percent >= from)[1]

const QUIPS = ['', ' Isang milk tea ang nagtampo.', ' Ang sarap pakinggan.', ' Hindi ka nabudol today.', ' Mahal ka ng future mo.', ' Tinalo mo ang add to cart.']
export const dropped = (a, n, row) => `${peso(a)}, pasok!${row > 2 && row % 5 === 0 ? ` ${HOME.streak(row)}` : QUIPS[n % QUIPS.length]}`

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
  libo: { name: 'Isang libo', how: 'Umabot ng ₱1,000', left: pesos },
  sandaan: { name: 'Sandaan', how: '100 hulog, lahat-lahat', left: drops },
  kalahati: { name: 'Kalahati', how: 'Nangalahati sa target', left: pesos },
  tibay: { name: 'Selyado', how: 'Nangalahati nang walang sinungkit' },
  sampu: { name: 'Sampung libo', how: 'Umabot ng ₱10,000', left: pesos },
  puno: { name: 'Punong-punô', how: 'Napuno ang alkansya', left: pesos },
  isapa: { name: 'Isa pa', how: 'Naghulog sa pangalawang alkansya' },
}

export const FULL = {
  title: 'Punô na!', line: (name) => `Hindi na kumakalog. Para sa “${name}”.`, open: 'May mga hulog pang bukas, pero abot na ang target.',
  title2: 'Heto na!', line2: (c) => `Mula ${fullDay(c.start)}, hulog ka nang hulog. Ngayon, may madudukot na.`, warn: (name) => `Paalala: para sa “${name}” ’yan, hindi panlibre sa buong barangay.`,
  finish: 'Tapusin ang challenge', closedAlt: 'Punong alkansya, may nakausli pang hulog', openAlt: 'Bukas na alkansya, umaapaw ang laman',
}

// ---------- sheets ----------
export const COMMON = { cancel: 'Cancel', close: 'Isara', save: 'I-save', back: 'Bumalik' }
export const MONEY = {
  title: 'Dagdag o sungkit', what: 'Ano ang nangyari?', extra: 'Dagdag hulog', out: 'May sinungkit', amount: 'Magkano?',
  extraHint: 'Bukod ito sa mga hulog mo. Dagdag agad sa total.', from: 'Galing sa tinipid?', skipped: ['Hindi nag-milk tea', 'Nagbaon', 'Naglakad', 'Iwas-budol'], outHint: 'Walang huhusga. Uunahin ang mga dagdag, saka ang mga huling hulog.',
  tooMuch: (a) => `${peso(a)} lang ang laman ng alkansya.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} na dagdag`}, pasok!`, outDone: (a) => `${peso(a)} ang nasungkit. Tuloy pa rin ang ipon.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? `${unitOf(c)} ${e.n ?? e.was}` : e.type === 'extra' ? e.note ?? 'Dagdag' : 'Nasungkit'), date: 'Kailan?',
  dateError: 'Ngayon o mas maaga lang.', changed: 'Nabago na.',
}
export const MOVE = {
  title: 'Iusog ang mga petsa', act: 'Iusog', done: 'Naiusog na. Tuloy ang pila.', row: 'Para sa mga naiwang hulog',
  first: (c, x) => `Ang ${unitOf(c)} ${x.n}, ${peso(x.amount)}, ay lilipat sa`, rest: 'Susunod ang iba, parang pila sa MRT.', last: 'Ang huling hulog ay magiging', goal: (a) => `Walang bawas sa target: ${peso(a)} pa rin.`,
}
export const REMIND = {
  title: 'Paalala', row: 'Ilagay sa calendar ng phone mo', line: (c, first) => `Calendar ng phone mo ang magpapaalala ng hulog para sa “${c.name}”, simula ${fullDay(first)}.`, time: 'Anong oras?',
  google: 'Ilagay sa Google Calendar', mine: 'Ilagay sa calendar ko', other: 'Ibang calendar app',
  note: 'Alert setting mo sa Google Calendar ang masusunod, madalas 30 minutes bago. Puwede mong palitan sa event bago i-save.', moveFirst: 'Iusog muna ang mga petsa, para may susunod na ipapaalala.',
  event: (c) => `Hulog para sa ${c.name}`, details: (url) => `Ilagay sa alkansya, bangko o e-wallet, tapos i-tap ang Ihulog sa Punô: ${url}`,
}
export const TIPS = {
  title: 'Para hindi makalimutan', both: 'Magpalagay ng paalala, at itabi si Punô sa home screen.', remindOnly: 'Magpalagay ng paalala para sa susunod na hulog.',
  remind: 'Maglagay ng paalala', add: 'Ilagay sa home screen', later: 'Mamaya na',
  iphone: 'Sa Safari, i‑tap ang Share, tapos Add to Home Screen.', android: 'Sa menu ng browser, i‑tap ang Add to home screen o Install app.', addRow: 'Bubukas na parang app, kahit walang signal',
}

// ---------- listahan, settings, warnings ----------
export const LIST = {
  title: 'Listahan', line: 'Walang utang dito. Puro ipon.', saved: (a) => `${peso(a)} ang naipon`, empty: 'Wala pang laman. Buena mano na!',
  earlier: 'Mga dating alkansya', status: { finished: 'tapos na', stopped: 'nakapahinga' }, of: (a, goal) => `${peso(a)} sa ${peso(goal)}`,
  each: 'Naipon kada buwan', resume: 'Ituloy ang hulog', busy: 'Para ituloy ito, ipahinga muna ang alkansya mo ngayon.', delete: 'Burahin ang challenge',
}
export const SETTINGS = {
  title: 'Settings', stop: 'Ipahinga ang challenge', stopSub: 'Naka-save ang total at listahan', delete: 'Burahin ang challenge',
  record: 'Ang record mo', backup: 'Mag-backup', backupSub: 'Wala pang backup. I-save bilang file.', lastBackup: (d) => `Huling backup: ${fullDay(d)}`, restore: 'Ibalik ang backup', restoreSub: 'Magbukas ng backup file',
  note: 'Tagabilang lang si Punô. Nasa ’yo ang pera, at hindi lumalabas sa phone na ito ang record mo. Kapag na‑clear ang browser o nawala ang phone, mawawala ang record kung walang backup.',
}
export const DONE = { finished: 'Tapos na ang challenge!', stopped: 'Nakapahinga na ang alkansya.', resumed: 'Balik-hulog na!', restored: 'Naibalik na ang backup.' }
export const WARN = {
  delete: (name) => `Burahin ang “${name}”?`, deleteText: 'Kasama ang buong listahan nito. Hindi na ito maibabalik.', deleteKeep: 'Huwag', deleteAct: 'Burahin',
  replace: 'Palitan ang laman ng phone na ito?', replaceText: (c, a) => `Laman ng backup: ${c ? `${c.name}, ${peso(a)} ang naipon` : 'walang challenge na tumatakbo'}. Papalitan nito ang lahat ng nandito, at hindi na maibabalik.`, replaceKeep: 'Itira ang nandito', replaceAct: 'Palitan',
  finish: (name) => `Tapusin na ang “${name}”?`, finishText: 'Lilipat ito sa Listahan, at hindi na mahuhulugan.', finishKeep: 'Huwag muna', finishAct: 'Tapusin na',
  notSaved: 'Hindi na-save', notSavedText: 'Walang bakanteng storage ang phone, o naka-block ito.', notSavedAct: 'Mag-backup na',
  badFile: 'Hindi mabuksan ang file', badFileText: 'Hindi ito backup ng Punô, o sira ang file.', unchanged: 'Walang nabago.',
}
