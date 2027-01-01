// What a wall calendar prints around its dates: the four faces of the moon, the legal holidays, and the day of the Chinese month.
// All of it is worked out, so it is right for any month. Tides are left out: they differ by place, and need tables.
const DAY = 864e5, MANILA = 8 / 24
const iso = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10)
const sin = (d) => Math.sin((d * Math.PI) / 180), cos = (d) => Math.cos((d * Math.PI) / 180)

// The moment of a moon phase, by Meeus, Astronomical Algorithms, chapter 49, with its largest terms: right to a few minutes.
// k counts new moons from January 2000; .25, .5 and .75 more are the first quarter, the full moon and the last quarter.
const BUO = [ // new and full moon: how much of each, then what of M, M', F and the node goes in the sine, and the power of E
  [-.4072, -.40614, 0, 1, 0, 0], [.17241, .17302, 1, 0, 0, 1], [.01608, .01614, 0, 2, 0, 0], [.01039, .01043, 0, 0, 2, 0], [.00739, .00734, -1, 1, 0, 1], [-.00514, -.00515, 1, 1, 0, 1],
  [.00208, .00209, 2, 0, 0, 2], [-.00111, -.00111, 0, 1, -2, 0], [-.00057, -.00057, 0, 1, 2, 0], [.00056, .00056, 1, 2, 0, 1], [-.00042, -.00042, 0, 3, 0, 0], [.00042, .00042, 1, 0, 2, 1], [.00038, .00038, 1, 0, -2, 1], [-.00024, -.00024, -1, 2, 0, 1],
]
const HATI = [ // the quarters
  [-.62801, 0, 1, 0, 0], [.17172, 1, 0, 0, 1], [-.01183, 1, 1, 0, 1], [.00862, 0, 2, 0, 0], [.00804, 0, 0, 2, 0], [.00454, -1, 1, 0, 1], [.00204, 2, 0, 0, 2], [-.0018, 0, 1, -2, 0], [-.0007, 0, 1, 2, 0], [-.0004, 0, 3, 0, 0], [-.00034, -1, 2, 0, 1], [.00032, 1, 0, 2, 1], [.00032, 1, 0, -2, 1],
]
function moon(k) {
  const T = k / 1236.85, phase = Math.round((k - Math.floor(k)) * 4) % 4
  const E = 1 - .002516 * T - .0000074 * T * T
  const M = 2.5534 + 29.1053567 * k, m = 201.5643 + 385.81693528 * k + .0107582 * T * T, F = 160.7108 + 390.67050284 * k - .0016118 * T * T, node = 124.7746 - 1.56375588 * k
  let days = 2451550.09766 + 29.530588861 * k + .00015437 * T * T
  for (const [now, full, a, b, f, e] of phase % 2 ? HATI.map(([x, ...rest]) => [x, x, ...rest]) : BUO) days += (phase === 2 ? full : now) * E ** e * sin(a * M + b * m + f * F)
  if (phase % 2) days += (phase === 1 ? 1 : -1) * (.00306 - .00038 * E * cos(M) + .00026 * cos(m) - .00002 * cos(m - M) + .00002 * cos(m + M) + .00002 * cos(2 * F))
  days -= (phase % 2 ? .00028 : .00017) * sin(node)
  return new Date((days - 2440587.5 + MANILA - 70 / 86400) * DAY).toISOString().slice(0, 10) // the date it falls on in the Philippines
}

// The phases of one month ("2027-01"), in the order they come: [0 new, 1 first quarter, 2 full, 3 last quarter, and the days]. One can come twice.
export function buwanSaLangit(ym) {
  const [y, m] = ym.split('-').map(Number), start = Math.floor(((y - 2000) + (m - 1) / 12) * 12.3685) - 1, found = new Map()
  for (let q = 0; q < 14; q++) {
    const date = moon(start + q / 4)
    if (date.slice(0, 7) === ym) found.set(q % 4, [...(found.get(q % 4) ?? []), Number(date.slice(8))])
  }
  return [...found]
}

// The holidays of the Philippines, as Malacañang proclaims them for each year: [date, id, what kind]. The rules here give the lists of 2026 (Proclamation 1006) and 2027 (Proclamation 1427).
// Eid'l Fitr and Eid'l Adha follow the moon that is seen, and are proclaimed only when they are near: add them to EID then.
export const REGULAR = 0, ESPESYAL = 1, MAY_PASOK = 2 // a day off for all, a special day off, and a special day with work
const EID = { 2026: [['2026-03-20', 'fitr'], ['2026-05-27', 'adha']] }
export function pista(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30
  const l = (32 + 2 * e + 2 * (c >> 2) - h - (c % 4)) % 7, n = Math.floor((a + 11 * h + 22 * l) / 451), x = h + l - 7 * n + 114
  const easter = Math.floor(x / 31), sunday = (x % 31) + 1
  const august = 31 - ((new Date(Date.UTC(y, 7, 31)).getUTCDay() + 6) % 7) // its last Monday
  let intsik = iso(y, 1, 21) // the first day of the first Chinese month
  while (araw(intsik) !== '初一') intsik = new Date(Date.parse(intsik) + DAY).toISOString().slice(0, 10)
  const list = [[iso(y, 1, 1), 'bago'], [iso(y, easter, sunday - 3), 'huwebes'], [iso(y, easter, sunday - 2), 'biyernes'], [iso(y, 4, 9), 'kagitingan'], [iso(y, 5, 1), 'manggagawa'], [iso(y, 6, 12), 'kalayaan'],
    [iso(y, 8, august), 'bayani'], [iso(y, 11, 30), 'bonifacio'], [iso(y, 12, 25), 'pasko'], [iso(y, 12, 30), 'rizal'], ...(EID[y] ?? [])].map((x) => [...x, REGULAR])
  const special = [[intsik, 'intsik'], [iso(y, easter, sunday - 1), 'sabado'], [iso(y, 8, 21), 'ninoy'], [iso(y, 11, 1), 'undas'], [iso(y, 11, 2), 'kaluluwa'], [iso(y, 12, 8), 'imakulada'], [iso(y, 12, 24), 'bisperas'], [iso(y, 12, 31), 'huli']].map((x) => [...x, ESPESYAL])
  return [...list, ...special, [iso(y, 2, 25), 'edsa', MAY_PASOK]].sort()
}

// The day of the Chinese month, as the old calendars write it: 初一 to 三十. The month starts on the day of the new moon, by the clock China and the Philippines share.
const ISA = '一二三四五六七八九十'
export function araw(date) {
  const at = Date.parse(date)
  let k = Math.ceil((at / DAY + 2440587.5 - 2451550.1) / 29.530588861) + 1
  while (Date.parse(moon(k)) > at) k--
  const d = Math.round((at - Date.parse(moon(k))) / DAY) + 1
  return d <= 10 ? '初' + ISA[d - 1] : d < 20 ? '十' + ISA[d - 11] : d === 20 ? '二十' : d < 30 ? '廿' + ISA[d - 21] : '三十'
}

// What is printed on the kalendaryo, in English as on the one on the wall. It is part of the picture, so it is the same in every language.
export const KALENDARYO = {
  araw: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
  buwan: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  langit: ['NEW MOON', 'FIRST QUARTER', 'FULL MOON', 'LAST QUARTER'], pistaNg: 'LEGAL HOLIDAYS', espesyal: 'SPECIAL DAYS', tala: 'MEMORANDUM',
  pista: { bago: ['New Year’s', 'Day'], huwebes: ['Maundy', 'Thursday'], biyernes: ['Good', 'Friday'], kagitingan: ['Araw ng', 'Kagitingan'], manggagawa: ['Labor', 'Day'], kalayaan: ['Independence', 'Day'], bayani: ['National', 'Heroes Day'], bonifacio: ['Bonifacio', 'Day'], pasko: ['Christmas', 'Day'], rizal: ['Rizal', 'Day'], fitr: ['Eid’l', 'Fitr'], adha: ['Eid’l', 'Adha'],
    intsik: ['Chinese', 'New Year'], edsa: ['EDSA People', 'Power'], sabado: ['Black', 'Saturday'], ninoy: ['Ninoy', 'Aquino Day'], undas: ['All Saints’', 'Day'], kaluluwa: ['All Souls’', 'Day'], imakulada: ['Immaculate', 'Conception'], bisperas: ['Christmas', 'Eve'], huli: ['Last Day of', 'the Year'] },
}
