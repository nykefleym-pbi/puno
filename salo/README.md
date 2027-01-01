# Salò: Pinoy Paluwagan (subok)

A version to try, with made-up members and no real money. Plain HTML, CSS and JavaScript: no build step and nothing to install. Nothing here is part of Punô's build, and merging it does not put Salò live.

Salò is planned as part of the Punô app at `/salo`, with its own Privacy Policy at `/salo/privacy`. Only the host needs Punô Unlimited.

- `js/ayos.js`: the sealed draw, the vote count and their check.
- `js/estado.js`: every rule. The receiver confirms, a QR payment needs a receipt, two people agree to a swap, a replacement goes last, more than half of the others confirm a new phone, and data is deleted on time.
- `js/kasunduan.js`: the agreement, its fixed copy and hash, the privacy notice and the policy. The only place these words are written.
- `js/hulugan.js`: the ways to pay (QR, cash). A new way goes here.
- `js/pdf.js`, `js/titik.js`: the PDF of the accepted agreement.
- `js/tanaw.js`, `js/tao.js`: the screens, the agawan base and the people.
- `js/app.js`: buttons, saving on the phone, sounds.
- `privacy.html`: made from `js/kasunduan.js` with `node tests/gawa-privacy.mjs`.

Run it: `python3 -m http.server` in this folder. Check it: `node --test tests/suriin.mjs`.

**Pretend for now:** members, QR codes, receipts, reminders, other members' answers and votes, and Punô Unlimited. Everything stays in one browser. Real groups need an online database with the same rules enforced on the server.

The coin, the bills, the light shapes, the fonts (SIL OFL, see `fonts/OFL.txt`) and the sounds (CC0) come from Punô. The agreement and the privacy policy are drafts that a lawyer still has to read.
