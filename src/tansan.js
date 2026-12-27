// Tansan are the badges. None of them is stored: each is worked out from the record, so an old record has its own right away.
import { dueOf, filled, longest, peak, streak } from './money.js'
import { BADGES } from './words.js'

const everyone = (s) => [s.active, ...s.past].filter(Boolean)
const untouched = (c) => { // the most it held before anything was taken out
  const i = c.entries.findIndex((e) => e.type === 'out')
  return peak(i < 0 ? c : { ...c, entries: c.entries.slice(0, i) })
}
const cameBack = (c) => c.entries.some((e) => e.type === 'drop' && dueOf(c, c.circles.find((x) => x.n === e.n)) < e.date)

// Every badge with how far along it is, in the order of BADGES.
export function tansan(state, today) {
  const all = everyone(state)
  const now = state.active
  const drops = all.reduce((a, c) => a + filled(c).size, 0)
  const money = all.reduce((a, c) => a + peak(c), 0)
  const skipped = all.flatMap((c) => c.entries).filter((e) => e.note).length
  const best = Math.max(0, ...all.map(longest))
  const row = (need) => [best >= need ? need : now ? streak(now, today) : 0, need]
  const part = (share, held = peak) => {
    const c = all.find((x) => held(x) >= x.goal * share) ?? now
    return c ? [held(c), c.goal * share] : [0, 1]
  }
  const at = {
    buena: [drops, 1], pito: row(7), tipid: [skipped, 3], bawi: [all.some(cameBack) ? 1 : 0, 1],
    dosena: row(12), libo: [money, 1000], sandaan: [drops, 100], kalahati: part(.5),
    tibay: part(.5, untouched), sampu: [money, 10000], puno: part(1), isapa: [all.filter((c) => filled(c).size).length, 2],
  }
  return Object.keys(BADGES).map((id) => ({ id, got: at[id][0] >= at[id][1], left: at[id][1] - at[id][0], share: at[id][0] / at[id][1] }))
}

// The closest one, among those that more saving brings nearer.
export const nextTansan = (list) => list.filter((t) => !t.got && BADGES[t.id].left).sort((a, b) => b.share - a.share)[0]

export const freshTansan = (before, after, today) => {
  const had = tansan(before, today)
  return tansan(after, today).filter((t, i) => t.got && !had[i].got).map((t) => t.id)
}
