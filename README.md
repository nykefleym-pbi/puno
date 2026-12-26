# Puno

An ipon challenge tracker for the phone. It only keeps count: the money stays with the saver, and the record stays in the phone's browser.

- `npm run dev` runs it on your computer, `npm test` runs the checks, `npm run build` does both checks and build.
- `src/money.js` holds every rule about amounts and dates, with its tests beside it.
- `src/store.js` saves, checks, backs up and restores the record.
- `src/calendar.js` makes the reminder event.
- `src/design/` comes from the ipon challenge design system, plus `jar_5.webp`, drawn with the same code. `src/app.css` holds only what the app adds to it.

Pushing to `main` updates the live app on Vercel.
