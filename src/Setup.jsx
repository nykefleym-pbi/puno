import { useState } from 'react'
import { dueOf, endDate, makeChallenge, mayPetsa } from './money.js'
import { fullDay, peso, readAmount } from './format.js'
import { HOW_OFTEN, KINDS, PICK, SETUP } from './words.js'
import { BILLS, TOP, mayPapel } from './art.js'
import { Back, Bills, Button, Choice, Coins, Field, Lila } from './ui.jsx'
import { Baboy } from './Baboy.jsx'
import { OINK, tunog } from './tunog.js'
import { Alkansya, Amount } from './Home.jsx'

// The six alkansyas, one standing in front of the next.
export const Pick = () => (
  <main className="pila">
    <Back />
    <h1 className="ip-title" tabIndex={-1}>{PICK}</h1>
    <ul>
      {Object.entries(KINDS).map(([kind, k]) => (
        <li key={kind} className={`kulay--${kind} alk--${kind}`}>
          <a href={`#${kind}`}><img src={TOP[kind]} alt="" /><span className="hugis"><b>{k.title}</b>{k.what}</span></a>
        </li>
      ))}
    </ul>
  </main>
)

const ALLOWED = { same: ['daily', 'weekly', 'biweekly', 'monthly'], growing: ['daily', 'weekly', 'biweekly', 'monthly'], board: ['daily', 'weekly'] }
const QUICK = { same: [20, 50, 100, 500], growing: [10, 20, 50, 100], bottle: [500, 1000, 2000, 5000] }
const USUAL = { bill: '50', dates: '100', bottle: '1000' }
const MONTHS = [1, 3, 6, 12]
const QUICK_DAILY = [1, 2, 5, 10] // 365 steps add up fast: ₱1 already makes ₱66,795

export function Setup({ kind, today, onStart }) {
  const [name, setName] = useState('')
  const [often, setOften] = useState(kind === 'same' ? 'daily' : 'weekly')
  const [payday, setPayday] = useState('semi')
  const [months, setMonths] = useState(1)
  const [typed, setText] = useState(null)
  const [order, setOrder] = useState('small')
  const [luck] = useState(() => Array.from({ length: 365 }, Math.random)) // drawn once, so the plan holds still while they type
  const [start, setStart] = useState(today)
  const [taps, setTaps] = useState(0) // every tap on a bill brings the hand and the pig back, also on the same bill

  const freq = kind === 'dates' ? 'daily' : often === 'biweekly' ? payday : often
  const daily365 = kind === 'growing' && often === 'daily'
  const text = typed ?? (daily365 ? '1' : USUAL[kind] ?? '20')
  const amount = readAmount(text)
  const dated = mayPetsa(kind), papelan = mayPapel({ kind }) // papelan: they pick one of the bills, and do not write an amount
  const amountError = kind === 'board' || amount ? null : SETUP.amountError
  const startError = start >= today ? null : SETUP.startError
  const ok = !amountError && !startError
  const plan = ok && makeChallenge({ name: name.trim() || SETUP.noName, kind, freq, amount, order, luck, start, months, goal: amount })
  const quick = QUICK[kind] && <Coins label={SETUP.quick} value={amount} onPick={(v) => setText(String(v))} options={(daily365 ? QUICK_DAILY : QUICK[kind]).map((v) => [v, peso(v)])} />

  return (
    <main className={`setup kulay--${kind}`}>
      <Lila name="sulok" from={2} />
      <form noValidate onSubmit={(e) => { e.preventDefault(); if (ok) onStart(plan) }}>
        <div className="itaas">
          <Back />
          <h1 className="ip-title" tabIndex={-1}>{KINDS[kind].title}</h1>
          <p>{KINDS[kind].whatOf?.(amount) ?? KINDS[kind].what}</p>
        </div>
        <Alkansya key={taps} kind={kind} waiting amount={amount} top={kind === 'bill' && <Baboy bill={amount} />} className={kind === 'bill' ? `saya--${amount}` : ''}>
          <Field label={SETUP.name} placeholder={SETUP.namePlaceholder} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        </Alkansya>
        <div className="form">
          {ALLOWED[kind] && <Choice label={SETUP.often} hint={daily365 ? SETUP.daily365 : SETUP[often][1]} value={often} onPick={setOften} options={ALLOWED[kind].map((v) => [v, SETUP[v][0]])} />}
          {often === 'biweekly' && <Choice label={SETUP.payday} value={payday} onPick={setPayday} options={[['semi', SETUP.semi], ['biweekly', SETUP.every2]]} />}
          {!papelan && kind !== 'board' && <Field peso label={{ same: SETUP.amount, growing: SETUP.least, bottle: SETUP.goal }[kind]} hint={{ growing: SETUP.leastHint, bottle: SETUP.goalHint }[kind]} value={text} onChange={(e) => setText(e.target.value)} error={amountError}>{quick}</Field>}
          {kind === 'growing' && <Choice label={SETUP.order} hint={plan && (order === 'mix' ? SETUP.mixed : SETUP.ends)(plan)} value={order} onPick={setOrder} options={['small', 'big', 'mix'].map((v) => [v, SETUP[v]])} />}
          {papelan && <div><p className="ip-label" aria-hidden="true">{SETUP.bill}</p><Bills label={SETUP.bill} options={BILLS} value={amount} onPick={(v) => { setText(String(v)); setTaps(taps + 1); tunog('papel'); if (kind === 'bill') tunog(OINK[v], 220) }} /></div>}
          {kind === 'dates' && <Choice label={SETUP.months} hint={plan && SETUP.monthsHint(plan.circles.length, amount)} value={months} onPick={setMonths} options={MONTHS.map((n) => [n, SETUP.monthsOf[n]])} />}
          {dated && <Field label={SETUP.start} type="date" min={today} value={start} onChange={(e) => setStart(e.target.value)} error={startError} />}
          {plan && <Plan c={plan} reason={name.trim()} />}
        </div>
        <div className="bayad">
          {plan && <p aria-hidden="true"><Amount n={plan.goal} /><small>{SETUP.sum}</small></p>}
          <Button type="submit" disabled={!ok}>{SETUP.go}</Button>
        </div>
      </form>
    </main>
  )
}

function Plan({ c, reason }) {
  const end = endDate(c)
  return (
    <section className="usapan" aria-label={SETUP.plan} aria-live="polite">
      <h2 className="ip-label">{SETUP.plan}</h2>
      <dl className="facts">
        <dt>{SETUP.full}</dt><dd>{peso(c.goal)}</dd>
        <dt>{SETUP.reason}</dt><dd>{reason || '…'}</dd>
        {end && <><dt>{SETUP.firstDrop}</dt><dd>{fullDay(dueOf(c, c.circles[0]))}</dd></>}
        {end && <><dt>{SETUP.lastDrop}</dt><dd>{fullDay(end)}</dd></>}
        <dt>{SETUP.count}</dt><dd>{end ? SETUP.countOf(c.circles.length, HOW_OFTEN[c.freq]) : { board: SETUP.countBoard, bottle: SETUP.countBottle }[c.kind] ?? SETUP.countBill(c.amount)}</dd>
      </dl>
    </section>
  )
}
