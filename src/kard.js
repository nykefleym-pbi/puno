// Draws the card to share, on the phone itself. Nothing is sent or kept: it is gone when the sheet is closed.
import { HAND, KARD_BUNTON, LILAC, LIWANAG, LOGO, SAYA, TOP, HAWAK, BILLS, barya, mayPapel, mayTatak, tulad } from './art.js'
import { LILA } from './lila.js'
import { KARD, LANGUAGES, SETUP, isUnnamed, pakaliwa, wika } from './wika.js'

export const LAPAD = 1080, TAAS = 1440
const BABA = 1268 // where the strip with the logo begins
const PAPELITO = ['#ffc21c', '#ee5429', '#64a031', '#2b938b', '#e06a94', '#a583f2', '#7cc8f5']

const kuha = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url })
// a shape filled with one colour, or, with a shade too, a picture in that colour from its shade up
function kulayan(im, w, h, color, shade) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d')
  x.drawImage(im, 0, 0, w, h)
  const fill = (mode, tone) => { x.globalCompositeOperation = mode; x.fillStyle = tone; x.fillRect(0, 0, w, h) }
  if (!shade) fill('source-in', color)
  else { fill('multiply', color); fill('lighten', shade); x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0, w, h) }
  return c
}
// The words of a language that has no spaces between them, each with the marks that belong to it.
function salita(text, lang) {
  if (!Intl.Segmenter) return [...text]
  const out = []
  let before = ''
  for (const { segment: s, isWordLike } of new Intl.Segmenter(lang, { granularity: 'word' }).segment(text)) {
    if (/^[「“(（]$/.test(s)) before += s
    else if (isWordLike || !out.length || before) { out.push(before + s); before = '' }
    else out[out.length - 1] += s
  }
  return out
}
function hati(x, text, wide) { // into lines that fit
  const { lang } = LANGUAGES[wika()], solid = /^(ja|zh|th)/.test(lang), lines = [''] // solid: written without spaces between the words
  for (const word of solid ? salita(text, lang) : text.split(' ')) { const t = `${lines.at(-1)}${solid ? '' : ' '}${word}`.trimStart(); if (lines.at(-1) && x.measureText(t).width > wide) lines.push(word); else lines[lines.length - 1] = t }
  return lines
}

// c: the alkansya; start: it was just begun; early: opened before it was full; selfie: a picture, or none
export async function pintahan(canvas, { c, start, early, selfie }) {
  const css = getComputedStyle(canvas), v = (n) => css.getPropertyValue(n).trim(), part = (n) => parseFloat(v(n)) / 100
  const pamagat = (size) => `${v('--bigat')} ${size}px ${v('--display')}`, teksto = (weight, size) => `${weight} ${size}px ${v('--text')}`, malaki = v('--bigat') > 400
  const paper = mayPapel(c), bill = BILLS.indexOf(tulad(c.amount)), name = isUnnamed(c.name) ? SETUP.noName : c.name
  const need = [LOGO, LILAC, ...LIWANAG, ...(start ? [TOP[c.kind], HAND[c.kind], HAWAK[paper ? 1 : mayTatak() ? 0 : 2]] : [paper ? KARD_BUNTON.papel : KARD_BUNTON.barya, ...SAYA, ...[1, 2, 3, 4].map(barya)])]
  const [logo, lilac, lit, deep, ...own] = await Promise.all(need.map(kuha))
  await Promise.all([pamagat(100), '500 44px "Alegreya Sans"', '700 44px "Alegreya Sans"'].map((f) => document.fonts?.load(f)))
  const x = canvas.getContext('2d'), W = LAPAD, H = TAAS
  x.fillStyle = v('--papel'); x.fillRect(0, 0, W, H)

  // the lilac patch behind it all
  const patch = LILA.babae, [pw, ph] = patch.box, big = start ? 1.35 : 1.5
  x.save(); x.translate(W / 2 - (pw * big) / 2 + (start ? 170 : 10), start ? 20 : 40); x.scale(big, big); x.clip(new Path2D(patch.shapes[start ? 2 : 1])); x.drawImage(lilac, 0, 0, pw, ph); x.restore()

  // the alkansya's own colour, with its two planes of light
  const katawan = (top) => {
    const left = W * .0359, w = W - left, h = BABA - top
    x.fillStyle = v('--body'); x.fillRect(left, top, w, h)
    for (const [im, color] of [[lit, '--lit'], [deep, '--deep']]) x.drawImage(kulayan(im, Math.round(w * 1.038), Math.round(h), v(color)), W - Math.round(w * 1.038), top)
  }
  const papelitos = (n, clear) => {
    let seed = 7
    const r = () => ((seed = (seed * 48271) % 2147483647) / 2147483647) // the same card every time
    for (let i = 0; i < n; i++) {
      const px = r() * W, py = r() * 640 + 14, turn = r() * 6.3, more = r() * 5
      if (clear(px, py)) continue
      x.save(); x.translate(px, py); x.rotate(turn); x.fillStyle = PAPELITO[i % 7]
      if (i % 3 === 2) { x.beginPath(); x.arc(0, 0, 9 + more, 0, 7); x.fill() } else x.fillRect(-7, -13, i % 3 ? 11 : 16, i % 3 ? 30 : 24)
      x.restore()
    }
  }

  // Arabic and Hebrew start from the right
  const kanan = pakaliwa(), sulat = (dir = kanan ? 'rtl' : 'ltr') => { x.direction = dir; x.textAlign = kanan ? 'right' : 'left' }, gilid = (left) => (kanan ? W - left : left)
  let y // where the words begin
  if (start) {
    const [top, hand, held] = own, y0 = 596, th = (W * top.height) / top.width
    katawan(y0 + th - part('--lap') * W)
    x.drawImage(top, 0, y0, W, th)
    const hw = W * .58, hh = (hw * hand.height) / hand.width, hx = (part('--x') - .1624) * W, hy = y0 + th * (part('--y') - .05) - hh
    x.drawImage(hand, hx, hy, hw, hh)
    const n = paper ? 5 : 4, i = paper ? bill : { same: 0, growing: 1, board: 2, bottle: 3 }[c.kind], fw = held.width / n
    const [a, b, w, h] = paper ? [.174, .765, .21, .235] : [.164, .795, .232, .195]
    x.drawImage(held, i * fw, 0, fw, held.height, hx + a * hw, hy + b * hh, w * hw, h * hh)
    const [big1, small] = KARD.first(c)
    x.fillStyle = v('--ink'); sulat()
    let size = 176; do x.font = pamagat(size -= 6); while (x.measureText(big1).width > 500)
    x.fillText(big1, kanan ? 556 : 56, 330); x.font = pamagat(78); x.fillText(small, kanan ? 552 : 60, 436)
    y = y0 + th + 92
  } else {
    const [heap, body, left, right, ...coins] = own
    if (selfie) {
      const r = 270, cx = W / 2, cy = 330, side = Math.min(selfie.width, selfie.height)
      papelitos(80, (px, py) => Math.hypot(px - cx, py - cy) < r + 40)
      x.beginPath(); x.arc(cx, cy, r + 18, 0, 7); x.fillStyle = v('--krema'); x.shadowColor = 'rgba(60, 20, 10, .35)'; x.shadowBlur = 30; x.shadowOffsetY = 10; x.fill(); x.shadowColor = 'transparent'
      x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip()
      x.drawImage(selfie, (selfie.width - side) / 2, (selfie.height - side) * .38, side, side, cx - r, cy - r, r * 2, r * 2); x.restore()
    } else {
      papelitos(80, (px, py) => px > 270 && px < 810 && py > 130)
      const w = 800, h = (w * 514) / 648
      for (const im of [left, right, body]) x.drawImage(im, (W - w) / 2 + 6, 48, w, h)
    }
    const hw = 1160, hh = (hw * heap.height) / heap.width, top = 520
    katawan(top + hh - 128)
    x.drawImage(paper ? kulayan(heap, hw, Math.round(hh), v('--kulay'), v('--lilim')) : heap, (W - hw) / 2, top, hw, hh)
    if (paper) coins.forEach((im, i) => x.drawImage(im, [120, 420, 690, 930][i], top + [150, 90, 170, 130][i], 96, 96))
    y = top + hh + 74
    katawanUlit()
    function katawanUlit() { // the front of the alkansya, over the foot of the heap
      const edge = top + hh - 30
      x.save(); x.beginPath(); x.rect(0, edge, W, H); x.clip(); x.fillStyle = v('--papel'); x.fillRect(0, edge, W, H); katawan(edge); x.restore()
      x.fillStyle = v('--krema'); x.fillRect(W * .0359, edge, W, 10)
    }
  }

  x.fillStyle = v('--krema'); sulat()
  const title = start ? KARD.start : early ? KARD.early : KARD.full
  let size = malaki ? 92 : 104; const taas = malaki ? 1.2 : .98; do x.font = pamagat(size -= 4); while (Math.max(...title.map((t) => x.measureText(t).width)) > W - 150)
  for (const t of title) { x.fillText(t, gilid(84), y); y += size * taas }
  x.font = teksto(500, 46); y -= size * taas - 72
  for (const t of hati(x, start ? KARD.startLine(name) : KARD.fullLine(name), W - 170).slice(0, 2)) { x.fillText(t, gilid(86), y); y += 52 }

  // where others can start too
  x.fillStyle = v('--papel'); x.fillRect(0, BABA, W, H - BABA)
  const lw = 268, lh = (lw * logo.height) / logo.width
  x.drawImage(logo, kanan ? W - 56 - lw : 56, BABA + (H - BABA - lh) / 2, lw, lh)
  x.fillStyle = v('--ink'); size = 42; do x.font = teksto(500, size -= 2); while (x.measureText(KARD.invite).width > W - 372 - 44)
  x.fillText(KARD.invite, gilid(372), BABA + 74); sulat('ltr')
  size = 50; do x.font = teksto(700, size -= 2); while (x.measureText(KARD.url).width > W - 372 - 44)
  x.fillText(KARD.url, gilid(372), BABA + 126)
}

export const larawan = (canvas) => new Promise((ok) => canvas.toBlob(ok, 'image/jpeg', .92))
