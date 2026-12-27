// Pictures by challenge. The alkansya on the home screen is three pieces: a top, a strip that repeats, and a base.
const all = import.meta.glob('./pics/*.webp', { eager: true, import: 'default' })
const pic = (name) => all[`./pics/${name}.webp`]
const each = (part) => Object.fromEntries(['same', 'growing', 'board', 'bill'].map((k) => [k, pic(part.replace('*', k))]))

export const TOP = each('*-top'), MID = each('*-mid'), BASE = each('*-base'), WHOLE = each('pick-*'), OPEN = each('open-*')
// Closed and full: every circle shaded, every number crossed out.
export const FILLED = { ...WHOLE, same: pic('full-same'), board: pic('full-board') }
export const OFTEN = Object.fromEntries(['daily', 'weekly', 'biweekly', 'monthly'].map((k) => [k, pic(`often-${k}`)]))
export const PISO = pic('piso'), PAPEL = pic('papel'), HERO = pic('hero'), LOLA = pic('lola')
// Where the dark line of each slot is, in percent of the top picture, so the coin goes in at the right spot.
export const SLOT = { same: [51, 56.6], growing: [51.1, 64.3], board: [51.9, 52.5], bill: [51.9, 46.1] }

// Marks made by hand with a marker: three ways to shade a circle and three ways to cross out a number.
export const SHADE = [
  'M6 20C9 10 18 5 27 8M5 25C10 13 24 7 33 14M8 30C14 17 27 11 35 20M13 34C19 23 29 18 35 26M20 36C25 29 30 26 33 30',
  'M8 13C16 7 26 7 33 13M5 19C14 12 27 12 36 19M5 25C15 18 28 18 35 25M9 31C17 25 27 25 32 31M15 35C20 31 25 32 27 35',
  'M11 9L8 28M17 6L12 34M23 6L18 36M29 8L24 36M34 13L30 33',
]
export const CROSS = ['M9 9C16 17 24 24 32 32M32 8C25 16 16 25 8 33', 'M8 11C17 18 25 25 33 30M30 7C24 17 17 25 10 34', 'M10 7C17 16 24 25 31 34M33 11C25 17 16 24 7 30']
