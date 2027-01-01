// Every currency an alkansya can save in. To add one, add a line here: nothing else has to change.
//   sign   what stands in front of an amount, or behind it with `after`
//   sen    the short sign for less than one, on the loose coins
//   bills  up to five bills to save, the smallest first
//   paper  from here up, loose money is drawn as paper: the smallest bill there is, when that is not one of the five
//   none   sizes that the loose money cannot have, because no coin or bill has them
//   least, most   the smallest and the biggest amount that can be saved at a time
//   step   how much one number on the Kahon is worth. The tansan and the "umabot na" lines grow with it, so a thousand yen is not a feat.
//   whole  there is nothing smaller than one
//   quick  the coins to tap: for the same amount every time (also for a dagdag), growing by the week or month, and growing by the day
//   first  what a new alkansya starts with
//   The bottle has a line in BARYA too: the coins that people really have.
//   comma  a comma can also be the decimal point: "1,50" is one and a half
const like = (sign, sen, bills, same, growing, daily, first, more) => ({ // first: the same amount, growing, growing by the day, bill
  sign, sen, bills, paper: bills[0], none: [], step: 1, least: daily[0], most: 1e6, quick: { same, growing, daily },
  first: { same: first[0], growing: first[1], daily: first[2], bill: first[3] }, ...more,
})
const cents = [.01, .05, .1, .2], fives = [.05, .1, .2, .5], few = [1, 5, 10, 20], up = [1, 2, 5, 10]

export const PERA = {
  PHP: like('₱', '¢', [20, 50, 100, 500, 1000], [20, 50, 100, 500], [10, 20, 50, 100], [1, 2, 5, 10], [20, 20, 1, 50]), // 365 steps add up fast: ₱1 already makes ₱66,795
  USD: like('$', '¢', [5, 10, 20, 50, 100], few, up, [.01, .05, .1, .25], [5, 1, .01, 5], { paper: 1 }),
  EUR: like('€', 'c', [5, 10, 20, 50, 100], few, up, cents, [5, 1, .01, 5], { comma: true }),
  GBP: like('£', 'p', [5, 10, 20, 50], few, up, cents, [5, 1, .01, 5]),
  CAD: like('C$', '¢', [5, 10, 20, 50, 100], few, up, [.05, .1, .25, 1], [5, 1, .05, 5]),
  AUD: like('A$', '¢', [5, 10, 20, 50, 100], few, up, fives, [5, 1, .05, 5]),
  SGD: like('S$', '¢', [2, 5, 10, 50, 100], [1, 5, 10, 50], up, fives, [5, 1, .05, 5], { none: [20] }),
  HKD: like('HK$', '¢', [20, 50, 100, 500, 1000], [10, 20, 50, 100], up, [.1, .2, .5, 1], [10, 5, .1, 20]),
  AED: like('AED\u00a0', 'f', [10, 20, 50, 100, 500], [5, 10, 20, 50], [1, 5, 10, 20], [.25, .5, 1, 5], [10, 5, .25, 20], { paper: 5 }),
  SAR: like('SAR\u00a0', 'h', [5, 10, 50, 100, 500], [5, 10, 50, 100], [1, 2, 5, 10], [.1, .25, .5, 1], [10, 5, .1, 10], { none: [20] }),
  QAR: like('QAR\u00a0', 'dh', [5, 10, 50, 100, 500], [5, 10, 50, 100], [1, 5, 10, 50], [.25, .5, 1, 5], [10, 5, .25, 10], { paper: 1, none: [20] }),
  JOD: like('JOD\u00a0', 'pt', [1, 5, 10, 20, 50], few, [.25, .5, 1, 5], [.05, .1, .25, .5], [5, .5, .05, 5]),
  LBP: like('LBP\u00a0', '', [5000, 10000, 20000, 50000, 100000], [10000, 20000, 50000, 100000], [5000, 10000, 20000, 50000], [1000, 5000, 10000, 20000], [100000, 10000, 1000, 50000], { paper: 1000, step: 1000, most: 1e9, whole: true }),
  ILS: like('₪', 'ag', [20, 50, 100, 200], [5, 10, 20, 50], up, [.1, .5, 1, 2], [10, 5, .1, 20]),
  TRY: like('₺', 'kr', [10, 20, 50, 100, 200], [10, 20, 50, 100], [5, 10, 20, 50], [1, 5, 10, 20], [50, 10, 1, 50], { paper: 5, comma: true }),
  TWD: like('NT$', '', [100, 200, 500, 1000, 2000], [10, 50, 100, 500], [5, 10, 50, 100], [1, 5, 10, 50], [50, 10, 1, 100]),
  JPY: like('¥', '', [1000, 2000, 5000, 10000], [100, 500, 1000, 5000], [50, 100, 500, 1000], [1, 5, 10, 50], [500, 100, 1, 1000], { step: 10, most: 1e7, whole: true, none: [20] }),
  THB: like('฿', 'st', [20, 50, 100, 500, 1000], [10, 20, 50, 100], [5, 10, 20, 50], [1, 2, 5, 10], [20, 10, 1, 20]),
  MYR: like('RM', 's', [5, 10, 20, 50, 100], few, [.5, 1, 5, 10], fives, [5, 1, .05, 5], { paper: 1 }),
  FJD: like('FJ$', '¢', [5, 10, 20, 50, 100], few, up, fives, [5, 1, .05, 5]),
  HUF: like('Ft', '', [500, 1000, 2000, 5000, 10000], [200, 500, 1000, 2000], [50, 100, 200, 500], [5, 10, 20, 50], [500, 100, 5, 1000], { after: true, step: 10, most: 1e7, whole: true }),
  NOK: like('kr\u00a0', 'ø', [50, 100, 200, 500, 1000], [10, 20, 50, 100], [5, 10, 20, 50], [1, 5, 10, 20], [20, 10, 1, 50], { comma: true }),
}
// The coins to count into the bottle. No coin of the Lebanese pound is in use, so its smallest bills stand in for them.
const BARYA = {
  PHP: [1, 5, 10, 20],
  USD: [.01, .05, .1, .25, 1],
  EUR: [.05, .1, .2, .5, 1, 2],
  GBP: [.05, .1, .2, .5, 1, 2],
  CAD: [.05, .1, .25, 1, 2],
  AUD: [.05, .1, .2, .5, 1, 2],
  SGD: [.05, .1, .2, .5, 1],
  HKD: [.1, .2, .5, 1, 2, 5, 10],
  AED: [.25, .5, 1],
  SAR: [.1, .25, .5, 1, 2],
  QAR: [.25, .5],
  JOD: [.05, .1, .25, .5],
  LBP: [1000, 5000, 10000, 20000],
  ILS: [.1, .5, 1, 2, 5, 10],
  TRY: [.25, .5, 1, 5],
  TWD: [1, 5, 10, 50],
  JPY: [1, 5, 10, 50, 100, 500],
  THB: [.25, .5, 1, 2, 5, 10],
  MYR: [.05, .1, .2, .5],
  FJD: [.05, .1, .2, .5, 1, 2],
  HUF: [5, 10, 20, 50, 100, 200],
  NOK: [1, 5, 10, 20],
}
for (const [code, p] of Object.entries(PERA)) {
  Object.assign(p, { code, coins: BARYA[code] })
  p.quick.bottle = [10, 20, 40, 100].map((n) => n * p.first.bill) // what a bottle is for: ₱500 to ₱5,000
  Object.assign(p.first, { dates: code === 'PHP' ? 100 : p.first.bill, bottle: p.quick.bottle[1] })
}

export const isPera = (code) => typeof code === 'string' && Object.hasOwn(PERA, code)
// The currency of an alkansya is saved with it, and never changes after that. One without any is in pesos, like every record from before there was a choice.
export const peraOf = (c) => PERA[c?.pera] ?? PERA.PHP
// The number on one circle. On the Kahon that is also what it is worth.
export const numero = (c, n) => (c.kind === 'board' ? n * peraOf(c).step : n)
