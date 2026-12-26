import { useState } from 'react'
import { addMoney, dueOf, editEntry, endDate, missed, moveDates, removeEntry, total } from './money.js'
import { fullDay, peso, readAmount, unitOf } from './format.js'
import { googleLink, icsFile, schedule } from './calendar.js'
import { download } from './store.js'
import { Button, Chips, Choice, Field, Icon, Sheet } from './ui.jsx'

const AMOUNT_ERROR = 'Enter ₱1 or more.'

export function Money({ c, today, onChange, onClose }) {
  const [type, setType] = useState('extra')
  const [text, setText] = useState('')
  const [error, setError] = useState(null)
  const amount = readAmount(text)
  const save = () => {
    if (!amount) return setError(AMOUNT_ERROR)
    if (type === 'out' && amount > total(c)) return setError(`Your jar has ${peso(total(c))}.`)
    onChange(addMoney(c, type, amount, today), type === 'out' ? `${peso(amount)} taken out` : `${peso(amount)} extra saved`)
  }
  const pick = (set) => (v) => { set(v); setError(null) }
  return (
    <Sheet title="Add extra or take out" onDone={save} onClose={onClose}>
      <Choice label="What happened?" value={type} onPick={pick(setType)} options={[['extra', 'Extra saved'], ['out', 'Taken out']]} />
      <Field peso label="Amount" value={text} onChange={(e) => pick(setText)(e.target.value)} error={error}
        hint={type === 'extra' ? 'Counts in your total and fills no circle.' : 'Your filled circles stay filled.'}>
        <Chips label="Quick amounts" value={amount} onPick={(v) => pick(setText)(String(v))} options={[20, 50, 100, 500].map((v) => [v, peso(v)])} />
      </Field>
    </Sheet>
  )
}

export const entryTitle = (c, e) => (e.type === 'drop' ? `${unitOf(c)} ${e.n}` : e.type === 'extra' ? 'Extra' : 'Taken out')

export function Entry({ c, id, today, onChange, onClose }) {
  const e = c.entries.find((x) => x.id === id)
  const [text, setText] = useState(String(e.amount))
  const [date, setDate] = useState(e.date)
  const [error, setError] = useState(null)
  const amount = readAmount(text)
  const attempt = (change, message) => {
    try { onChange(change(), message) } catch (problem) { setError(problem.message) }
  }
  const save = () => {
    if (!amount) return setError(AMOUNT_ERROR)
    if (!date || date > today) return setError('Pick today or an earlier date.')
    attempt(() => editEntry(c, id, { amount, date }), 'Entry changed')
  }
  return (
    <Sheet title={entryTitle(c, e)} onDone={save} onClose={onClose}>
      <Field peso label="Amount" value={text} onChange={(x) => { setText(x.target.value); setError(null) }} error={error} />
      <Field label="Date" type="date" max={today} value={date} onChange={(x) => { setDate(x.target.value); setError(null) }} />
      <Button look="danger" wide onClick={() => attempt(() => removeEntry(c, id), e.type === 'drop' ? `${entryTitle(c, e)} is open again` : 'Entry removed')}>
        {e.type === 'drop' ? 'Not saved after all' : 'Remove this entry'}
      </Button>
    </Sheet>
  )
}

export function Move({ c, today, onChange, onClose }) {
  const [oldest] = missed(c, today)
  const moved = moveDates(c, today)
  const unit = unitOf(c).toLowerCase()
  return (
    <Sheet title="Move my dates" done="Move" onDone={() => onChange(moved, 'Dates moved')} onClose={onClose}>
      <p>{unitOf(c)} {oldest.n}, {peso(oldest.amount)}, becomes due on <b>{fullDay(dueOf(moved, moved.circles[oldest.n - 1]))}</b>. The rest line up after it.</p>
      <p>Your last {unit} is now <b>{fullDay(endDate(moved))}</b>. The goal stays {peso(c.goal)}.</p>
    </Sheet>
  )
}

const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent)
export function Reminder({ c, today, time, onTime, onClose }) {
  const ready = schedule(c, today)
  const url = location.origin
  const file = () => download('puno-reminder.ics', 'text/calendar', icsFile(c, today, time, url))
  const google = ready && <a className={`ip-btn ip-btn--wide ${isApple ? 'ip-btn--second' : ''}`} href={googleLink(c, today, time, url)} target="_blank" rel="noreferrer">Add to Google Calendar</a>
  const other = ready && <Button wide look={isApple ? undefined : 'second'} onClick={file}>{isApple ? 'Add to my calendar' : 'Use another calendar app'}</Button>
  return (
    <Sheet title="Reminder" onClose={onClose}>
      {ready ? <>
        <p>Your phone’s calendar will remind you to save for {c.name}, starting {fullDay(ready.first)}.</p>
        <Field label="What time?" type="time" required value={time} onChange={(e) => e.target.value && onTime(e.target.value)} />
        {isApple ? <>{other}{google}</> : <>{google}{other}</>}
        <p className="ip-note">Google Calendar uses your own alert setting, often 30 minutes before. You can change it on the event before you save it.</p>
      </> : <p>Move your dates first, so there’s a next date to remind you of.</p>}
    </Sheet>
  )
}

export function Earlier({ c, busy, onResume, onDelete, onClose }) {
  return (
    <Sheet title={c.name} onClose={onClose}>
      <p><span className="ip-amt ip-amt--lg">{peso(total(c))}</span><br /><span className="ip-of">of {peso(c.goal)}, {c.status}</span></p>
      <Entries c={c} />
      {c.status === 'stopped' && (busy ? <p className="ip-note">To go on with this one, stop your current challenge first.</p> : <Button wide onClick={onResume}>Go on with this challenge</Button>)}
      <Button look="danger" wide onClick={onDelete}>Delete challenge</Button>
    </Sheet>
  )
}

export function Entries({ c, onPick }) {
  const list = [...c.entries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
  if (!list.length) return <p className="ip-of">Nothing saved yet.</p>
  return (
    <ul className="ip-list rows">
      {list.map((e) => {
        const Row = onPick ? 'button' : 'div'
        return (
          <li key={e.id}>
            <Row className="row" type={onPick && 'button'} onClick={onPick && (() => onPick(e.id))}>
              <span className={`ip-tok ${e.type === 'out' ? 'ip-tok--miss' : ''}`}><Icon name={{ drop: 'check', extra: 'plus', out: 'minus' }[e.type]} /></span>
              <span><b>{entryTitle(c, e)}</b><small>{fullDay(e.date)}</small></span>
              <span className={`ip-amt ip-amt--row ${e.type === 'out' ? 'ip-amt--out' : 'ip-amt--in'}`}>{e.type === 'out' ? '−' : '+'}{peso(e.amount)}</span>
            </Row>
          </li>
        )
      })}
    </ul>
  )
}
