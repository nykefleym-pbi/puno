import { Fragment, useRef, useState } from 'react'
import { addMoney, amend, dueOf, endDate, missed, moveDates, nahulog, total } from './money.js'
import { fullDay, ikli, kay, money, month, nameOf, now, onLoose, peso, readAmount } from './format.js'
import { COMMON, ENTRY, HOME, HOW_OFTEN, LANGUAGES, LIPAT, LIST, MONEY, MOVE, PAANO, REMIND, SETUP, UNLIMITED, WIKA, kuwit, wika } from './wika.js'
import { PERA, numero, peraOf } from './pera.js'
import { tapos } from './sabi.js'
import { googleLink, icsFile, schedule } from './calendar.js'
import { download } from './store.js'
import { mayPapel, papel } from './art.js'
import { tunog } from './tunog.js'
import { Button, Choice, Coins, Field, Icon, Sheet } from './ui.jsx'
import { Amount } from './Home.jsx'
import { pagesOf } from './pahina.js'

// What the extra money was meant for: a list, and its last line turns it into a field to write in.
function Galing({ value, onPick }) {
  const [other, setOther] = useState(!!value && !MONEY.skipped.includes(value))
  const turn = (on) => { setOther(on); onPick('') }
  if (!other) return <Field label={MONEY.from} value={value} onChange={(e) => (e.target.value === MONEY.other ? turn(true) : onPick(e.target.value))} options={[['', MONEY.choose], ...MONEY.skipped, MONEY.other]} />
  return <Field label={MONEY.from} autoFocus placeholder={MONEY.otherHint} maxLength={40} value={value} onChange={(e) => onPick(e.target.value)}
    end={<Button look="quiet" className="ip-btn--icon" aria-label={MONEY.otherBack} onClick={() => turn(false)}><Icon name="next" /></Button>} />
}

export function Money({ c, today, onChange, onClose }) {
  const [type, setType] = useState('extra')
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState(null)
  const amount = readAmount(text)
  const save = () => {
    const why = note.trim()
    if (!amount) return setError(SETUP.amountError)
    if (type === 'out' && amount > total(c)) return setError(MONEY.tooMuch(total(c)))
    if (type === 'out') onChange(addMoney(c, type, amount, today, '', now()), MONEY.outDone(amount))
    else onChange(addMoney(c, type, amount, today, why, now()), MONEY.extraDone(amount, why))
  }
  const pick = (set) => (v) => { set(v); setError(null) }
  return (
    <Sheet title={MONEY.title} onDone={save} onClose={onClose}>
      <Choice quiet label={MONEY.what} value={type} onPick={pick(setType)} options={[['extra', MONEY.extra], ['out', MONEY.out]]} />
      <Field peso label={MONEY.amount} value={text} onChange={(e) => pick(setText)(e.target.value)} error={error} hint={type === 'extra' ? MONEY.extraHint : MONEY.outHint}>
        <Coins label={SETUP.quick} value={amount} onPick={(v) => pick(setText)(String(v))} options={money().quick.same} />
      </Field>
      {type === 'extra' && <Galing value={note} onPick={setNote} />}
    </Sheet>
  )
}

// For the bottle: how many of each coin goes in. A tap on a coin adds one, and many can be written at once.
const MANY = 999
export function Barya({ onDrop, onClose }) {
  const [ilan, setIlan] = useState({})
  const [error, setError] = useState(null)
  const { coins } = money()
  const sum = coins.reduce((a, v) => a + Math.round(v * 100) * (ilan[v] ?? 0), 0) / 100
  const set = (v, n) => { setIlan({ ...ilan, [v]: Math.min(MANY, Math.max(0, n)) }); setError(null) }
  return (
    <Sheet title={MONEY.coins} done={sum ? HOME.drop(sum) : MONEY.drop} onDone={() => (sum ? onDrop(sum) : setError(MONEY.noCoins))} onClose={onClose}>
      <p>{MONEY.coinsLine}</p>
      <ul className="bilangan">
        {coins.map((v, i) => (
          <li key={v}>
            <button type="button" className={`coin-pick mukha-${(i % 4) + 1}`} data-tunog="barya" aria-label={MONEY.coin(v)} onClick={() => set(v, (ilan[v] ?? 0) + 1)}><b>{onLoose(v)}</b></button>
            <input type="text" inputMode="numeric" autoComplete="off" aria-label={MONEY.many(v)} placeholder="0" value={ilan[v] || ''} onChange={(e) => set(v, Number(e.target.value.replace(/\D/g, '')))} />
            <Button look="quiet" className="ip-btn--icon" disabled={!ilan[v]} aria-label={MONEY.less(v)} onClick={() => set(v, ilan[v] - 1)}>−</Button>
          </li>
        ))}
      </ul>
      {error && <p className="mali" role="alert">{error}</p>}
    </Sheet>
  )
}

// One record. A numbered hulog is always worth what the plan says, so only its day and time can change.
export function Entry({ c, id, today, onChange, onDelete, onClose }) {
  const e = c.entries.find((x) => x.id === id)
  const [date, setDate] = useState(e.date)
  const [time, setTime] = useState(e.time ?? '')
  const [text, setText] = useState(String(e.amount))
  const [note, setNote] = useState(e.note ?? '')
  const [error, setError] = useState(null)
  const numbered = !!(e.n || e.was)
  const wrong = !date || date > today
  const save = () => {
    const amount = numbered ? e.amount : readAmount(text)
    if (wrong) return
    if (!amount) return setError(SETUP.amountError)
    try { onChange(amend(c, id, { date, time: time || undefined, amount, note: note.trim() || undefined }), ENTRY.changed) } catch (problem) { setError(problem.message) }
  }
  return (
    <Sheet title={ENTRY.title(c, e)} onDone={save} onClose={onClose}>
      {numbered ? <Amount n={e.amount} /> : <Field peso label={MONEY.amount} value={text} onChange={(x) => { setText(x.target.value); setError(null) }} error={error} />}
      {!numbered && e.type === 'extra' && <Galing value={note} onPick={setNote} />}
      <div className="kailan">
        <Field label={ENTRY.date} type="date" max={today} value={date} onChange={(x) => setDate(x.target.value)} error={wrong && ENTRY.dateError} />
        <Field label={ENTRY.time} type="time" value={time} onChange={(x) => setTime(x.target.value)} />
      </div>
      <Button look="danger" wide onClick={onDelete}>{ENTRY.delete}</Button>
    </Sheet>
  )
}

// The alkansyas to choose from, each in its own color.
export const Mga = ({ list, now, onPick }) => (
  <ul className="dati">
    {list.map((c) => (
      <li key={c.id}>
        <button type="button" className={`banda hugis kulay--${c.kind}`} aria-current={c.id === now || undefined} onClick={() => onPick(c.id)}>
          <b>{c.name}</b><small>{kay(c, () => LIST.of(total(c), c.goal))}{c.id === now ? kuwit() + LIPAT.now : c.status !== 'active' && kuwit() + LIST.status[c.status]}</small>
        </button>
      </li>
    ))}
  </ul>
)

// full: no room for another, so adding one leads to Unlimited where it is sold
export const Lipat = ({ list, now, full, onUnlimited, onPick, onOld, onClose }) => (
  <Sheet title={LIPAT.title} onClose={onClose}>
    <Mga list={list} now={now} onPick={onPick} />
    {!full ? <div className="mga-btn">
      <a className="ip-btn ip-btn--wide" href="#pick" onClick={onClose}>{LIPAT.add}</a>
      {onOld && <Button look="second" wide onClick={onOld}>{LIPAT.old}</Button>}
    </div> : onUnlimited ? <Button wide onClick={onUnlimited}>{LIPAT.add}</Button> : <p className="ip-note">{LIPAT.full}</p>}
  </Sheet>
)

export const Paano = ({ c, many, onClose }) => (
  <Sheet title={PAANO.title} onClose={onClose}>
    <ul className="paano">
      {PAANO.steps(c, pagesOf(c).length > 1, many).map(([icon, title, text]) => <li key={title}><span className="tile"><Icon name={icon} /></span><span><b>{title}</b>{text}</span></li>)}
    </ul>
    <p className="ip-note"><b>{HOME.count(nahulog(c), c.circles.length)}</b>{kuwit()}{mayPapel(c) ? HOME.each(c.amount) : { board: HOME.board, bottle: HOME.bottle }[c.kind] ?? HOW_OFTEN[c.freq]}{COMMON.dot}</p>
  </Sheet>
)

// Both show at once, behind the sheet. The currency is only for alkansyas that are still to come, and the note says so.
export const Wika = ({ settings, onSet, onClose }) => (
  <Sheet title={WIKA.title} onClose={onClose}>
    <Field label={WIKA.wika} value={wika()} onChange={(e) => onSet({ wika: e.target.value })} options={Object.entries(LANGUAGES).map(([code, { name }]) => [code, name])} />
    <Field label={WIKA.pera} value={peraOf(settings).code} onChange={(e) => onSet({ pera: e.target.value })} hint={WIKA.note}
      options={Object.values(PERA).map(({ code, sign }) => [code, `${sign.trim() === code ? code : `${sign} ${code}`}, ${nameOf(code)}`])} />
  </Sheet>
)

export function Move({ c, today, onChange, onClose }) {
  const [oldest] = missed(c, today)
  const moved = moveDates(c, today)
  const on = (date) => { const text = fullDay(date); return <><b>{text}</b>{tapos(text, COMMON.dot).slice(text.length)}</> }
  return (
    <Sheet title={MOVE.title} done={MOVE.act} onDone={() => onChange(moved, MOVE.done)} onClose={onClose}>
      <p>{MOVE.first(c, oldest)} {on(dueOf(moved, moved.circles[oldest.n - 1]))} {MOVE.rest}</p>
      <p>{MOVE.last} {on(endDate(moved))} {MOVE.goal(c.goal)}</p>
    </Sheet>
  )
}

// The app cannot see the calendar, so it asks. must: every running alkansya needs a reminder, and this one has none yet.
const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent)
export function Reminder({ c, today, time: usual, must, onSet, onClose }) {
  const [time, setTime] = useState(c.paalala ?? usual)
  const [sent, setSent] = useState(false) // they went to the calendar, and should be back by now
  const ready = schedule(c, today)
  const url = location.origin
  const file = () => { download('puno-paalala.ics', 'text/calendar', icsFile(c, today, time, url)); setSent(true) }
  const look = (main) => `ip-btn ip-btn--wide ${main && !sent ? '' : 'ip-btn--second'}`
  const google = ready && <a key="google" className={look(!isApple)} href={googleLink(c, today, time, url)} target="_blank" rel="noreferrer" onClick={() => setSent(true)}>{REMIND.google}</a>
  const other = ready && <button key="other" type="button" className={look(isApple)} onClick={file}>{isApple ? REMIND.mine : REMIND.other}</button>
  return (
    <Sheet title={sent ? REMIND.ask : REMIND.title} must={must} onClose={onClose}>
      {!ready ? <p>{REMIND.moveFirst}</p> : <>
        <p>{sent ? REMIND.askText : REMIND.line(c, ready.first)}</p>
        {sent
          ? <Button wide onClick={() => onSet(time)}>{REMIND.yes}</Button>
          : <Field label={REMIND.time} type="time" required value={time} onChange={(e) => e.target.value && setTime(e.target.value)} />}
        <div className="mga-btn">
          {isApple ? [other, google] : [google, other]}
          {must && !sent && c.entries.length > 0 && <Button look="quiet" wide onClick={() => onSet(time)}>{REMIND.have}</Button>}
        </div>
        {!sent && <p className="ip-note">{REMIND.note}</p>}
      </>}
    </Sheet>
  )
}

export function Earlier({ c, busy, onUnlimited, onResume, onDelete, onClose }) {
  return (
    <Sheet title={c.name} onClose={onClose}>
      <div><Amount n={total(c)} c={c} /><p>{kay(c, () => LIST.of(total(c), c.goal))}{kuwit()}{LIST.status[c.status]}</p></div>
      <Entries c={c} />
      {c.status === 'stopped' && (busy ? <><p className="ip-note">{LIST.busy}</p>{onUnlimited && <Button wide onClick={onUnlimited}>{UNLIMITED.title}</Button>}</> : <Button wide onClick={onResume}>{LIST.resume}</Button>)}
      <Button look="danger" wide onClick={onDelete}>{LIST.delete}</Button>
    </Sheet>
  )
}

// Money that went in, by month, newest month first.
export const byMonth = (c) => {
  const months = new Map()
  for (const e of [...c.entries].sort((a, b) => b.date.localeCompare(a.date) || (b.time ?? '').localeCompare(a.time ?? '') || b.id - a.id)) {
    const key = e.date.slice(0, 7)
    if (!months.has(key)) months.set(key, [])
    months.get(key).push(e)
  }
  return [...months]
}

// A record that a finger can pull aside: to the left to change it, to the right to delete it. A tap opens it, and has both.
const PULL = 72 // how far, in pixels
function Hila({ onLeft, onRight, children }) {
  const front = useRef(null), from = useRef(null), pulled = useRef(false)
  const move = (e) => {
    const f = from.current
    if (!f) return
    const x = e.clientX - f.x
    if (!f.on && (Math.abs(x) < 10 || Math.abs(x) < Math.abs(e.clientY - f.y))) return
    if (!f.on) { f.on = true; e.currentTarget.setPointerCapture?.(e.pointerId) }
    f.far = x
    front.current.style.cssText = `translate: ${x}px; transition: none`
  }
  const end = (e) => {
    const f = from.current
    from.current = null
    if (!f?.on) return
    front.current.style.cssText = ''
    pulled.current = true // the click that comes with letting go is not a tap
    setTimeout(() => { pulled.current = false })
    if (e.type === 'pointerup' && Math.abs(f.far) >= PULL) { tunog('papel'); (f.far < 0 ? onLeft : onRight)() }
  }
  return (
    <li className="hila" onPointerDown={(e) => { from.current = { x: e.clientX, y: e.clientY } }} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
      onClickCapture={(e) => { if (pulled.current) { e.preventDefault(); e.stopPropagation() } }}>
      <span className="hila__likod" aria-hidden="true"><span><Icon name="bura" />{ENTRY.delete}</span><span>{ENTRY.change}<Icon name="lapis" /></span></span>
      <div className="hila__harap" ref={front}>{children}</div>
    </li>
  )
}

const mukha = (c, n) => (c.kind === 'dates' ? Number(dueOf(c, c.circles.find((x) => x.n === n)).slice(8)) : ikli(numero(c, n))) // what is written on its coin or bill
export function Entries({ c, onPick, onDelete }) {
  const Row = onPick ? 'button' : 'div', Item = onPick ? Hila : 'li'
  if (!c.entries.length) return <p className="wala">{LIST.empty}</p>
  return kay(c, () => byMonth(c).map(([key, list]) => (
    <Fragment key={key}>
      <h3 className="buwan">{month(key)}</h3>
      <ul className="listahan">
        {list.map((e) => (
          <Item key={e.id} {...(onPick && { onLeft: () => onPick(e.id), onRight: () => onDelete(e.id) })}>
            <Row className="row" type={onPick && 'button'} onClick={onPick && (() => onPick(e.id))}>
              <span className={`barya ${e.type === 'out' ? 'barya--wala' : mayPapel(c) ? `barya--papel ${papel(c.amount)}` : ''}`} aria-hidden="true">{e.n || e.was ? mukha(c, e.n ?? e.was) : e.type === 'out' ? '−' : '+'}</span>
              <span><b>{ENTRY.title(c, e)}</b><small>{ENTRY.when(e)}</small></span>
              <span dir="ltr" className={`tala ${e.type === 'out' ? 'tala--out' : ''}`}>{e.type === 'out' ? '−' : '+'}{peso(e.amount)}</span>
            </Row>
          </Item>
        ))}
      </ul>
    </Fragment>
  )))
}
