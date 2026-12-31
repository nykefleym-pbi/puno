// Every currency an alkansya can save in. To add one, add a line here: nothing else has to change.
//   sign   what stands in front of an amount
//   sen    the short sign for less than one, on the loose coins
//   bills  up to five bills to save, the smallest first; from the smallest one up, loose money is drawn as paper
//   least  the smallest amount that can be saved
//   quick  the coins to tap: for the same amount every time (also for a dagdag), growing by the week or month, and growing by the day
//   first  what a new alkansya starts with
//   comma  a comma can also be the decimal point: "1,50" is one and a half
// This fits money where one unit is worth a drop. Yen, won, rupiah and dong need bigger steps on the Kahon and in the tansan first.
const like = (sign, sen, bills, more) => ({
  sign, sen, bills, least: .01, quick: { same: [1, 5, 10, 20], growing: [1, 2, 5, 10], daily: [.01, .05, .1, .25] }, first: { same: 5, growing: 1, daily: .01, bill: bills[0] }, ...more,
})
const smaller = { quick: { same: [5, 10, 20, 50], growing: [1, 2, 5, 10], daily: [.1, .25, .5, 1] }, first: { same: 10, growing: 5, daily: .1, bill: 20 } }

export const PERA = {
  PHP: {
    sign: '₱', sen: '¢', bills: [20, 50, 100, 500, 1000], least: 1,
    quick: { same: [20, 50, 100, 500], growing: [10, 20, 50, 100], daily: [1, 2, 5, 10] }, first: { same: 20, growing: 20, daily: 1, bill: 50 }, // 365 steps add up fast: ₱1 already makes ₱66,795
  },
  USD: like('$', '¢', [5, 10, 20, 50, 100]),
  EUR: like('€', 'c', [5, 10, 20, 50, 100], { comma: true }),
  GBP: like('£', 'p', [5, 10, 20, 50]),
  CAD: like('C$', '¢', [5, 10, 20, 50, 100]),
  AUD: like('A$', '¢', [5, 10, 20, 50, 100]),
  SGD: like('S$', '¢', [2, 5, 10, 50, 100]),
  HKD: like('HK$', '¢', [20, 50, 100, 500, 1000], smaller),
  AED: like('AED\u00a0', 'f', [10, 20, 50, 100, 500], smaller),
  SAR: like('SAR\u00a0', 'h', [5, 10, 50, 100, 500], { ...smaller, first: { ...smaller.first, bill: 10 } }),
}
for (const [code, p] of Object.entries(PERA)) p.code = code

export const isPera = (code) => typeof code === 'string' && Object.hasOwn(PERA, code)
// The currency of an alkansya is saved with it, and never changes after that. One without any is in pesos, like every record from before there was a choice.
export const peraOf = (c) => PERA[c?.pera] ?? PERA.PHP
