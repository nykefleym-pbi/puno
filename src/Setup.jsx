import { useState } from 'react'
import { dueOf, endDate, heaviest, makeChallenge } from './money.js'
import { fullDay, peso, readAmount } from './format.js'
import { HOW_OFTEN, KINDS, PICK, SETUP, STRETCH, range } from './words.js'
import { TOP } from './art.js'
import { Back, Button, Choice, Coins, Field } from './ui.jsx'
import { Alkansya, Amount } from './Home.jsx'

// The four alkansyas, one standing in front of the next.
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
const QUICK = { same: [20, 50, 100, 500], growing: [10, 20, 50, 100], bill: [20, 50, 100] }
const QUICK_DAILY = [1, 2, 5, 10] // 365 steps add up fast: ₱1 already makes ₱66,795

export function Setup({ kind, today, onStart }) {
  const [name, setName] = useState('')
  const [often, setOften] = useState(kind === 'same' ? 'daily' : 'weekly')
  const [payday, setPayday] = useState('semi')
  const [typed, setText] = useState(null)
  const [order, setOrder] = useState('small')
  const [luck] = useState(() => Array.from({ length: 365 }, Math.random)) // drawn once, so the plan holds still while they type
  const [start, setStart] = useState(today)

  const freq = often === 'biweekly' ? payday : often
  const daily365 = kind === 'growing' && often === 'daily'
  const text = typed ?? (daily365 ? '1' : kind === 'bill' ? '50' : '20')
  const amount = readAmount(text)
  const dated = kind === 'same' || kind === 'growing'
  const amountError = kind === 'board' || amount ? null : SETUP.amountError
  const startError = start >= today ? null : SETUP.startError
  const ok = !amountError && !startError
  const plan = ok && makeChallenge({ name: name.trim() || SETUP.noName, kind, freq, amount, order, luck, start })
  const quick = QUICK[kind] && <Coins label={kind === 'bill' ? SETUP.bill : SETUP.quick} value={amount} onPick={(v) => setText(String(v))} options={(daily365 ? QUICK_DAILY : QUICK[kind]).map((v) => [v, peso(v)])} />

  return (
    <main className={`setup kulay--${kind}`}>
      <form noValidate onSubmit={(e) => { e.preventDefault(); if (ok) onStart(plan) }}>
        <div className="itaas">
          <Back />
          <h1 className="ip-title" tabIndex={-1}>{KINDS[kind].title}</h1>
          <p>{KINDS[kind].what}</p>
        </div>
        <Alkansya kind={kind} waiting>
          <Field label={SETUP.name} placeholder={SETUP.namePlaceholder} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        </Alkansya>
        <div className="form">
          {ALLOWED[kind] && <Choice label={SETUP.often} hint={daily365 ? SETUP.daily365 : SETUP[often][1]} value={often} onPick={setOften} options={ALLOWED[kind].map((v) => [v, SETUP[v][0]])} />}
          {often === 'biweekly' && <Choice label={SETUP.payday} value={payday} onPick={setPayday} options={[['semi', SETUP.semi], ['biweekly', SETUP.every2]]} />}
          {dated && <Field peso label={kind === 'same' ? SETUP.amount : SETUP.least} hint={kind === 'growing' ? SETUP.leastHint : undefined} value={text} onChange={(e) => setText(e.target.value)} error={amountError}>{quick}</Field>}
          {kind === 'growing' && <Choice label={SETUP.order} hint={plan && (order === 'mix' ? SETUP.mixed : SETUP.ends)(plan)} value={order} onPick={setOrder} options={['small', 'big', 'mix'].map((v) => [v, SETUP[v]])} />}
          {kind === 'bill' && <div><p className="ip-label" aria-hidden="true">{SETUP.bill}</p>{quick}</div>}
          {dated && <Field label={SETUP.start} type="date" min={today} value={start} onChange={(e) => setStart(e.target.value)} error={startError} />}
          {plan && <Plan c={plan} />}
        </div>
        <div className="bayad">
          {plan && <p aria-hidden="true"><Amount n={plan.goal} /><small>{SETUP.full.toLowerCase()}</small></p>}
          <Button type="submit" disabled={!ok}>{SETUP.go}</Button>
        </div>
      </form>
    </main>
  )
}

function Plan({ c }) {
  const end = endDate(c)
  const most = end && heaviest(c)
  return (
    <section className="usapan" aria-label={SETUP.plan} aria-live="polite">
      <h2 className="ip-label">{SETUP.plan}</h2>
      <dl className="facts">
        <dt>{SETUP.full}</dt><dd>{peso(c.goal)}</dd>
        {end && <><dt>{SETUP.firstDrop}</dt><dd>{fullDay(dueOf(c, c.circles[0]))}</dd></>}
        {end && <><dt>{SETUP.lastDrop}</dt><dd>{fullDay(end)}</dd></>}
        <dt>{SETUP.count}</dt><dd>{end ? SETUP.countOf(c.circles.length, HOW_OFTEN[c.freq]) : c.kind === 'board' ? SETUP.countBoard : SETUP.countBill(c.amount)}</dd>
        {c.kind === 'growing' && <><dt>{SETUP.heaviest}</dt><dd>{peso(most.sum)}, {range(most.from, most.to)}</dd></>}
        {c.kind === 'same' && <><dt>{SETUP.most(STRETCH[c.freq])}</dt><dd>{peso(most.sum)}</dd></>}
      </dl>
      {c.kind === 'growing' && most.to.slice(5, 7) === '12' && <p>{SETUP.december}</p>}
    </section>
  )
}
