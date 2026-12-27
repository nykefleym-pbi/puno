import { useState } from 'react'
import { addMoney, dueOf, editEntry, endDate, missed, moveDates, removeEntry, total } from './money.js'
import { fullDay, peso, readAmount } from './format.js'
import { ENTRY, LIST, MONEY, MOVE, REMIND, SETUP } from './words.js'
import { googleLink, icsFile, schedule } from './calendar.js'
import { download } from './store.js'
import { PISO } from './art.js'
import { Button, Choice, Coins, Field, Icon, Sheet } from './ui.jsx'

export function Money({ c, today, onChange, onClose }) {
  const [type, setType] = useState('extra')
  const [text, setText] = useState('')
  const [error, setError] = useState(null)
  const amount = readAmount(text)
  const save = () => {
    if (!amount) return setError(SETUP.amountError)
    if (type === 'out' && amount > total(c)) return setError(MONEY.tooMuch(total(c)))
    onChange(addMoney(c, type, amount, today), (type === 'out' ? MONEY.outDone : MONEY.extraDone)(amount))
  }
  const pick = (set) => (v) => { set(v); setError(null) }
  return (
    <Sheet title={MONEY.title} onDone={save} onClose={onClose}>
      <Choice label={MONEY.what} value={type} onPick={pick(setType)} options={[['extra', MONEY.extra], ['out', MONEY.out]]} />
      <Field peso label={MONEY.amount} value={text} onChange={(e) => pick(setText)(e.target.value)} error={error} hint={type === 'extra' ? MONEY.extraHint : MONEY.outHint}>
        <Coins label={SETUP.quick} value={amount} onPick={(v) => pick(setText)(String(v))} options={[20, 50, 100, 500].map((v) => [v, peso(v)])} />
      </Field>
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
      <p><span className="ip-amt ip-amt--lg">{peso(total(c))}</span><br /><span className="ip-of">{LIST.of(total(c), c.goal)}, {LIST.status[c.status]}</span></p>
      <Entries c={c} />
      {c.status === 'stopped' && (busy ? <p className="ip-note">{LIST.busy}</p> : <Button wide onClick={onResume}>{LIST.resume}</Button>)}
      <Button look="danger" wide onClick={onDelete}>{LIST.delete}</Button>
    </Sheet>
  )
}

export function Entries({ c, onPick }) {
  const list = [...c.entries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
  if (!list.length) return <div className="wala"><img src={PISO} alt="" /><p className="kalog">{LIST.empty}</p></div>
  return (
    <ul className="ip-list rows listahan">
      {list.map((e) => {
        const Row = onPick ? 'button' : 'div'
        return (
          <li key={e.id}>
            <Row className="row" type={onPick && 'button'} onClick={onPick && (() => onPick(e.id))}>
              <span className={`ip-tok ${e.type === 'out' ? 'ip-tok--miss' : ''}`}><Icon name={{ drop: 'check', extra: 'plus', out: 'minus' }[e.type]} /></span>
              <span><b>{ENTRY.title(c, e)}</b><small>{fullDay(e.date)}</small></span>
              <span className={`ip-amt ip-amt--row ${e.type === 'out' ? 'ip-amt--out' : 'ip-amt--in'}`}>{e.type === 'out' ? '−' : '+'}{peso(e.amount)}</span>
            </Row>
          </li>
        )
      })}
    </ul>
  )
}
