import { money } from './format.js'

// Pictures by challenge. On the home screen an alkansya is a top laid over a flat colored body, with the hand above its slot.
const all = import.meta.glob('./pics/*.webp', { eager: true, import: 'default' })
const pic = (name) => all[`./pics/${name}.webp`]
const each = (part) => Object.fromEntries(['same', 'growing', 'board', 'bill'].map((k) => [k, pic(part.replace('*', k))]))

export const TOP = each('*-top'), OPEN = each('*-open'), KONTI = each('*-konti'), HAND = each('hand-*')
export const BABOY = Object.fromEntries(['likod', 'ulo', 'tainga-1', 'tainga-2', 'nguso'].map((part) => [part, pic(`baboy-${part}`)])) // the pig in parts
export const LOLA = pic('lola'), LILAC = pic('lila')
export const LOGO = pic('logo'), SIMULA = pic('simula'), DALIRI = pic('daliri'), BRASO = pic('braso'), TUBO = pic('tubo') // the starting page

// Every bill has its own colour, in every place it shows. The pictures hold all five side by side, and style.css finds the right one.
// They are named after the peso bills, and the bills of another currency take the same places, from the smallest up.
export const BILLS = [20, 50, 100, 500, 1000]
export const tulad = (amount) => BILLS[Math.max(0, money().bills.findLastIndex((v) => v <= amount))] // the peso bill in the same place
export const isPaper = (amount) => amount >= money().bills[0]
export const papel = (amount) => `papel--${tulad(amount)}`
// early: opened with less than half in it, so the money lies low
export const openPic = (c, early) => (c.kind === 'bill' ? pic(`bill-${early ? 'konti' : 'open'}-${tulad(c.amount)}`) : early ? KONTI[c.kind] : OPEN[c.kind])

// The coin has a ₱ on it. For other money there is one with nothing on it; style.css has the same two for the hand and the slot.
export const mayTatak = () => money().code === 'PHP'
export const piso = () => pic(mayTatak() ? 'piso' : 'piso-wala')
export const tansanPic = (id) => pic(id === 'sampu' && !mayTatak() ? 'tansan-sampu-wala' : `tansan-${id}`)

// the opening: the parts of each scene (their places are in eksena.js), the money inside, and the girl with her two arms
export const eksena = (n) => pic(`e-${n}`)
export const LAMAN = { barya: pic('laman-barya'), papel: pic('laman-papel'), halo: pic('laman-halo') }
export const SAYA = [pic('saya'), pic('saya-1'), pic('saya-2')]
export const barya = (n) => pic(`barya-${n}`)

// what only the share card needs besides: its heaps, the light on the alkansya, and the money in the hand
export const KARD_BUNTON = { barya: pic('kard-barya'), papel: pic('kard-papel') }, LIWANAG = [pic('light-lit'), pic('light-deep')], HAWAK = [pic('hawak-piso'), pic('hawak'), pic('hawak-wala')]
