// The months of the wall calendar lie on each other like its paper pages. A finger that goes up lifts the page by its lower edge and turns it over the top,
// and the next month is there under it; a finger that goes down lays the last one back. The dots do the same.
const PUSH = .2, FAST = .45 // how much of a page, or how many pixels in a millisecond, is enough to turn it
const still = () => !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function pilas(el, start, onTurn) {
  const pages = [...el.children], last = pages.length - 1
  let at = start, drag = null, wheel = 0, rest = 0
  // pos: 0 is the first month, 1 the second; with a part, that much of the page on top is turned. ms: how long it takes to get there.
  const lay = (pos, ms = 0) => pages.forEach((page, i) => {
    const turned = Math.max(0, Math.min(1, pos - i)), s = page.style
    const shown = turned < 1 && i <= Math.ceil(pos) // what lies deeper is covered anyway
    const wait = ms && Math.abs(Math.round(pos) - at) > 1 ? Math.min(60, 420 / pages.length) * (pos > at ? i - at : Math.max(0, at - i - 1)) : 0 // many at once: one after the other
    s.zIndex = pages.length - i
    s.transition = ms ? `transform ${ms}ms cubic-bezier(.35, .1, .3, 1) ${wait}ms, visibility 0s linear ${shown ? 0 : wait + ms}ms` : 'none'
    s.transform = turned ? `perspective(1100px) rotateX(${(turned * 90).toFixed(2)}deg)` : 'perspective(1100px) rotateX(0deg)'
    s.visibility = shown ? 'visible' : 'hidden'
  })
  const go = (to, ms = 560) => {
    to = Math.max(0, Math.min(last, to))
    lay(to, still() ? 0 : ms)
    if (to !== at) { at = to; onTurn(to) }
  }
  // Is there much of the app itself still to see that way? Then the finger moves that first.
  const free = (up) => { const d = document.documentElement; return up ? scrollY + innerHeight < d.scrollHeight - 120 : scrollY > 120 }
  const down = (e) => { drag = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp } : null }
  const move = (e) => {
    if (!drag || drag.off) return
    const { clientX: x, clientY: y } = e.touches[0], dx = x - drag.x, dy = y - drag.y
    if (!drag.on) {
      const up = dy < 0, not = Math.abs(dx) > Math.abs(dy) || !e.cancelable || free(up) || (up ? at === last : at === 0)
      if (!not) e.preventDefault() // from the first bit on, or the phone takes the finger for its own
      if (Math.hypot(dx, dy) < 5) return
      if (not) { drag.off = true; return }
      Object.assign(drag, { on: true, up, y, t: e.timeStamp }) // from here on
    }
    e.preventDefault()
    drag.now = y
    lay(at + Math.max(drag.up ? 0 : -1, Math.min(drag.up ? 1 : 0, (drag.y - y) / (el.clientHeight * .85 || 1))))
  }
  const up = (e) => {
    const d = drag
    drag = null
    if (!d?.on) return
    const gone = d.y - (d.now ?? d.y), part = Math.abs(gone) / (el.clientHeight || 1), turn = e.type !== 'touchcancel' && gone > 0 === d.up && (part > PUSH || (part > .04 && Math.abs(gone) / (e.timeStamp - d.t || 1) > FAST))
    go(at + (turn ? (d.up ? 1 : -1) : 0), Math.round(200 + 320 * (turn ? 1 - part : part)))
  }
  const roll = (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || free(e.deltaY > 0) || (e.deltaY > 0 ? at === last : at === 0)) return
    e.preventDefault()
    if (e.timeStamp - rest < 650) return // one push of the wheel is many of these
    wheel = Math.sign(e.deltaY) === Math.sign(wheel) ? wheel + e.deltaY : e.deltaY
    if (Math.abs(wheel) > 50) { rest = e.timeStamp; const by = Math.sign(wheel); wheel = 0; go(at + by) }
  }
  const how = { passive: false }, ears = [['touchstart', down], ['touchmove', move], ['touchend', up], ['touchcancel', up], ['wheel', roll]]
  for (const [name, f] of ears) el.addEventListener(name, f, how)
  lay(at)
  return {
    go,
    // the lower edge lifts a little once, to show that there is more under it
    silip: () => at < last && !still() && pages[at].animate?.([0, 16, 0].map((d) => ({ transform: `perspective(1100px) rotateX(${d}deg)` })), { duration: 1200, delay: 700, easing: 'ease-in-out' }),
    off: () => { for (const [name, f] of ears) el.removeEventListener(name, f, how) },
  }
}
