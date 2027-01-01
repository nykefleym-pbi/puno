# Punô

An ipon challenge tracker for the phone. It only keeps count: the money stays with the saver, and the record stays in the phone's browser.

- `npm run dev` runs it on your computer, `npm test` runs the checks, `npm run build` does both checks and build.
- `src/money.js` holds every rule about amounts and dates, with its tests beside it.
- `src/tansan.js` works out the badges from the record. Nothing about them is saved. Their names are in `src/words.js`, their pictures are `src/pics/tansan-*`.
- `src/petsa.js` holds the dates of a schedule.
- `src/kalendaryo.js` holds the Philippine holidays, the moon and the words printed on the wall calendar, which stay the same in every language, and `src/Kalendaryo.jsx` draws its pages.
- `src/store.js` saves, checks, backs up and restores the record. Up to three alkansya run at the same time: one is on the screen (`active`), the others wait in `past` with the status `active`. It also carries a record from the old web address to the new one.
- `src/unlimited.js` and `src/Unlimited.jsx` are Punô Unlimited: ₱149 once, for more than three alkansya at a time, and later for hosting a paluwagan in Salò, which will be part of this app. `supabase/` holds its database, functions and tests. It stays hidden until its values are set in Vercel. How it works and how to set it up is in [docs/puno-unlimited.md](docs/puno-unlimited.md).
- `src/calendar.js` makes the reminder event.
- `src/bilang.js` counts the visits with Vercel Web Analytics. Only the bare address goes with a visit, never the record. The numbers are in the Vercel project, under Analytics.
- `src/words.js` holds every caption in the app in Tagalog, `src/words-en.js` the same ones in English, and `src/wika/` one file for each other language. Change the wording there. `src/sabi.js` holds what every language does in the same way, like picking which teasing line comes up.
- `src/wika.js` is where the rest of the app gets its captions, in the language picked in Settings. Tagalog and English come with the app; `handa()` fetches another one when it is picked. To add a language, copy `words-en.js` to `src/wika/`, translate it, and add one line to `LANGUAGES`. What it leaves out shows in Tagalog. A new caption goes into every language file, and a test says which one lacks it. Arabic and Hebrew are read from the right, so use `inline-start` and not `left` in `style.css`.
- `src/pera.js` lists the currencies, with the bills, the coins and the quick picks of each. To add one, add a line there and its coins to `BARYA`. An alkansya keeps the currency it was started in, and no amount is ever converted. One without a currency in the record is in pesos. In a caption, write an amount with `peso()`, and a fixed caption that has an amount as a `get`, so it follows the currency. Where money has big numbers, like yen, one number on the Kahon is worth ten or a thousand (`step`), so write a drop with `isa(c, n)`.
- `src/pics/` holds the pictures and `src/art.js` says which is which. An alkansya on the home screen is one picture for the top (`*-top`), a hand that holds the next hulog (`hand-*`), and a flat color below, so it grows with what is on it. `light-lit` and `light-deep` are the light and shade that fall over every colored surface.
- `src/tunog.js` plays every sound and feels the phone being shaken. `src/tunog/` holds the recordings, with a list beside them of where each one comes from, all free to use. The music that goes round, `himig.mp3`, was written for this app. To replace one, put another mp3 there under the same name.
- `src/Bukas.jsx` is the show when an alkansya is opened: the x-ray, its own tool, the money that flies, the girl and the confetti. Its parts are `src/pics/e-*`, and `src/eksena.js` says where each belongs.
- `src/kard.js` draws the cards to share, on the phone itself, and `src/Kard.jsx` is the sheet around them. A card or a selfie is never kept or sent anywhere by the app. No amount is written on them.
- `src/fonts/` holds three typefaces, all free to use (the license is beside them): Bitter for money, titles and names, and Alegreya Sans for everything else. A third, Anton, is only for the big letters and numbers on the page of the calendar. The files are cut down for this app, with numbers that stand on the line, so replace them only with files made the same way.
- The coins are pictures of one solid coin: `barya-*` lie in the pile, `hulog` is the same coin in twelve turns for the drop, `patong` is stacked in the Listahan, `*-open` are the full alkansyas, and `*-konti` the ones opened before they were half full.
- `src/style.css` holds every color, font and part. Two rules keep the look together: each alkansya has one color that fills the screen, and yellow is only for money and for the button that drops it.

Earlier looks are kept on branches: `v1-jar` is the first version, `v2-lata` is the one with the printed cans.

Pushing to `main` updates the live app on Vercel.
