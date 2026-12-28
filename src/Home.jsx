import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { barya, heapHigh, heapSpot, HEAP } from './barya.js'
import { dueOf, endDate, filled, isFull, loose, missed, openCount, streak, target, total } from './money.js'
import { peso } from './format.js'
import { BADGES, FULL, HOME, KINDS, MOVE, PAANO, TANSAN, shake, unitOf } from './words.js'
import { HAND, PISO, TOP, openPic, papel, tansanPic } from './art.js'
import { galaw } from './galaw.js'
import { Button, Icon, Lila, Note } from './ui.jsx'

// The alkansya itself: a top with its slot, over a body that is as tall as what is printed on it.
// top: what stands in for the still picture; amount: which bill the hand holds. The hand rests at the slot while a drop is waiting.
export function Alkansya({ kind, amount, waiting, top, className = '', children, ref }) {
  return (
    <div className={`alk alk--${kind} ${className}`} ref={ref}>
      <div className="alk__top">
        {top || <img src={TOP[kind]} alt="" />}
        <div className="alk__slot" aria-hidden="true">
          <span className={`kamay ${waiting ? 'is-waiting' : 'is-wala'}`}><img src={HAND[kind]} alt="" /><i className={`hawak ${kind === 'bill' ? papel(amount) : 'hawak--piso'}`} /></span>
        </div>
      </div>
      <div className="alk__loob" aria-hidden="true" />
      <div className="alk__body hugis">{children}</div>
    </div>
  )
}

// Long amounts get smaller type, so they stay on one line: --n is how wide the amount is, in letter heights.
export const Amount = ({ n, className = '' }) => {
  const text = peso(n), digits = text.replace(/\D/g, '').length
  return <span className={`halaga ${className}`} style={{ '--n': .67 + digits * .6 + (text.length - 1 - digits) * .23 }}>{text}</span>
}

// What to aim for: the next badge and how little is left.
export const Next = ({ t }) => (
  <a className="susunod" href="#tansan">
    <img src={tansanPic(t.id)} alt="" /><span>{TANSAN.next} <b>{BADGES[t.id].name}</b> {BADGES[t.id].left(t.left)}</span>
  </a>
)

// Everything on one page, except the long ones: 30 days or 50 bills at a time.
const PAGE = { bill: 50 }
export function pagesOf(c) {
  const size = c.kind === 'board' || c.circles.length <= 52 ? c.circles.length : PAGE[c.kind] ?? 30
  return Array.from({ length: Math.ceil(c.circles.length / size) }, (_, p) => c.circles.slice(p * size, (p + 1) * size))
}

const isWaiting = (c, today) => {
  if (c.kind === 'board') return !c.entries.some((e) => e.type === 'drop' && e.date === today)
  const next = target(c, today)
  return !!next && (next.slot === null || dueOf(c, next) <= today)
}

export const Home = (props) => (isFull(props.c) ? <Full {...props} /> : <Open key={props.c.id} {...props} />)

let shown = false // the pile moves aside once, to show there is more next to it
function Open({ c, today, act, onFill, onOpen, onFinish }) {
  const pages = pagesOf(c)
  const next = target(c, today)
  const home = Math.max(0, pages.findIndex((cells) => cells.some((x) => x.n === next?.n)))
  const [at, setAt] = useState(home)
  const alk = useRef(null), roll = useRef(null)
  const coins = barya(c)
  const saved = total(c)
  const percent = Math.min(100, (saved / c.goal) * 100)
  const board = c.kind === 'board'
  const picks = c.entries.filter((e) => e.type === 'drop' && e.date === today)
  const waiting = isWaiting(c, today)
  const joke = missed(c, today).length ? null : shake(percent, c.kind) // the note about missed drops brings its own
  const row = next && next.slot !== null && !waiting ? streak(c, today) : 0 // once today's drop is in
  const cells = pages[at], more = pages.length > 1

  const turnTo = (p, behavior) => { const el = roll.current; if (el.scrollTo) el.scrollTo({ left: p * el.clientWidth, behavior }); else setAt(p) }
  useLayoutEffect(() => { if (home) turnTo(home, 'instant') }, []) // it opens where you are
  useEffect(() => {
    if (!more || shown || act || !roll.current.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    shown = true
    const to = home === pages.length - 1 ? '36px 0' : '-36px 0'
    for (const page of roll.current.children) page.animate({ translate: ['0 0', to, '0 0'] }, { duration: 1100, delay: 700, easing: 'ease-in-out' })
  }, [])

  // What changed since `act.from` is shown happening: numbers filled or opened again, and loose coins that came or went.
  useLayoutEffect(() => {
    if (!act) return
    const before = filled(act.from), after = filled(c), old = barya(act.from)
    const fresh = [...after].filter((n) => !before.has(n)), open = [...before].filter((n) => !after.has(n)).reverse()
    const same = old.findIndex((v, i) => v !== coins[i]), kept = same < 0 ? old.length : same
    const page = pages.findIndex((list) => list.some((x) => x.n === (fresh[0] ?? open[0])))
    if (more && page >= 0) turnTo(page, 'instant')
    const el = (n) => alk.current.querySelector(`[data-n="${n}"]`), heap = alk.current.querySelector('.bunton'), o = alk.current.getBoundingClientRect(), h = heap.getBoundingClientRect()
    const show = galaw(alk.current, {
      resting: isWaiting(act.from, today), again: waiting, papel: c.kind === 'bill' && papel(c.amount),
      fell: fresh.map(el), rain: [...heap.children].slice(kept),
      gone: [
        ...old.map((v, i) => [v, i]).slice(kept).reverse().map(([v, i]) => {
          const w = h.width / HEAP, spot = heapSpot(i, old.length), li = document.createElement('li')
          Object.assign(li, looks(i, v, old.length)); li.innerHTML = `<b>${pera(v)}</b>`
          li.style.setProperty('--ikot', `${spot.turn}deg`)
          return { el: li, box: { x: h.left - o.left + spot.x * w, y: h.top - o.top + spot.y * w, w, h: w } }
        }),
        ...open.filter((n) => pages[Math.max(page, 0)].some((x) => x.n === n)).map((n) => ({ el: el(n) })),
      ].slice(0, 12),
    })
    // when a page is full, the next one comes by itself
    const t = more && fresh.length && home !== page && setTimeout(() => turnTo(home, 'smooth'), (show?.end ?? 0) + 500)
    return () => { clearTimeout(t); show?.clean() }
  }, [act])

  return (
    <main className={`bahay kulay--${c.kind}`}>
      <Lila name="sulok" />
      <button type="button" className="alam" aria-label={PAANO.open} onClick={() => onOpen({ type: 'paano' })}><Icon name="info" /></button>
      <div className="itaas">
        <h1 className="pangalan" tabIndex={-1}>{c.name}</h1>
        {joke && <p>{row > 2 ? HOME.rest(row, dueOf(c, next)) : joke}</p>}
      </div>
      <Alkansya kind={c.kind} amount={c.amount} waiting={waiting} ref={alk}>
        <section className="laman" aria-label={HOME.region}>
          <Amount n={saved} />
          <p className="laman__saan" aria-live="polite">{HOME.page(unitOf(c), cells[0].n, cells.at(-1).n, c.circles.length)}</p>
          {more && <div className="tuldok">{pages.map((list, p) => <button key={p} type="button" aria-label={HOME.page(unitOf(c), list[0].n, list.at(-1).n)} aria-current={p === at || undefined} onClick={() => turnTo(p, 'smooth')} />)}</div>}
          <p className="target">{HOME.goal} <b>{peso(c.goal)}</b></p>
          <Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button>
          <progress className="ip-sr" aria-label={HOME.meter} max="100" value={Math.floor(percent)} />
        </section>
        {board && <div className="sabi">
          <h2 className="ip-title2">{picks.length ? HOME.picked(picks.map((e) => peso(e.amount)).join(', ')) : HOME.pick}</h2>
          <p>{picks.length ? HOME.pickedLine : HOME.pickLine}</p>
        </div>}
        {!next && !board && <Note title={HOME.allIn} live="status">
          <p>{HOME.allInLine}</p>
          <Button wide onClick={onFinish}>{HOME.finishWith(saved)}</Button>
        </Note>}
        <Missed c={c} today={today} onFill={onFill} onOpen={onOpen} onFinish={onFinish} />
        <Tracker c={c} today={today} pages={pages} at={at} roll={roll} heap={heapHigh(coins.length)} onFill={onFill} onOpen={onOpen}
          onTurn={(e) => { const p = Math.round(e.target.scrollLeft / (e.target.clientWidth || 1)); if (pages[p]) setAt(p) }} />
        <Loose coins={coins} sum={loose(c)} />
      </Alkansya>
    </main>
  )
}

// The one main button: it drops what is due now, and stays under the thumb.
export function Drop({ c, today, onFill }) {
  const next = isFull(c) ? null : target(c, today)
  if (!next) return null
  const due = dueOf(c, next)
  const when = !due ? HOME.bill : due === today ? HOME.today : HOME.on(due)
  return (
    <button type="button" className="hulog" onClick={() => onFill(next.n)}>
      {c.kind === 'bill' ? <i className={`papel ${papel(c.amount)}`} /> : <img src={PISO} alt="" />}
      <span><b>{(due ? HOME.drop : HOME.hide)(next.amount)}</b> <small>{unitOf(c)} {next.n}, {when}</small></span>
    </button>
  )
}

function Missed({ c, today, onFill, onOpen, onFinish }) {
  const open = missed(c, today)
  if (!open.length) return null
  const [oldest] = open
  const shown = target(c, today).n === oldest.n // the main button already offers this one
  return (
    <Note title={HOME.missed(open.length, open.reduce((a, x) => a + x.amount, 0))}>
      <p>{HOME.missedLine}</p>
      <div className="note__acts">
        {!shown && <Button look="quiet" small onClick={() => onFill(oldest.n)}>{HOME.dropOld(c, oldest)}</Button>}
        <Button look="quiet" small onClick={() => onOpen({ type: 'move' })}>{MOVE.title}</Button>
        {endDate(c) < today && <Button look="quiet" small onClick={onFinish}>{HOME.finishWith(total(c))}</Button>}
      </div>
    </Note>
  )
}

// Money lies the way it does in a real alkansya: from the bottom up, every other row moved over by half a coin.
// 52 weeks fill eight rows of seven and six exactly. Fewer drops get bigger coins.
function pile(count, rise = .872) {
  const across = count <= 12 ? 4 : count <= 26 ? 6 : 7
  const spots = []
  for (let row = 0; spots.length < count; row++) for (let i = 0; i < across - (row % 2) && spots.length < count; i++) spots.push([i + (row % 2) / 2, row])
  const rows = spots.at(-1)[1] + 1
  return { across, spots, rise, high: rise * (rows - 1) + 1 }
}
const shape = (p) => ({ aspectRatio: `${p.across} / ${p.high}`, '--w': `${100 / p.across}%`, '--across': p.across, '--high': p.high })
const place = (p, i) => { const [x, row] = p.spots[i]; return { left: `${(x / p.across) * 100}%`, bottom: `${((row * p.rise) / p.high) * 100}%` } }

const SLIP = .79 // paper lies flatter than coins
const mukha = (i) => `mukha-${(i % 4) + 1}` // one of four ways a coin can lie
const kind = (c) => (c.kind === 'bill' ? `numero--papel ${papel(c.amount)}` : '')
function Tracker({ c, today, pages, at, roll, heap, onFill, onOpen, onTurn }) {
  const done = filled(c)
  const next = target(c, today)
  const late = new Set(missed(c, today).map((x) => x.n))
  const board = c.kind === 'board'
  const unit = unitOf(c)
  const lay = board ? null : pile(pages[0].length, c.kind === 'bill' ? SLIP : undefined)
  const describe = (x) => HOME.cell(board ? `${unit} ${x.n}` : `${unit} ${x.n}, ${peso(x.amount)}`, done.has(x.n), dueOf(c, x))
  const state = (x) => (done.has(x.n) ? 'is-done' : x.n === next?.n ? 'is-today' : late.has(x.n) ? 'is-missed' : '')
  return (
    <section className="mga-hulog" aria-label={HOME.drops} ref={roll} onScroll={onTurn} style={{ '--heap': heap }}>
      {pages.map((cells, p) => ( // only the page in view can be reached with a keyboard or a screen reader; the dots lead to the others
        <ul key={cells[0].n} className={board ? 'tabla' : 'tumpok'} style={lay && shape(lay)} aria-hidden={p !== at || undefined}>
          {cells.map((x, i) => (
            <li key={x.n} style={lay && place(lay, i)}>
              <button type="button" data-n={x.n} tabIndex={p === at ? undefined : -1} className={`numero ${kind(c)} ${mukha(i)} ${state(x)}`} aria-label={describe(x)}
                onClick={() => (done.has(x.n) ? onOpen({ type: 'entry', id: c.entries.find((e) => e.type === 'drop' && e.n === x.n).id }) : onFill(x.n))}><b>{x.n}</b></button>
            </li>
          ))}
        </ul>
      ))}
    </section>
  )
}

// What was added on top of the numbered drops: loose coins at the bottom, worth exactly that much.
const pera = (v) => (v < 1 ? `${Math.round(v * 100)}¢` : v < 1000 ? `₱${v}` : v < 1e6 ? `₱${v / 1000}K` : '₱1M')
const looks = (i, v, count) => ({ className: `maluwag mukha-${heapSpot(i, count).face} ${v < 10 ? 'maluwag--maliit' : ''}` })
const Loose = ({ coins, sum }) => (
  <ul className="bunton" role="img" aria-label={coins.length ? HOME.loose(sum) : undefined} aria-hidden={!coins.length || undefined} style={{ '--heap': heapHigh(coins.length) }}>
    {coins.map((v, i) => {
      const { x, y, turn } = heapSpot(i, coins.length)
      return <li key={i} {...looks(i, v, coins.length)} style={{ left: `${(x / HEAP) * 100}%`, top: `${(y / heapHigh(coins.length)) * 100}%`, '--ikot': `${turn}deg` }}><b>{pera(v)}</b></li>
    })}
  </ul>
)

// Full: first the closed alkansya, then the moment everyone waits for.
function Full({ c, onFinish, onOpen }) {
  const [opened, setOpened] = useState(false)
  const title = useRef(null)
  useEffect(() => { if (opened) { title.current.focus({ preventScroll: true }); scrollTo(0, 0) } }, [opened])
  const lay = pile(52, c.kind === 'bill' ? SLIP : undefined)
  return (
    <main className={`bahay puno kulay--${c.kind}`}>
      <Lila name="sulok" from={1} />
      <div className="itaas">
        <h1 className="ip-title ip-title--xl" ref={title} tabIndex={-1}>{opened ? FULL.title2 : FULL.title}</h1>
        {!opened && <p>{FULL.line(c.name)}{openCount(c) > 0 && ` ${FULL.open}`}</p>}
      </div>
      <Alkansya kind={c.kind} top={opened && <img src={openPic(c)} alt="" />} className={opened ? 'bukas' : 'siksik'}>
        <section className="laman">
          <Amount n={total(c)} />
        </section>
        {opened
          ? <div className="sabi"><p>{FULL.line2(c)} {FULL.warn(c.name)}</p><Button wide onClick={onFinish}>{FULL.finish}</Button></div>
          : <Button wide onClick={() => setOpened(true)}>{KINDS[c.kind].open}</Button>}
        <ul className="tumpok" style={shape(lay)} aria-hidden="true">
          {lay.spots.map((_, i) => <li key={i} style={place(lay, i)}><span className={`numero ${kind(c)} ${mukha(i)} is-done`} /></li>)}
        </ul>
        <div className="paa"><Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button></div>
      </Alkansya>
    </main>
  )
}
