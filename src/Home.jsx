import { useEffect, useRef, useState } from 'react'
import { dueOf, endDate, filled, isFull, missed, openCount, streak, target, total } from './money.js'
import { peso } from './format.js'
import { BADGES, FULL, HOME, HOW_OFTEN, KINDS, MOVE, TANSAN, shake, unitOf } from './words.js'
import { HAND, PISO, TOP, openPic, papel, tansanPic } from './art.js'
import { Button, Icon, Lila, Note } from './ui.jsx'

// The alkansya itself: a top with its slot, over a body that is as tall as what is printed on it.
// top: what stands in for the still picture; amount: which bill the hand holds.
export function Alkansya({ kind, amount, waiting, coin = 0, top, className = '', children }) {
  const ref = useRef(null)
  const bill = kind === 'bill' && papel(amount)
  useEffect(() => { // it wobbles as the money lands
    if (!coin || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    navigator.vibrate?.(25)
    ref.current.animate?.([0, -.8, .6, -.3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 340, delay: 420, easing: 'ease-out' })
  }, [coin])
  return (
    <div className={`alk alk--${kind} ${className}`} ref={ref}>
      <div className="alk__top">
        {top || <img src={TOP[kind]} alt="" />}
        <div className="alk__slot" aria-hidden="true">
          {coin > 0 && (bill ? <span key={coin} className={`is-in papel ${bill}`} /> : <span key={coin} className="is-in is-in--piso" />)}
          {waiting && <span key={`w${coin}`} className={`kamay ${coin ? 'is-next' : 'is-waiting'}`}><img src={HAND[kind]} alt="" />{bill && <i className={`hawak ${bill}`} />}</span>}
        </div>
      </div>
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

export function Home({ c, today, tips, coin, goal, onFill, onOpen, onFinish }) {
  if (isFull(c)) return <Full c={c} onFinish={onFinish} onOpen={onOpen} />
  const saved = total(c)
  const percent = Math.min(100, (saved / c.goal) * 100)
  const next = target(c, today)
  const board = c.kind === 'board'
  const picks = c.entries.filter((e) => e.type === 'drop' && e.date === today)
  const waiting = board ? !picks.length : !!next && (next.slot === null || dueOf(c, next) <= today)
  const joke = missed(c, today).length ? null : shake(percent, c.kind) // the note about missed drops brings its own
  const row = next && next.slot !== null && !waiting ? streak(c, today) : 0 // once today's drop is in
  const kalog = joke && <p className="kalog">{row > 2 ? HOME.rest(row, dueOf(c, next)) : joke}</p>
  return (
    <main className={`bahay kulay--${c.kind}`}>
      <Lila name="sulok" />
      <div className="itaas">
        <h1 className="pangalan" tabIndex={-1}>{c.name}</h1>
        {kalog}
      </div>
      <Alkansya kind={c.kind} amount={c.amount} waiting={waiting} coin={coin}>
        <section className="laman" aria-label={HOME.region}>
          <Amount n={saved} />
          <p className="target"><span>{HOME.goal}</span> {peso(c.goal)}</p>
          <p>{HOME.left(c.goal - saved)}</p>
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
        {tips}
        <Tracker c={c} today={today} coin={coin} onFill={onFill} onOpen={onOpen} />
        <div className="paa">
          {kalog}
          <p><b>{HOME.count(filled(c).size, c.circles.length)}</b>, {c.kind === 'bill' ? HOME.each(c.amount) : board ? HOME.board : HOW_OFTEN[c.freq]}.</p>
          <p>{HOME.hint}</p>
          {goal && <Next t={goal} />}
        </div>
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
  return { across, rows, spots, rise, high: rise * (rows - 1) + 1 }
}
const shape = (p) => ({ aspectRatio: `${p.across} / ${p.high}`, '--w': `${100 / p.across}%`, '--across': p.across, '--high': p.high })
const place = (p, i) => { const [x, row] = p.spots[i]; return { left: `${(x / p.across) * 100}%`, bottom: `${((row * p.rise) / p.high) * 100}%`, '--up': p.rows - row } }

const SLIP = .79 // paper lies flatter than coins
const PAGE = { bill: 50 }
function Tracker({ c, today, coin, onFill, onOpen }) {
  const done = filled(c)
  const fresh = coin > 0 && c.entries.at(-1)?.n // only the newest one falls as you watch
  const next = target(c, today)
  const late = new Set(missed(c, today).map((x) => x.n))
  const board = c.kind === 'board'
  const size = PAGE[c.kind] ?? 30
  const paged = !board && c.circles.length > 52
  const [page, setPage] = useState(null)
  const at = page ?? (paged && next ? Math.floor((next.n - 1) / size) : 0)
  const cells = paged ? c.circles.slice(at * size, (at + 1) * size) : c.circles
  const unit = unitOf(c)
  const lay = board ? null : pile(paged ? size : cells.length, c.kind === 'bill' ? SLIP : undefined)

  const describe = (x) => HOME.cell(board ? `${unit} ${x.n}` : `${unit} ${x.n}, ${peso(x.amount)}`, done.has(x.n), dueOf(c, x))
  const state = (x) => (done.has(x.n) ? `is-done${x.n === fresh ? ' is-fresh' : ''}` : x.n === next?.n ? 'is-today' : late.has(x.n) ? 'is-missed' : '')

  return (
    <section className="mga-hulog" aria-label={HOME.drops}>
      {paged && (
        <div className="pager">
          <Button look="quiet" className="ip-btn--icon" aria-label={HOME.back} disabled={at === 0} onClick={() => setPage(at - 1)}><Icon name="back" /></Button>
          <span aria-live="polite">{HOME.page(unit, cells[0].n, cells.at(-1).n)}</span>
          <Button look="quiet" className="ip-btn--icon" aria-label={HOME.forward} disabled={(at + 1) * size >= c.circles.length} onClick={() => setPage(at + 1)}><Icon name="next" /></Button>
        </div>
      )}
      <ul className={board ? 'tabla' : `tumpok ${c.kind === 'bill' ? `tumpok--papel ${papel(c.amount)}` : ''}`} style={lay && shape(lay)}>
        {cells.map((x, i) => (
          <li key={x.n} style={lay && place(lay, i)}>
            <button type="button" className={state(x)} aria-label={describe(x)}
              onClick={() => (done.has(x.n) ? onOpen({ type: 'entry', id: c.entries.find((e) => e.type === 'drop' && e.n === x.n).id }) : onFill(x.n))}><b>{x.n}</b></button>
          </li>
        ))}
      </ul>
    </section>
  )
}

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
        <ul className={`tumpok ${c.kind === 'bill' ? `tumpok--papel ${papel(c.amount)}` : ''}`} style={shape(lay)} aria-hidden="true">
          {lay.spots.map((_, i) => <li key={i} style={place(lay, i)}><span className="is-done" /></li>)}
        </ul>
        <div className="paa"><Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button></div>
      </Alkansya>
    </main>
  )
}
