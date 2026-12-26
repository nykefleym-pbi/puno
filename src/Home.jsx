import { useState } from 'react'
import { dueOf, endDate, filled, isFull, missed, openCount, target, total } from './money.js'
import { HOW_OFTEN, day, fullDay, peso, plural, unitOf } from './format.js'
import { Button, Icon, Message } from './ui.jsx'
import jar0 from './design/pics/jar_0.webp'
import jar5 from './design/pics/jar_5.webp'
import jar25 from './design/pics/jar_25.webp'
import jar50 from './design/pics/jar_50.webp'
import jar75 from './design/pics/jar_75.webp'
import lola from './design/pics/goal_reached.webp'

export function Home({ c, today, tips, onFill, onOpen, onFinish, coin }) {
  if (isFull(c)) return <Finished c={c} onFinish={onFinish} onOpen={onOpen} />

  const saved = total(c)
  const percent = Math.min(100, (saved / c.goal) * 100)
  const jar = !saved ? jar0 : [jar5, jar25, jar50, jar75][Math.min(3, Math.round(percent / 25))] // the first coin shows at once
  return (
    <main className="screen">
      <h1 className="ip-title" tabIndex={-1}>{c.name}</h1>
      <section className="ip-state jar" aria-label="Your jar">
        <div className="jar__pic">
          <img className="ip-jar" src={jar} alt="" />
          {coin > 0 && <i key={coin} className="coin jar__coin" />}
        </div>
        <span className="ip-amt ip-amt--xl">{peso(saved)}</span>
        <span className="ip-of">of {peso(c.goal)}, {peso(c.goal - saved)} to go</span>
      </section>
      <div className={`ip-bar ${percent === 100 ? 'is-full' : ''}`} role="progressbar" aria-label="Saved so far" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(percent)}>
        {saved > 0 && <span style={{ '--v': percent }} />}
      </div>
      <Now c={c} today={today} onFill={onFill} onFinish={onFinish} />
      <Missed c={c} today={today} onFill={onFill} onOpen={onOpen} />
      {tips}
      <Button look="second" wide onClick={() => onOpen({ type: 'money' })}>Add extra or take out</Button>
      <Tracker c={c} today={today} onFill={onFill} onOpen={onOpen} />
    </main>
  )
}

// The one blue card: what to do now.
function Now({ c, today, onFill, onFinish }) {
  if (c.kind === 'board') {
    const picks = c.entries.filter((e) => e.type === 'drop' && e.date === today)
    return (
      <section className="ip-card ip-card--blue">
        <h2 className="ip-title2">{picks.length ? `Saved today: ${picks.map((e) => peso(e.amount)).join(', ')}` : 'Pick any open number'}</h2>
        <p>{picks.length ? 'You can pick another number any time.' : 'Put that many pesos away, then tap the number on the board.'}</p>
      </section>
    )
  }
  const next = target(c, today)
  if (!next) {
    return (
      <section className="ip-card ip-card--blue">
        <h2 className="ip-title2">Every drop is in</h2>
        <p>You took some money out, so the jar isn’t full yet. Add extra to fill it, or finish here.</p>
        <Button wide onClick={onFinish}>Finish with {peso(total(c))}</Button>
      </section>
    )
  }
  const due = dueOf(c, next)
  const over = due && endDate(c) < today
  const when = !due ? `Got a ${peso(next.amount)} bill? Hide it` : due === today ? 'Due today' : due > today ? `Next: ${day(due)}` : `Open since ${day(due)}`
  return (
    <section className="ip-card ip-card--blue">
      <div className="ip-split"><h2 className="ip-title2">{when}</h2><span className="ip-of">{unitOf(c)} {next.n}</span></div>
      <span className="ip-amt ip-amt--lg">{peso(next.amount)}</span>
      <Button wide onClick={() => onFill(next.n)}>Mark as saved</Button>
      {over && <button type="button" className="ip-btn ghost" onClick={onFinish}>Finish with {peso(total(c))}</button>}
    </section>
  )
}

function Missed({ c, today, onFill, onOpen }) {
  const open = missed(c, today)
  if (!open.length) return null
  const [oldest] = open
  const shown = target(c, today).n === oldest.n // the blue card already offers this one
  return (
    <Message kind="missed" icon="clock" title={`${open.length} open, ${peso(open.reduce((a, x) => a + x.amount, 0))}`}>
      You can still save it, any day. Nothing starts over.
      {!shown && <Button look="quiet" small onClick={() => onFill(oldest.n)}>Mark {unitOf(c).toLowerCase()} {oldest.n} as saved, {peso(oldest.amount)}</Button>}
      <Button look="quiet" small onClick={() => onOpen({ type: 'move' })}>Move my dates</Button>
    </Message>
  )
}

const PAGE = 30
function Tracker({ c, today, onFill, onOpen }) {
  const done = filled(c)
  const next = target(c, today)
  const late = new Set(missed(c, today).map((x) => x.n))
  const paged = c.circles.length > 100
  const [page, setPage] = useState(null)
  const at = page ?? (paged && next ? Math.floor((next.n - 1) / PAGE) : 0)
  const cells = paged ? c.circles.slice(at * PAGE, (at + 1) * PAGE) : c.circles
  const unit = unitOf(c)

  const describe = (x) => {
    const due = dueOf(c, x)
    const what = c.kind === 'board' ? `Number ${x.n}` : `${unit} ${x.n}, ${peso(x.amount)}`
    if (done.has(x.n)) return `${what}, saved`
    return `${what}, open${due ? `, due ${day(due)}` : ''}`
  }
  const state = (x) => (done.has(x.n) ? 'is-done' : x.n === next?.n ? 'is-today' : late.has(x.n) ? 'is-missed' : '')

  return (
    <section className="ip-stack" aria-label="Your drops">
      <div className="ip-split">
        <h2 className="ip-title2">{done.size} of {plural(c.circles.length, 'drop')}</h2>
        <span className="ip-of">{c.kind === 'bill' ? `${peso(c.amount)} each` : c.kind === 'board' ? '₱1 to ₱100' : HOW_OFTEN[c.freq]}</span>
      </div>
      {paged && (
        <div className="pager">
          <Button look="quiet" className="ip-btn--icon" aria-label="Earlier drops" disabled={at === 0} onClick={() => setPage(at - 1)}><Icon name="back" /></Button>
          <span aria-live="polite">{unit}s {cells[0].n} to {cells.at(-1).n}</span>
          <Button look="quiet" className="ip-btn--icon" aria-label="Later drops" disabled={(at + 1) * PAGE >= c.circles.length} onClick={() => setPage(at + 1)}><Icon name="next" /></Button>
        </div>
      )}
      <ul className="ip-track ip-track--6">
        {cells.map((x) => (
          <li key={x.n}>
            <button type="button" className={`ip-cell ${state(x)}`} aria-label={describe(x)}
              onClick={() => (done.has(x.n) ? onOpen({ type: 'entry', id: c.entries.find((e) => e.type === 'drop' && e.n === x.n).id }) : onFill(x.n))}>
              {done.has(x.n) ? <Icon name="check" /> : x.n}
            </button>
          </li>
        ))}
      </ul>
      <p className="ip-note">Tap a number once that money is put away. Tap a coin to change it.</p>
    </section>
  )
}

function Finished({ c, onFinish, onOpen }) {
  const left = openCount(c)
  return (
    <main className="screen">
      <section className="ip-state">
        <div className="ip-state__pic"><img src={lola} alt="A grandmother hugging a full jar" /></div>
        <h1 className="ip-title" tabIndex={-1}>Your jar is full</h1>
        <span className="ip-amt ip-amt--xl">{peso(total(c))}</span>
        <p>Saved for {c.name}{left ? `, with ${plural(left, 'drop')} still open` : ''}. You started on {fullDay(c.start)}.</p>
        <Button wide onClick={onFinish}>Finish this challenge</Button>
        <Button look="quiet" onClick={() => onOpen({ type: 'money' })}>Add extra or take out</Button>
      </section>
    </main>
  )
}
