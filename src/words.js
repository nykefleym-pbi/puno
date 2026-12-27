// Every caption in the app, in one place, so the wording can be changed without touching a screen.
// Money, dates and warnings stay plain; the jokes sit beside them, never in place of them.
import { day, fullDay, peso } from './format.js'

export const APP = {
  name: 'Puno',
  proverb: 'Kapag may isinuksok, may madudukot.',
  pitch: 'Ang alkansyang hindi mo kailangang basagin para malaman kung magkano na.',
  honest: 'Nasa ’yo ang pera: sa alkansya, bangko o e-wallet. Tagabilang lang si Puno.',
  start: 'Simulan ang ipon',
  restore: 'Ibalik ang backup ko',
  again: 'Isa pa?',
  againLine: 'Bagong alkansya, bagong simula. Nasa Listahan ang mga dati mong ipon.',
  againStart: 'Pumili ng bagong alkansya',
  heroAlt: 'Babaeng naghuhulog ng piso sa lata ng alkansya',
  lolaAlt: 'Lolang yakap ang puno niyang alkansya',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['history', 'Listahan', 'list'], ['settings', 'Settings', 'settings']]

// ---------- the four alkansyas ----------
export const PICK = 'Pumili ng alkansya'
export const KINDS = {
  same: { title: 'Lata', what: 'Parehong halaga', line: 'Pare-pareho ang bawat hulog. Parang order mo sa karinderya: ’yung dati.', open: 'Buksan ang lata!' },
  growing: { title: 'Kawayan', what: 'Pataas nang pataas', line: 'Gaya ng 52-week: maliit muna, tapos lumalaki. Parang bill sa kuryente, pero sa ’yo ang punta.', open: 'Biyakin ang kawayan!' },
  board: { title: 'Kahon', what: 'Number board, 1-100', line: 'Pumili ng numero, ’yon ang ihuhulog mo. Parang bingo, pero ikaw lagi ang panalo.', open: 'Buksan ang kahon!' },
  bill: { title: 'Lata ng biskwit', what: 'Tagong singkwenta', line: 'Bawat ₱50 na dumaan sa ’yo, itago rito. Akala nila, karayom ang laman.', open: 'Buksan ang lata!' },
}

// ---------- setting one up ----------
export const SETUP = {
  name: 'Para saan ang ipon?', namePlaceholder: 'Pang-Boracay', noName: 'Basta ipon',
  often: 'Gaano kadalas ang hulog?',
  daily: ['Daily', 'Barya araw-araw'], weekly: ['Weekly', 'Isang beses kada linggo'], biweekly: ['Bi-weekly', 'Tuwing sahod, bago maubos'], monthly: ['Monthly', 'Kasabay ng mga bayarin'],
  payday: 'Kailan ang sahod?', semi: '15 at katapusan', every2: 'Kada 2 linggo',
  amount: 'Magkano bawat hulog?', first: 'Magkano ang unang hulog?', firstHint: 'Ganito rin kalaki ang dagdag sa bawat susunod.',
  quick: 'Mabilisang pili', amountError: '₱1 hanggang ₱1,000,000. Bawal maghulog ng hangin.',
  end: 'Alin ang mauuna?', small: 'Maliit muna', big: 'Malaki muna',
  bill: 'Anong papel ang itatago mo?',
  start: 'Kailan ang simula?', startError: 'Pumili mula ngayon. Hindi na mababalikan ang kahapon.',
  plan: 'Ang usapan', total: 'kapag napuno mo',
  firstDrop: 'Unang hulog', lastDrop: 'Huling hulog', count: 'Ilang hulog', heaviest: 'Pinakamabigat', most: (s) => `Pinakamarami sa ${s}`,
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 numero, walang late', countBill: (a) => `100 piraso ng ${peso(a)}, tuwing may dumaan`,
  december: 'Disyembre ang pinakamabigat. Kasabay ng mga inaanak.',
  go: 'Simulan na!',
}
export const STRETCH = { daily: '7 araw', weekly: '4 na linggo', biweekly: '4 na linggo', semi: 'isang buwan', monthly: 'isang buwan' }
export const HOW_OFTEN = { daily: 'araw-araw', weekly: 'linggo-linggo', biweekly: 'kada 2 linggo', semi: 'tuwing 15 at katapusan', monthly: 'buwan-buwan' }
const UNIT = { daily: 'Day', weekly: 'Week', biweekly: 'Sahod', semi: 'Sahod', monthly: 'Month' }
export const unitOf = (c) => ({ board: 'Numero', bill: 'Tago' }[c.kind] ?? UNIT[c.freq])
export const range = (from, to) => (from === to ? day(to) : `${day(from)} hanggang ${day(to)}`)

// ---------- the alkansya ----------
export const HOME = {
  region: 'Ang alkansya mo', left: (goal, left) => `Target: ${peso(goal)}. Kulang\u00a0pa\u00a0ng\u00a0${peso(left)}.`, meter: 'Naipon na',
  drop: (a) => `Ihulog ang ${peso(a)}`, hide: (a) => `Itago ang ${peso(a)}`,
  today: 'ngayon ang hulog', on: (d) => `para sa ${day(d)}`, bill: 'basta may dumaan',
  finishWith: (a) => `Tapusin na sa ${peso(a)}`,
  allIn: 'Kumpleto na ang hulog', allInLine: 'May nasungkit lang, kaya hindi pa puno. Dagdagan, o tapusin na rito.',
  pick: 'Pumili ng numero', pickLine: 'Ihulog ang ganoong karaming piso, tapos i-tap ang numero.', picked: (list) => `Naihulog ngayon: ${list}`, pickedLine: 'Puwede pang humirit ng isa.',
  missed: (n, a) => `${n} hulog ang naiwan: ${peso(a)}`, missedLine: 'Walang tubo, walang maniningil. Ihulog kung kailan kaya.', dropOld: (c, x) => `Ihulog ang ${unitOf(c)} ${x.n}, ${peso(x.amount)}`,
  drops: 'Mga hulog mo', count: (done, all) => `${done} sa ${all} hulog`, each: (a) => `${peso(a)} bawat isa`, board: '₱1 hanggang ₱100',
  hint: 'I-tap kapag naihulog na. I-tap ulit kung may babaguhin.',
  back: 'Mga naunang hulog', forward: 'Mga susunod na hulog', page: (unit, a, b) => `${unit} ${a} hanggang ${b}`,
  cell: (what, done, due) => `${what}, ${done ? 'naihulog na' : `hindi pa${due ? `, ${day(due)}` : ''}`}`,
  more: 'Dagdag o sungkit',
}
// What the alkansya sounds like when you shake it, from empty to nearly full.
const SHAKE = [[0, 'Kalog-kalog… wala pang tunog.'], [1e-9, 'Klang! May laman na.'], [10, 'Klang-klang! Kumakalansing na.'], [25, 'Maingay na. Huwag iparinig sa mga utol.'],
  [50, 'Kalahati na! Bumibigat na, parang mata pagkatapos ng tanghalian.'], [75, 'Siksik na. Halos hindi na kumakalog.'], [92, 'Konting siksik na lang!']]
// Paper bills do not clink, and the tin still has sewing things in it.
const RUSTLE = [[0, 'Kalog-kalog… karayom pa lang.'], [1e-9, 'Kaluskos! May papel na.'], [10, 'Kaluskos nang kaluskos. Kumakapal na.'], [25, 'Makapal na. Huwag ipahiram ang gunting.'],
  [50, 'Kalahati na! Wala nang lugar ang sinulid.'], [75, 'Siksik na. Halos hindi na maisara.'], [92, 'Konting tiklop na lang!']]
export const shake = (percent, kind) => (kind === 'bill' ? RUSTLE : SHAKE).findLast(([from]) => percent >= from)[1]

const QUIPS = ['', ' Isang milk tea ang nagtampo.', ' Ang sarap pakinggan.', ' Hindi ka nabudol today.', ' Mahal ka ng future mo.', ' Tinalo mo ang add to cart.']
export const dropped = (a, n) => `${peso(a)}, pasok!${QUIPS[n % QUIPS.length]}`

export const FULL = {
  title: 'Puno na!', line: (name) => `Hindi na kumakalog. Para sa “${name}”.`, open: 'May mga hulog pang bukas, pero abot na ang target.',
  title2: 'Heto na!', line2: (c) => `Mula ${fullDay(c.start)}, hulog ka nang hulog. Ngayon, may madudukot na.`, warn: (name) => `Paalala: para sa “${name}” ’yan, hindi panlibre sa buong barangay.`,
  finish: 'Tapusin ang challenge', closedAlt: 'Punong alkansya, may nakausli pang hulog', openAlt: 'Bukas na alkansya, umaapaw ang laman',
}

// ---------- sheets ----------
export const COMMON = { cancel: 'Cancel', close: 'Isara', save: 'I-save', undo: 'Bawiin', back: 'Bumalik' }
export const MONEY = {
  title: 'Dagdag o sungkit', what: 'Ano ang nangyari?', extra: 'Dagdag hulog', out: 'May sinungkit', amount: 'Magkano?',
  extraHint: 'Bukod ito sa mga hulog mo. Dagdag agad sa total.', outHint: 'Walang huhusga. Bawas sa total, pero marka pa rin ang mga hulog mo.',
  tooMuch: (a) => `${peso(a)} lang ang laman ng alkansya.`, extraDone: (a) => `${peso(a)} na dagdag, pasok!`, outDone: (a) => `${peso(a)} ang nasungkit. Tuloy pa rin ang ipon.`,
}
export const ENTRY = {
  title: (c, e) => (e.type === 'drop' ? `${unitOf(c)} ${e.n}` : e.type === 'extra' ? 'Dagdag' : 'Nasungkit'), amount: 'Magkano?', date: 'Kailan?',
  dateError: 'Ngayon o mas maaga lang. Wala pang time machine.', undrop: 'Hindi pala naihulog', remove: 'Tanggalin ito', changed: 'Nabago na.', reopened: (t) => `${t}, bukas ulit.`, removed: 'Natanggal na.',
  overdrawn: 'Hindi puwede: mas malaki na ang nasungkit kaysa sa matitira.',
}
export const MOVE = {
  title: 'Iusog ang mga petsa', act: 'Iusog', done: 'Naiusog na. Tuloy ang pila.', row: 'Para sa mga naiwang hulog',
  first: (c, x) => `Ang ${unitOf(c)} ${x.n}, ${peso(x.amount)}, ay lilipat sa`, rest: 'Susunod ang iba, parang pila sa MRT.', last: 'Ang huling hulog ay magiging', goal: (a) => `Walang bawas sa target: ${peso(a)} pa rin.`,
}
export const REMIND = {
  title: 'Paalala', row: 'Ilagay sa calendar ng phone mo', line: (c, first) => `Calendar ng phone mo ang magpapaalala ng hulog para sa “${c.name}”, simula ${fullDay(first)}.`, time: 'Anong oras?',
  google: 'Ilagay sa Google Calendar', mine: 'Ilagay sa calendar ko', other: 'Ibang calendar app',
  note: 'Alert setting mo sa Google Calendar ang masusunod, madalas 30 minutes bago. Puwede mong palitan sa event bago i-save.', moveFirst: 'Iusog muna ang mga petsa, para may susunod na ipapaalala.',
  event: (c) => `Hulog para sa ${c.name}`, details: (url) => `Ilagay sa alkansya, bangko o e-wallet, tapos i-tap ang Ihulog sa Puno: ${url}`,
}
export const TIPS = {
  title: 'Para hindi makalimutan', both: 'Magpalagay ng paalala, at itabi si Puno sa home screen.', remindOnly: 'Magpalagay ng paalala para sa susunod na hulog.',
  remind: 'Maglagay ng paalala', add: 'Ilagay sa home screen', hide: 'Itago ito',
  iphone: 'Sa Safari, i-tap ang Share, tapos Add to Home Screen.', android: 'Buksan ang menu ng browser, tapos i-tap ang Add to home screen o Install app.', addRow: 'Bubukas na parang app, kahit walang signal',
}

// ---------- listahan, settings, warnings ----------
export const LIST = {
  title: 'Listahan', line: 'Walang utang dito. Puro ipon.', saved: (a) => `${peso(a)} ang naipon`, empty: 'Wala pang laman. Buena mano na!',
  earlier: 'Mga dating alkansya', status: { finished: 'tapos na', stopped: 'nakapahinga' }, of: (a, goal) => `${peso(a)} sa ${peso(goal)}`,
  resume: 'Ituloy ang hulog', busy: 'Para ituloy ito, ipahinga muna ang alkansya mo ngayon.', delete: 'Burahin ang challenge',
}
export const SETTINGS = {
  title: 'Settings', stop: 'Ipahinga ang challenge', stopSub: 'Naka-save ang total at listahan', delete: 'Burahin ang challenge',
  record: 'Ang record mo', backup: 'Mag-backup', backupSub: 'I-save ang record mo bilang file', lastBackup: (d) => `Huling backup: ${fullDay(d)}`, restore: 'Ibalik ang backup', restoreSub: 'Magbukas ng backup file',
  note: 'Tagabilang lang si Puno. Nasa ’yo ang pera, at hindi lumalabas sa phone na ito ang record mo. Kapag na-clear ang browser o nawala ang phone, mawawala ang record kung walang backup.',
}
export const DONE = { finished: 'Tapos na ang challenge!', stopped: 'Nakapahinga na ang alkansya.', resumed: 'Balik-hulog na!', restored: 'Naibalik na ang backup.' }
export const WARN = {
  delete: (name) => `Burahin ang “${name}”?`, deleteText: 'Kasama ang buong listahan nito. Hindi na ito maibabalik.', deleteKeep: 'Huwag', deleteAct: 'Burahin',
  replace: 'Palitan ang laman ng phone na ito?', replaceText: (c, a) => `Laman ng backup: ${c ? `${c.name}, ${peso(a)} ang naipon` : 'walang challenge na tumatakbo'}. Papalitan nito ang lahat ng nandito, at hindi na maibabalik.`, replaceKeep: 'Itira ang nandito', replaceAct: 'Palitan',
  notSaved: 'Hindi na-save', notSavedText: 'Walang bakanteng storage ang phone, o naka-block ito.', notSavedAct: 'Mag-backup na',
  badFile: 'Hindi mabuksan ang file', badFileText: 'Hindi ito backup ng Puno, o sira ang file.', unchanged: 'Walang nabago.',
}
