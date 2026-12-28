import { Fragment, useState } from 'react'
import { addMoney, dueOf, editEntry, endDate, missed, moveDates, removeEntry, total } from './money.js'
import { day, fullDay, month, peso, readAmount } from './format.js'
import { ENTRY, LIST, MONEY, MOVE, REMIND, SETUP } from './words.js'
import { googleLink, icsFile, schedule } from './calendar.js'
import { download } from './store.js'
import { papel } from './art.js'
import { Button, Choice, Coins, Field, Sheet } from './ui.jsx'
import { Amount } from './Home.jsx'

export function Money({ c, today, onChange, onClose }) {
  const [type, setType] = useState('extra')
  const [text, setText] = useState('')
  const [note, setNote] = useState(null)
  const [error, setError] = useState(null)
  const amount = readAmount(text)
  const save = () => {
    if (!amount) return setError(SETUP.amountError)
    if (type === 'out' && amount > total(c)) return setError(MONEY.tooMuch(total(c)))
    if (type === 'out') onChange(addMoney(c, type, amount, today), MONEY.outDone(amount))
    else onChange(addMoney(c, type, amount, today, note), MONEY.extraDone(amount, note))
  }
  const pick = (set) => (v) => { set(v); setError(null) }
  return (
    <Sheet title={MONEY.title} onDone={save} onClose={onClose}>
      <Choice label={MONEY.what} value={type} onPick={pick(setType)} options={[['extra', MONEY.extra], ['out', MONEY.out]]} />
      <Field peso label={MONEY.amount} value={text} onChange={(e) => pick(setText)(e.target.value)} error={error} hint={type === 'extra' ? MONEY.extraHint : MONEY.outHint}>
        <Coins label={SETUP.quick} value={amount} onPick={(v) => pick(setText)(String(v))} options={[20, 50, 100, 500].map((v) => [v, peso(v)])} />
      </Field>
      {type === 'extra' && <div>
        <p className="ip-label" aria-hidden="true">{MONEY.from}</p>
        <div className="tipid" role="group" aria-label={MONEY.from}>
          {MONEY.skipped.map((v) => <button key={v} type="button" aria-pressed={v === note} onClick={() => setNote(v === note ? null : v)}>{v}</button>)}
        </div>
      </div>}
    </Sheet>
  )
}

export function Entry({ c, id, today, onChange, onClose }) {
  const e = c.entries.find((x) => x.id === id)
  const [text, setText] = useState(String(e.amount))
  const [date, setDate] = useState(e.date)
  const [error, setError] = useState(null)
  const amount = readAmount(text)
  const title = ENTRY.title(c, e)
  const attempt = (change, message) => {
    try { onChange(change(), message) } catch (problem) { setError(problem.message) }
  }
  const save = () => {
    if (!amount) return setError(SETUP.amountError)
    if (!date || date > today) return setError(ENTRY.dateError)
    attempt(() => editEntry(c, id, { amount, date }), ENTRY.changed)
  }
  return (
    <Sheet title={title} onDone={save} onClose={onClose}>
      <Field peso label={ENTRY.amount} value={text} onChange={(x) => { setText(x.target.value); setError(null) }} error={error} />
      <Field label={ENTRY.date} type="date" max={today} value={date} onChange={(x) => { setDate(x.target.value); setError(null) }} />
      <Button look="danger" wide onClick={() => attempt(() => removeEntry(c, id), e.type === 'drop' ? ENTRY.reopened(title) : ENTRY.removed)}>
        {e.type === 'drop' ? ENTRY.undrop : ENTRY.remove}
      </Button>
    </Sheet>
  )
}

export function Move({ c, today, onChange, onClose }) {
  const [oldest] = missed(c, today)
  const moved = moveDates(c, today)
  return (
    <Sheet title={MOVE.title} done={MOVE.act} onDone={() => onChange(moved, MOVE.done)} onClose={onClose}>
      <p>{MOVE.first(c, oldest)} <b>{fullDay(dueOf(moved, moved.circles[oldest.n - 1]))}</b>. {MOVE.rest}</p>
      <p>{MOVE.last} <b>{fullDay(endDate(moved))}</b>. {MOVE.goal(c.goal)}</p>
    </Sheet>
  )
}

const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent)
export function Reminder({ c, today, time, onTime, onClose }) {
  const ready = schedule(c, today)
  const url = location.origin
  const file = () => download('puno-paalala.ics', 'text/calendar', icsFile(c, today, time, url))
  const google = ready && <a className={`ip-btn ip-btn--wide ${isApple ? 'ip-btn--second' : ''}`} href={googleLink(c, today, time, url)} target="_blank" rel="noreferrer">{REMIND.google}</a>
  const other = ready && <Button wide look={isApple ? undefined : 'second'} onClick={file}>{isApple ? REMIND.mine : REMIND.other}</Button>
  return (
    <Sheet title={REMIND.title} onClose={onClose}>
      {ready ? <>
        <p>{REMIND.line(c, ready.first)}</p>
        <Field label={REMIND.time} type="time" required value={time} onChange={(e) => e.target.value && onTime(e.target.value)} />
        {isApple ? <>{other}{google}</> : <>{google}{other}</>}
        <p className="ip-note">{REMIND.note}</p>
      </> : <p>{REMIND.moveFirst}</p>}
    </Sheet>
  )
}

export function Earlier({ c, busy, onResume, onDelete, onClose }) {
  return (
    <Sheet title={c.name} onClose={onClose}>
      <div><Amount n={total(c)} /><p>{LIST.of(total(c), c.goal)}, {LIST.status[c.status]}</p></div>
      <Entries c={c} />
      {c.status === 'stopped' && (busy ? <p className="ip-note">{LIST.busy}</p> : <Button wide onClick={onResume}>{LIST.resume}</Button>)}
      <Button look="danger" wide onClick={onDelete}>{LIST.delete}</Button>
    </Sheet>
  )
}

// Money that went in, by month, newest month first.
export const byMonth = (c) => {
  const months = new Map()
  for (const e of [...c.entries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)) {
    const key = e.date.slice(0, 7)
    if (!months.has(key)) months.set(key, [])
    months.get(key).push(e)
  }
  return [...months]
}

export function Entries({ c, onPick }) {
  const Row = onPick ? 'button' : 'div'
  if (!c.entries.length) return <p className="wala">{LIST.empty}</p>
  return byMonth(c).map(([key, list]) => (
    <Fragment key={key}>
      <h3 className="buwan">{month(key)}</h3>
      <ul className="listahan">
        {list.map((e) => (
          <li key={e.id}>
            <Row className="row" type={onPick && 'button'} onClick={onPick && (() => onPick(e.id))}>
              <span className={`barya ${e.type === 'out' ? 'barya--wala' : c.kind === 'bill' ? `barya--papel ${papel(c.amount)}` : ''}`} aria-hidden="true">{e.type === 'drop' ? e.n : e.type === 'out' ? '−' : '+'}</span>
              <span><b>{ENTRY.title(c, e)}</b><small>{day(e.date)}</small></span>
              <span className={`tala ${e.type === 'out' ? 'tala--out' : ''}`}>{e.type === 'out' ? '−' : '+'}{peso(e.amount)}</span>
            </Row>
          </li>
        ))}
      </ul>
    </Fragment>
  ))
}
