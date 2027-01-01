# Salò: Pinoy Paluwagan (subok)

A first version to try, with made-up members and no real money. It is plain HTML, CSS and JavaScript: no build step and nothing to install. Nothing here is part of Punô's build, and merging it does not put Salò live.

- `js/ayos.js`: the sealed draw, the vote count and their check.
- `js/laro.js`: the catching game's physics. The same seed and the same moves always give the same score, so a server can replay a try before it counts.
- `js/laro-tanaw.js`: the game's drawing and controls.
- `js/estado.js`: groups, turns, payments and who may confirm. Nobody confirms their own hulog.
- `js/tanaw.js`, `js/tao.js`: the screens and the people.
- `js/app.js`: buttons, saving on the phone, sounds.

Run it: `python3 -m http.server` in this folder. Check it: `node --test tests/suriin.mjs`.

**Pretend for now:** members, QR codes, receipts, reminders, other members' votes and scores, and Punô Unlimited. Everything stays in one browser. Real groups need an online database with the same rules enforced on the server.

`unlimited.sino` in the saved state is `host` or `lahat`: who needs Punô Unlimited.

The coin, the bills, the light shapes, the fonts (SIL OFL, see `fonts/OFL.txt`) and the sounds (CC0) come from Punô. The terms are a draft that a lawyer still has to read.
