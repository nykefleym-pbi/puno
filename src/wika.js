// The words of the app in the language that was picked. Screens take their captions from here, never from a language's own file.
// To add a language: copy words-en.js, put it in that language, and add a line below. What it leaves out stays in Tagalog.
//   lang     its code for the browser and for screen readers
//   dates, numbers   how it writes them
import { setLocale } from './format.js'
import * as tl from './words.js'
import * as en from './words-en.js'

export const LANGUAGES = {
  tl: { name: 'Tagalog', lang: 'fil', dates: 'en-US', numbers: 'en-PH', title: 'Punô - Pinoy Ipon Challenge', words: tl },
  en: { name: 'English', lang: 'en', dates: 'en-US', numbers: 'en-US', title: 'Punô - Pinoy Savings Challenge', words: en },
}
export const isWika = (code) => typeof code === 'string' && Object.hasOwn(LANGUAGES, code)

// One language laid over another. A caption that is worked out when it is read (get) stays that way.
const isGroup = (x) => !!x && typeof x === 'object' && !Array.isArray(x)
const over = (base, own) => {
  const out = {}
  for (const key of new Set([...Object.keys(base), ...Object.keys(own)])) {
    const mine = Object.getOwnPropertyDescriptor(own, key), found = mine ?? Object.getOwnPropertyDescriptor(base, key)
    if (found.get) Object.defineProperty(out, key, { get: found.get, enumerable: true })
    else out[key] = mine && isGroup(found.value) && isGroup(base[key]) ? over(base[key], found.value) : found.value
  }
  return out
}
const ready = Object.fromEntries(Object.entries(LANGUAGES).map(([code, { words }]) => [code, over(tl, words)]))

// These change when the language does, so read them while drawing and never keep one in a constant.
export let {
  APP, TABS, LIPAT, PICK, KINDS, SETUP, HOW_OFTEN, unitOf, HOME, PAANO, shake, dropped, reached, TANSAN, BADGES, FULL, BUKAS, KARD,
  COMMON, MONEY, ENTRY, MOVE, REMIND, TIPS, LIST, SETTINGS, WIKA, DONE, WARN,
} = ready.tl
let now = 'tl'
export const wika = () => now
export function setWika(code) {
  now = isWika(code) ? code : 'tl'
  setLocale(LANGUAGES[now].dates, LANGUAGES[now].numbers);
  ({
    APP, TABS, LIPAT, PICK, KINDS, SETUP, HOW_OFTEN, unitOf, HOME, PAANO, shake, dropped, reached, TANSAN, BADGES, FULL, BUKAS, KARD,
    COMMON, MONEY, ENTRY, MOVE, REMIND, TIPS, LIST, SETTINGS, WIKA, DONE, WARN,
  } = ready[now])
}

// An alkansya without a name is saved as "Basta ipon", or what that is in the language of that day.
export const isUnnamed = (name) => Object.values(ready).some((words) => words.SETUP.noName === name)
