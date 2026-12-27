# Puno

An ipon challenge tracker for the phone. It only keeps count: the money stays with the saver, and the record stays in the phone's browser.

- `npm run dev` runs it on your computer, `npm test` runs the checks, `npm run build` does both checks and build.
- `src/money.js` holds every rule about amounts and dates, with its tests beside it.
- `src/store.js` saves, checks, backs up and restores the record.
- `src/calendar.js` makes the reminder event.
- `src/words.js` holds every caption in the app. Change the wording there.
- `src/pics/` holds the pictures of the alkansyas and `src/art.js` says which is which. Each alkansya on the home screen is a top, a strip that repeats, and a base, so it grows with what is printed on it.
- `src/style.css` holds every color, font and part.

The first version, before the alkansya look, is on the branch `v1-jar`.

Pushing to `main` updates the live app on Vercel.
