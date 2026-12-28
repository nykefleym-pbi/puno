// Money that moves. The page already shows how things are afterwards: here stand-ins fly over it, and are gone when they land.
// `alk` is the alkansya. In it: .alk__slot, which cuts things off at the slot, and .alk__loob, which lies behind the lid.
const AWAY = 'translate(78%, -64%)'
const px = (x, y) => `${x}px ${y}px`

export function galaw(alk, { resting, again, papel, fell = [], rain = [], gone = [] }) {
  if (!alk.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const slot = alk.querySelector('.alk__slot'), loob = alk.querySelector('.alk__loob'), hand = alk.querySelector('.kamay'), held = hand.querySelector('.hawak')
  const trash = [], runs = []
  const run = (el, frames, options) => { const a = el.animate(frames, { fill: 'both', ...options }); runs.push(a); return a }
  const add = (parent, className, style = {}) => { const el = document.createElement('span'); el.className = className; Object.assign(el.style, style); parent.append(el); trash.push(el); return el }

  const o = alk.getBoundingClientRect(), top = slot.getBoundingClientRect().height
  const css = getComputedStyle(alk), part = (name) => parseFloat(css.getPropertyValue(name)) / 100
  const sx = part('--x') * o.width, sy = part('--y') * top
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height } }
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
  const give = (at, coin) => {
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
    if (coin && papel) { held.classList.add('hawak--piso'); runs.push({ cancel: () => held.classList.remove('hawak--piso') }) }
    run(held, { opacity: [0, 0] }, { duration: left - release, delay: at + release, fill: 'none' })
    const money = add(slot, papel && !coin ? `is-in papel ${papel}` : 'is-in is-in--piso')
    run(money, [{ transform: 'translateY(6%)', opacity: 1 }, { transform: 'translateY(125%)', opacity: 1 }], { duration: 260, delay: at + release, easing: 'cubic-bezier(.45, 0, .85, .6)', fill: 'forwards' })
    money.style.opacity = 0
    if (!money.classList.contains('papel')) run(money, { backgroundPositionX: ['0%', '100%'] }, { duration: 260, delay: at + release, easing: 'steps(11)' })
    run(alk, { rotate: ['0deg', '-.7deg', '.5deg', '-.25deg', '0deg'] }, { duration: 340, delay: at + release + 150, fill: 'none' })
    navigator.vibrate?.(20)
    return at + release + 230
  }

  // ---------- from under the lid down to where it lies, with one small bounce
  const fall = (el, at, turn = 1) => {
    const b = box(el), [outer, copy] = double(loob, el, b)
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
    run(el, { opacity: [0, 0] }, { duration: at + time, fill: 'none' }).onfinish = () => { outer.remove(); navigator.vibrate?.(8) }
    return at + time
  }

  // ---------- a magnet on a string, or a sticky stick for paper: down through the slot, everything jumps to it, and out
  const pull = () => {
    const boxes = gone.map((g) => g.box ?? box(g.el)), tip = Math.max(top + 64, Math.min(...boxes.map((b) => b.y + b.h / 2)) - 62)
    const far = o.top + scrollY + tip + 130, down = 720, each = Math.min(70, 420 / boxes.length), caught = down + each * boxes.length + 330, end = caught + 720
    const rig = [
      { translate: px(0, -far), easing: 'cubic-bezier(.3, .2, .3, 1)' }, { translate: px(0, 0), offset: down / end },
      { translate: px(0, 0), offset: caught / end, easing: 'cubic-bezier(.5, 0, .8, .5)' }, { translate: px(0, -far) },
    ]
    for (const parent of [slot, loob]) { // the part above the slot is seen in front of the lid, the rest behind it
      const tool = add(parent, `panungkit ${papel ? 'panungkit--patpat' : ''}`, { left: `${sx}px`, top: `${tip}px` })
      const long = tip - sy + top * .1
      tool.style.setProperty('--haba', `${long}px`)
      tool.innerHTML = '<i></i><b></b>'
      if (parent === slot) { // its reel or knob held by the same fingers that put the money in
        const h = hand.cloneNode(true), w = o.width * .58
        h.className = 'kamay'; h.lastChild.className = `ikid ${papel ? 'ikid--bola' : ''}`; h.prepend(h.lastChild); tool.append(h)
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
    navigator.vibrate?.([0, down, 15])
    return end
  }

  let at = 0
  if (gone.length) {
    at = pull()
    run(hand, { opacity: [0, 0] }, { duration: at, fill: 'none' })
    if (rain.length) at -= 120
  } else if (fell.length) at = give(0)
  else if (rain.length) at = give(0, true)
  const ends = [...fell.map((el) => fall(el, at)), ...rain.map((el, i) => fall(el, at + i * 85, i % 2 ? 1 : -1))]
  const clean = () => { runs.forEach((a) => a.cancel()); trash.forEach((el) => el.remove()) }
  const t = setTimeout(clean, Math.max(at, ...ends, 1200) + 700)
  return { clean: () => { clearTimeout(t); clean() }, end: Math.max(at, ...ends) }
}
