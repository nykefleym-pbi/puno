// Pictures by challenge. On the home screen an alkansya is a top laid over a flat colored body, with the hand above its slot.
const all = import.meta.glob('./pics/*.webp', { eager: true, import: 'default' })
const pic = (name) => all[`./pics/${name}.webp`]
const each = (part) => Object.fromEntries(['same', 'growing', 'board', 'bill'].map((k) => [k, pic(part.replace('*', k))]))

export const TOP = each('*-top'), OPEN = each('*-open'), HAND = each('hand-*'), WHOLE = each('buo-*')
export const PISO = pic('piso'), PAPEL = pic('papel'), LOLA = pic('lola')
export const LOGO = pic('logo'), SIMULA = pic('simula'), TUBO = pic('tubo') // the starting page
export const tansanPic = (id) => pic(`tansan-${id}`)
