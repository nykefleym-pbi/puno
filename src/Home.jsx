import { useEffect, useRef, useState } from 'react'
import { dueOf, endDate, filled, isFull, missed, openCount, target, total } from './money.js'
import { peso } from './format.js'
import { FULL, HOME, HOW_OFTEN, KINDS, MOVE, shake, unitOf } from './words.js'
import { BASE, CROSS, MID, OPEN, PAPEL, PISO, SHADE, SLOT, TOP, WHOLE } from './art.js'
import { Button, Icon, Note, Tape } from './ui.jsx'

const Money = ({ kind, amount, className = '' }) => (kind === 'bill'
  ? <span className={`papel ${className}`} aria-hidden="true"><img src={PAPEL} alt="" /><b>{peso(amount)}</b></span>
  : <img className={`piso ${className}`} src={PISO} alt="" />)

// The alkansya itself. Whatever goes inside is printed on its wrapper, however long that gets.
export function Alkansya({ kind, amount, waiting, coin = 0, children }) {
  const ref = useRef(null)
  const [x, y] = SLOT[kind]
  useEffect(() => { // it wobbles as the money lands
    if (!coin || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    navigator.vibrate?.(25)
    ref.current.animate?.([0, -1.1, .9, -.5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 380, delay: 460, easing: 'ease-out' })
  }, [coin])
  return (
    <div className={`alk alk--${kind}`} ref={ref}>
      <div className="alk__top">
        <img src={TOP[kind]} alt="" />
        <div className="alk__slot" style={{ left: `${x}%`, bottom: `${100 - y}%` }} aria-hidden="true">
          {coin > 0 && <Money key={coin} kind={kind} amount={amount} className="is-in" />}
          {waiting && <Money key={`w${coin}`} kind={kind} amount={amount} className={coin ? 'is-next' : 'is-waiting'} />}
        </div>
      </div>
      <div className="alk__body" style={{ backgroundImage: `url(${MID[kind]})` }}>{children}</div>
      <img className="alk__base" src={BASE[kind]} alt="" />
    </div>
  )
}

export const Printed = () => <p className="printed" aria-hidden="true"><b>IPON</b> CHALLENGE</p>

export function Home({ c, today, tips, coin, onFill, onOpen, onFinish }) {
  if (isFull(c)) return <Full c={c} onFinish={onFinish} onOpen={onOpen} />
  const saved = total(c)
  const percent = Math.min(100, (saved / c.goal) * 100)
  const next = target(c, today)
  const picks = c.entries.filter((e) => e.type === 'drop' && e.date === today)
  const waiting = c.kind === 'board' ? !picks.length : !!next && (next.slot === null || dueOf(c, next) <= today)
  return (
    <main className="screen">
      <Alkansya kind={c.kind} amount={c.amount} waiting={waiting} coin={coin}>
        <Tape as="h1" tabIndex={-1}>{c.name}</Tape>
        <Printed />
        <section className="laman" aria-label={HOME.region}>
          <span className="ip-amt ip-amt--xl">{peso(saved)}</span>
          <p>{HOME.left(c.goal, c.goal - saved)}</p>
          <div className="rolyo" role="progressbar" aria-label={HOME.meter} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(percent)}>
            {saved > 0 && <span style={{ width: `${percent}%` }} />}
          </div>
          <p className="kalog">{shake(percent)}</p>
        </section>
        {c.kind === 'board' && <div className="sabi">
          <h2 className="ip-title2">{picks.length ? HOME.picked(picks.map((e) => peso(e.amount)).join(', ')) : HOME.pick}</h2>
          <p>{picks.length ? HOME.pickedLine : HOME.pickLine}</p>
        </div>}
        {!next && c.kind !== 'board' && <div className="sabi">
          <h2 className="ip-title2">{HOME.allIn}</h2>
          <p>{HOME.allInLine}</p>
          <Button wide onClick={onFinish}>{HOME.finishWith(saved)}</Button>
        </div>}
        <Missed c={c} today={today} onFill={onFill} onOpen={onOpen} onFinish={onFinish} />
        {tips}
        <Tracker c={c} today={today} coin={coin} onFill={onFill} onOpen={onOpen} />
        <Button look="second" wide onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button>
      </Alkansya>
    </main>
  )
}

// The one main button: it drops what is due now, and stays under the thumb.
export function Drop({ c, today, onFill }) {
  const next = isFull(c) ? null : target(c, today)
  if (!next) return null
  const due = dueOf(c, next)
  const when = !due ? HOME.bill : due === today ? HOME.today : due > today ? HOME.next(due) : HOME.since(due)
  return (
    <button type="button" className="hulog" onClick={() => onFill(next.n)}>
      <Money kind={c.kind} amount={c.amount} />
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
    <Note kind="missed" icon="clock" title={HOME.missed(open.length, open.reduce((a, x) => a + x.amount, 0))}>
      {HOME.missedLine}
      {!shown && <Button look="quiet" small onClick={() => onFill(oldest.n)}>{HOME.dropOld(c, oldest)}</Button>}
      <Button look="quiet" small onClick={() => onOpen({ type: 'move' })}>{MOVE.title}</Button>
      {endDate(c) < today && <Button look="quiet" small onClick={onFinish}>{HOME.finishWith(total(c))}</Button>}
    </Note>
  )
}

const Mark = ({ n, cross, fresh }) => <svg className={`mark ${fresh ? 'is-fresh' : ''}`} viewBox="0 0 40 40" aria-hidden="true"><path d={(cross ? CROSS : SHADE)[n % 3]} /></svg>

const PAGE = 30
function Tracker({ c, today, coin, onFill, onOpen }) {
  const done = filled(c)
  const fresh = coin > 0 && c.entries.at(-1)?.n // only the newest mark is drawn as you watch
  const next = target(c, today)
  const late = new Set(missed(c, today).map((x) => x.n))
  const paged = c.circles.length > 100
  const [page, setPage] = useState(null)
  const at = page ?? (paged && next ? Math.floor((next.n - 1) / PAGE) : 0)
  const cells = paged ? c.circles.slice(at * PAGE, (at + 1) * PAGE) : c.circles
  const unit = unitOf(c)
  const board = c.kind === 'board'

  const describe = (x) => HOME.cell(board ? `${unit} ${x.n}` : `${unit} ${x.n}, ${peso(x.amount)}`, done.has(x.n), dueOf(c, x))
  const state = (x) => (done.has(x.n) ? 'is-done' : x.n === next?.n ? 'is-today' : late.has(x.n) ? 'is-missed' : '')

  return (
    <section className="ip-stack" aria-label={HOME.drops}>
      <div className="ip-split">
        <h2 className="ip-title2">{HOME.count(done.size, c.circles.length)}</h2>
        <span className="ip-of">{c.kind === 'bill' ? HOME.each(c.amount) : board ? HOME.board : HOW_OFTEN[c.freq]}</span>
      </div>
      {paged && (
        <div className="pager">
          <Button look="quiet" className="ip-btn--icon" aria-label={HOME.back} disabled={at === 0} onClick={() => setPage(at - 1)}><Icon name="back" /></Button>
          <span aria-live="polite">{HOME.page(unit, cells[0].n, cells.at(-1).n)}</span>
          <Button look="quiet" className="ip-btn--icon" aria-label={HOME.forward} disabled={(at + 1) * PAGE >= c.circles.length} onClick={() => setPage(at + 1)}><Icon name="next" /></Button>
        </div>
      )}
      <ul className={`bilog ${board ? 'bilog--board' : ''}`}>
        {cells.map((x) => (
          <li key={x.n}>
            <button type="button" className={state(x)} aria-label={describe(x)}
              onClick={() => (done.has(x.n) ? onOpen({ type: 'entry', id: c.entries.find((e) => e.type === 'drop' && e.n === x.n).id }) : onFill(x.n))}>
              {x.n}{done.has(x.n) && <Mark n={x.n} cross={board} fresh={x.n === fresh} />}
            </button>
          </li>
        ))}
      </ul>
      <p className="ip-note">{HOME.hint}</p>
    </section>
  )
}

// Full: first the closed alkansya, then the moment everyone waits for.
function Full({ c, onFinish, onOpen }) {
  const [opened, setOpened] = useState(false)
  const title = useRef(null)
  useEffect(() => { if (opened) { title.current.focus({ preventScroll: true }); scrollTo(0, 0) } }, [opened])
  return (
    <main className="screen">
      <section className="ip-state">
        <img className={opened ? 'bukas' : 'siksik'} src={(opened ? OPEN : WHOLE)[c.kind]} alt={opened ? FULL.openAlt : FULL.closedAlt} />
        <h1 className="ip-title ip-title--xl" ref={title} tabIndex={-1}>{opened ? FULL.title2 : FULL.title}</h1>
        <span className="ip-amt ip-amt--xl">{peso(total(c))}</span>
        {opened
          ? <><p>{FULL.line2(c)}</p><p>{FULL.warn(c.name)}</p><Button wide onClick={onFinish}>{FULL.finish}</Button></>
          : <><p>{FULL.line(c.name)}{openCount(c) > 0 && ` ${FULL.open}`}</p><Button wide onClick={() => setOpened(true)}>{KINDS[c.kind].open}</Button></>}
        <Button look="quiet" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button>
      </section>
    </main>
  )
}
