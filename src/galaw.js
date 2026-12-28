import { OINK, tela, tunog } from './tunog.js'

// Money that moves. The page already shows how things are afterwards: here stand-ins fly over it, and are gone when they land.
// `alk` is the alkansya. In it: .alk__slot, which cuts things off at the slot, and .alk__loob, which lies behind the lid.
const AWAY = 'translate(78%, -64%)'
const px = (x, y) => `${x}px ${y}px`

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const isPaper = (t) => t.el.matches('.numero--papel, .maluwag--papel')

// The phone was shaken: the alkansya rocks, and what is in it jumps, unless it is so full that nothing can. coins, bills: whether it has any.
export function uga(alk, { kind, percent, coins, bills }) {
  const loud = percent < 75 ? 1 : .45
  tunog(tela(kind), 0, .7); tunog(tela(kind), 210, .5)
  if (coins) { tunog('barya', 60, .8); tunog('barya', 150, .8); tunog('barya', 270, .7) }
  if (coins && percent >= 10) tunog('barya-dami', 40, loud)
  if (bills) { tunog('papel', 40, loud); tunog('papel', 230, .7) }
  if (kind === 'bill') tunog('oink', 180, .8)
  navigator.vibrate?.(30)
  if (!alk.animate || still()) return
  alk.animate([[0, 0], [-7, -2.6], [7, 2.4], [-5, -1.7], [4, 1.1], [-2, -.5], [0, 0]].map(([x, turn]) => ({ translate: px(x, 0), rotate: `${turn}deg` })), { duration: 560, easing: 'ease-in-out' })
  for (const [i, el] of alk.querySelectorAll('.numero.is-done, .bunton > li').entries()) {
    const up = (6 + ((i * 7) % 5) * 2.5) * loud, side = (((i * 5) % 7) - 3) * loud
    el.animate([{ translate: px(0, 0), easing: 'ease-out' }, { translate: px(side, -up), easing: 'ease-in' }, { translate: px(0, 0), easing: 'ease-out' }, { translate: px(-side / 2, -up * .5), easing: 'ease-in' }, { translate: px(0, 0) }], { duration: 430, delay: (i % 4) * 35 })
  }
}

// Where nothing moves on the page, it is still heard.
export function rinig(kind, { out, paper, into, bill }) {
  if (out) tunog(paper ? 'dikit' : 'magnet')
  if (into) { tunog('barya'); tunog(tela(kind), 80, .6) }
  if (bill) tunog(OINK[bill], 200, .9)
}

// Each piece is { el, box }: with a box, el is not on the page now, and that is where it lies.
// `bill` is what the pig was just fed.
export function galaw(alk, { kind, bill, resting, again, papel, hold, fell, rain, change, slide, gone }) {
  if (!alk.animate || still()) return rinig(kind, { out: gone.length, paper: gone.some(isPaper), into: fell.length || rain.length, bill })
  const slot = alk.querySelector('.alk__slot'), loob = alk.querySelector('.alk__loob'), hand = alk.querySelector('.kamay'), held = hand.querySelector('.hawak')
  const trash = [], runs = []
  const run = (el, frames, options) => { const a = el.animate(frames, { fill: 'both', ...options }); runs.push(a); return a }
  const dinig = (...sound) => runs.push({ cancel: tunog(...sound) })
  const add = (parent, className, style = {}) => { const el = document.createElement('span'); el.className = className; Object.assign(el.style, style); parent.append(el); trash.push(el); return el }

  const o = alk.getBoundingClientRect(), top = slot.getBoundingClientRect().height
  const css = getComputedStyle(alk), part = (name) => parseFloat(css.getPropertyValue(name)) / 100
  const sx = part('--x') * o.width, sy = part('--y') * top
  const box = (t) => { if (t.box) return t.box; const r = t.el.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height } }
  // a stand-in for `el`, drawn at the box it lies in
  const double = (parent, el, b) => {
    const outer = add(parent, 'multo', { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` })
    const copy = el.cloneNode(true)
    copy.classList.remove('is-today', 'is-missed'); if (copy.classList.contains('numero')) copy.classList.add('is-done')
    Object.assign(copy.style, { left: 0, top: 0, fontSize: getComputedStyle(el).fontSize })
    outer.append(copy)
    return [outer, copy]
  }

  // ---------- the hand puts it in the slot, and leaves; when another drop is due it comes back with the next one
  const give = (at, money) => { // money: a bill's class, or none for a coin
    const come = resting ? 0 : 360, release = come + 210, left = release + 470, end = left + (again ? 430 : 0)
    const frames = [
      { transform: resting ? 'none' : AWAY, offset: 0, easing: 'cubic-bezier(.2, .8, .3, 1)' },
      { transform: 'none', offset: come / end, easing: 'ease-in-out' },
      { transform: 'translateY(4.5%)', offset: release / end },
      { transform: 'translateY(4.5%)', offset: (release + 90) / end, easing: 'cubic-bezier(.5, 0, .8, .4)' },
      { transform: AWAY, offset: left / end, easing: 'cubic-bezier(.2, .8, .3, 1)' },
      { transform: again ? 'none' : AWAY, offset: 1 },
    ].filter((f, i, all) => !i || f.offset > all[i - 1].offset)
    run(hand, frames.map((f) => ({ ...f, visibility: 'visible' })), { duration: end, delay: at, fill: 'backwards' })
    const usual = held.className, back = () => { held.className = usual }
    held.className = `hawak ${money || 'hawak--piso'}`
    runs.push({ cancel: back })
    run(held, { opacity: [0, 0] }, { duration: left - release, delay: at + release, fill: 'none' }).onfinish = back
    const piece = add(slot, money ? `is-in papel ${money}` : 'is-in is-in--piso')
    run(piece, [{ transform: 'translateY(6%)', opacity: 1 }, { transform: 'translateY(125%)', opacity: 1 }], { duration: 260, delay: at + release, easing: 'cubic-bezier(.45, 0, .85, .6)', fill: 'forwards' })
    piece.style.opacity = 0
    if (!money) run(piece, { backgroundPositionX: ['0%', '100%'] }, { duration: 260, delay: at + release, easing: 'steps(11)' })
    run(alk, { rotate: ['0deg', '-.7deg', '.5deg', '-.25deg', '0deg'] }, { duration: 340, delay: at + release + 150, fill: 'none' })
    dinig(money ? 'papel' : 'barya', at + release + 60, .7) // at the rim of the slot
    navigator.vibrate?.(20)
    return at + release + 230
  }

  // ---------- from under the lid down to where it lies, with one small bounce
  const fall = (t, at, turn = 1) => {
    const { el } = t, b = box(t), [outer, copy] = double(loob, el, b)
    const dx = sx - (b.x + b.w / 2), dy = sy + top * .12 - (b.y + b.h / 2)
    const time = 240 + Math.sqrt(Math.abs(dy)) * 21
    run(outer, { translate: [px(dx, 0), px(0, 0)] }, { duration: time * .74, delay: at, easing: 'cubic-bezier(.3, .3, .6, 1)' })
    run(copy, [
      { translate: px(0, dy), rotate: `${turn * 300}deg`, easing: 'cubic-bezier(.45, 0, .9, .55)' },
      { translate: px(0, 0), rotate: '0deg', offset: .74, easing: 'ease-out' },
      { translate: px(0, -b.h * .16), rotate: `${turn * -5}deg`, offset: .86, easing: 'ease-in' },
      { translate: px(0, 0), rotate: '0deg' },
    ], { duration: time, delay: at })
    run(outer, { opacity: [0, 1] }, { duration: 1, delay: at })
    dinig('barya', at + time * .74, isPaper(t) ? .5 : 1)
    if (isPaper(t)) dinig('papel', at + time * .6, .6)
    if (t.box) t.outer = outer // it lies there until it is changed
    else run(el, { opacity: [0, 0] }, { duration: at + time, fill: 'none' }).onfinish = () => { outer.remove(); navigator.vibrate?.(8) }
    return at + time
  }

  // ---------- small ones slide together into one coin, the coin grows, turns over, and is what they were changed for
  const swap = ({ el, parts }, at) => {
    const b = box({ el }), together = 300, grown = 380, turned = 150, end = together + grown + turned * 2 + 420
    for (const t of parts) {
      const outer = t.outer ?? double(loob, t.el, t.box)[0], p = t.box
      run(outer, { transform: ['none', `translate(${b.x - p.x + (b.w - p.w) / 2}px, ${b.y - p.y + (b.h - p.h) / 2}px)`] }, { duration: together, delay: at, easing: 'cubic-bezier(.5, 0, .8, .6)' })
      run(outer.firstChild, { opacity: [1, 0] }, { duration: 60, delay: at + together - 20 })
    }
    const coin = document.createElement('li')
    coin.className = 'maluwag'
    const [first, front] = double(loob, coin, b), [second, bill] = double(loob, el, b)
    dinig('barya', at + together - 60); dinig('barya', at + together, .8, 1.1)
    dinig('papel', at + together + grown); dinig('papel', at + end - 60, .5)
    const lift = `translateY(${b.h * -.95}px) scale(2.1)`
    run(first, { opacity: [0, 1] }, { duration: 60, delay: at + together - 40 })
    run(front, [
      { transform: 'none', easing: 'cubic-bezier(.3, 0, .3, 1)' },
      { transform: `${lift} rotateY(0deg)`, offset: grown / (grown + turned), easing: 'ease-in' },
      { transform: `${lift} rotateY(90deg)` },
    ], { duration: grown + turned, delay: at + together })
    run(second, { opacity: [0, 1] }, { duration: 1, delay: at + together + grown + turned })
    run(bill, [
      { transform: `${lift} rotateY(-90deg)`, easing: 'ease-out' },
      { transform: `${lift} rotateY(0deg)`, offset: turned / (turned + 420) },
      { transform: `${lift} rotateY(0deg)`, offset: (turned + 130) / (turned + 420), easing: 'cubic-bezier(.5, 0, .9, .6)' },
      { transform: 'none' },
    ], { duration: turned + 420, delay: at + together + grown + turned })
    run(el, { opacity: [0, 0] }, { duration: at + end, fill: 'none' }).onfinish = () => { second.remove(); navigator.vibrate?.(12) }
    return at + end
  }

  // ---------- a magnet on a string, or a sticky stick when there is paper: down through the slot, everything jumps to it, and out
  const pull = () => {
    const paper = gone.some(isPaper)
    const boxes = gone.map(box), tip = Math.max(top + 64, Math.min(...boxes.map((b) => b.y + b.h / 2)) - 62)
    const far = o.top + scrollY + tip + 130, down = 720, each = Math.min(70, 420 / boxes.length), caught = down + each * boxes.length + 330, end = caught + 720
    const rig = [
      { translate: px(0, -far), easing: 'cubic-bezier(.3, .2, .3, 1)' }, { translate: px(0, 0), offset: down / end },
      { translate: px(0, 0), offset: caught / end, easing: 'cubic-bezier(.5, 0, .8, .5)' }, { translate: px(0, -far) },
    ]
    for (const parent of [slot, loob]) { // the part above the slot is seen in front of the lid, the rest behind it
      const tool = add(parent, `panungkit ${paper ? 'panungkit--patpat' : ''}`, { left: `${sx}px`, top: `${tip}px` })
      const long = tip - sy + top * .1
      tool.style.setProperty('--haba', `${long}px`)
      tool.innerHTML = '<i></i><b></b>'
      if (parent === slot) { // its reel or knob held by the same fingers that put the money in
        const h = hand.cloneNode(true), w = o.width * .58
        h.className = 'kamay'; h.lastChild.className = `ikid ${paper ? 'ikid--bola' : ''}`; h.prepend(h.lastChild); tool.append(h)
        Object.assign(h.style, { width: `${w}px`, left: `${w * -.28}px`, bottom: `${long - w * .13}px` })
      }
      run(tool, rig, { duration: end })
      gone.forEach((g, i) => {
        const b = boxes[i], [outer, copy] = double(parent, g.el, b), start = down + i * each
        const dx = sx - (b.x + b.w / 2) + ((i % 3) - 1) * b.w * .46, dy = tip - (b.y + b.h / 2) + b.h * (.34 + Math.floor(i / 3) * .2)
        run(outer, [
          { translate: px(0, 0) }, { translate: px(0, 0), offset: start / end, easing: 'cubic-bezier(.6, 0, .9, .6)' }, { translate: px(dx, dy), offset: (start + 230) / end },
          { translate: px(dx, dy), offset: caught / end, easing: 'cubic-bezier(.5, 0, .8, .5)' }, { translate: px(dx, dy - far) },
        ], { duration: end })
        run(copy, { rotate: ['0deg', `${((i * 47) % 50) - 25}deg`] }, { duration: 230, delay: start })
      })
    }
    dinig(paper ? 'dikit' : 'magnet', down + 200)
    gone.forEach((g, i) => { const t = down + i * each + 230; if (paper) dinig('dikit', t, .6); dinig(isPaper(g) ? 'papel' : 'barya', t, .8) })
    dinig(paper ? 'papel' : 'barya', caught + 480, .8) // out through the slot
    navigator.vibrate?.([0, down, 15])
    return end
  }

  let at = 0
  if (gone.length) {
    at = pull()
    run(hand, { opacity: [0, 0] }, { duration: at, fill: 'none' })
    if (rain.length) at -= 120
  } else if (fell.length) at = give(0, papel)
  else if (rain.length) at = give(0, hold)
  const ends = [...fell.map((t) => fall(t, at)), ...rain.map((t, i) => fall(t, at + i * 85, i % 2 ? 1 : -1))]
  if (ends.length) {
    const lands = at + (ends[0] - at) * .74
    dinig(tela(kind), lands, .55) // what it falls on
    if (bill) dinig(OINK[bill], lands + 150, .9)
  }
  at = Math.max(at, ...ends)
  if (change.length) at += 160
  change.forEach((t, i) => ends.push(swap(t, at + i * 520)))
  for (const t of slide) {
    const now = box({ el: t.el })
    run(t.el, { translate: [px(t.box.x - now.x, t.box.y - now.y), px(0, 0)] }, { duration: 320, delay: at + (change.length ? 300 : 0), fill: 'backwards', easing: 'cubic-bezier(.4, 0, .2, 1)' })
  }
  const clean = () => { runs.forEach((a) => a.cancel()); trash.forEach((el) => el.remove()) }
  const t = setTimeout(clean, Math.max(at, ...ends, 1200) + 700)
  return { clean: () => { clearTimeout(t); clean() }, end: Math.max(at, ...ends) }
}
