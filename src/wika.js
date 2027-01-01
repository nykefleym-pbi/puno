// The words of the app in the language that was picked. Screens take their captions from here, never from a language's own file.
// Tagalog and English come with the app. The others are fetched when they are picked, so they cost no time to anyone else; sw.js keeps them all on the phone.
// To add a language: copy words-en.js to wika/, put it in that language, and add a line below. What it leaves out stays in Tagalog.
//   lang     its code for the browser and for screen readers
//   dir      rtl when it is read from right to left
//   dates, numbers   how it writes them
//   comma    what stands between two things in a line, when that is not a comma and a space
//   noName   what it calls an alkansya without a name, the same as SETUP.noName in it
import { setLocale } from './format.js'
import * as tl from './words.js'
import * as en from './words-en.js'

export const LANGUAGES = {
  tl: { name: 'Tagalog', lang: 'fil', dates: 'en-US', numbers: 'en-PH', title: 'Punô - Pinoy Ipon Challenge', noName: 'Basta ipon', words: tl },
  en: { name: 'English', lang: 'en', dates: 'en-US', numbers: 'en-US', title: 'Punô - Pinoy Savings Challenge', noName: 'Just saving', words: en },
  ar: { name: 'العربية', lang: 'ar', dir: 'rtl', dates: 'ar-AE-u-nu-latn', numbers: 'ar-AE-u-nu-latn', comma: '، ', title: 'Punô - تحدّي الادخار', noName: 'ادخار فقط', load: () => import('./wika/ar.js') },
  de: { name: 'Deutsch', lang: 'de', dates: 'de-DE', numbers: 'de-DE', title: 'Punô - Spar-Challenge', noName: 'Einfach sparen', load: () => import('./wika/de.js') },
  fr: { name: 'Français', lang: 'fr', dates: 'fr-FR', numbers: 'fr-FR', title: 'Punô - Défi épargne', noName: 'Épargner, tout simplement', load: () => import('./wika/fr.js') },
  he: { name: 'עברית', lang: 'he', dir: 'rtl', dates: 'he-IL', numbers: 'he-IL', title: 'Punô - אתגר החיסכון', noName: 'סתם חיסכון', load: () => import('./wika/he.js') },
  hu: { name: 'Magyar', lang: 'hu', dates: 'hu-HU', numbers: 'hu-HU', title: 'Punô - Spórolós kihívás', noName: 'Csak úgy spórolok', load: () => import('./wika/hu.js') },
  ms: { name: 'Bahasa Melayu', lang: 'ms', dates: 'ms-MY', numbers: 'ms-MY', title: 'Punô - Cabaran menabung', noName: 'Menabung sahaja', load: () => import('./wika/ms.js') },
  no: { name: 'Norsk', lang: 'nb', dates: 'nb-NO', numbers: 'nb-NO', title: 'Punô - Spareutfordring', noName: 'Bare sparer', load: () => import('./wika/no.js') },
  tr: { name: 'Türkçe', lang: 'tr', dates: 'tr-TR', numbers: 'tr-TR', title: 'Punô - Birikim mücadelesi', noName: 'Öylesine birikim', load: () => import('./wika/tr.js') },
  th: { name: 'ไทย', lang: 'th', dates: 'th-TH', numbers: 'th-TH', comma: ' ', title: 'Punô - ชาเลนจ์ออมเงิน', noName: 'ออมไว้ก่อน', load: () => import('./wika/th.js') },
  zh: { name: '繁體中文', lang: 'zh-Hant', dates: 'zh-TW', numbers: 'zh-TW', comma: '，', title: 'Punô - 存錢挑戰', noName: '就是想存錢', load: () => import('./wika/zh.js') },
  ja: { name: '日本語', lang: 'ja', dates: 'ja-JP', numbers: 'ja-JP', comma: '、', title: 'Punô - 貯金チャレンジ', noName: 'とりあえず貯金', load: () => import('./wika/ja.js') },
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
const ready = { tl: over(tl, tl), en: over(tl, en) }
// Fetches a language, once. setWika can only turn to one that is here.
export const handa = async (code) => { if (isWika(code) && !ready[code]) ready[code] = over(tl, await LANGUAGES[code].load()) }

// These change when the language does, so read them while drawing and never keep one in a constant.
export let {
  APP, TABS, LIPAT, PICK, KINDS, SETUP, HOW_OFTEN, isa, HOME, PAANO, shake, dropped, reached, TANSAN, BADGES, FULL, BUKAS, KARD,
  COMMON, MONEY, ENTRY, MOVE, REMIND, TIPS, LIST, SETTINGS, WIKA, DONE, WARN, UNLIMITED, CODE,
} = ready.tl
let now = 'tl'
export const wika = () => now
export const pakaliwa = () => LANGUAGES[now].dir === 'rtl'
export const kuwit = () => LANGUAGES[now].comma ?? ', '
export function setWika(code) {
  if (!isWika(code)) now = 'tl'
  else if (ready[code]) now = code // one that is still on its way changes nothing yet
  setLocale(LANGUAGES[now].dates, LANGUAGES[now].numbers, pakaliwa());
  ({
    APP, TABS, LIPAT, PICK, KINDS, SETUP, HOW_OFTEN, isa, HOME, PAANO, shake, dropped, reached, TANSAN, BADGES, FULL, BUKAS, KARD,
    COMMON, MONEY, ENTRY, MOVE, REMIND, TIPS, LIST, SETTINGS, WIKA, DONE, WARN, UNLIMITED, CODE,
  } = ready[now])
}

// An alkansya without a name is saved as "Basta ipon", or what that is in the language of that day.
export const isUnnamed = (name) => Object.values(LANGUAGES).some((x) => x.noName === name)
