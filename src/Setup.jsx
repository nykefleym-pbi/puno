import { useState } from 'react'
import { dueOf, endDate, heaviest, makeChallenge } from './money.js'
import { fullDay, peso, readAmount } from './format.js'
import { HOW_OFTEN, KINDS, PICK, SETUP, range } from './words.js'
import { WHOLE } from './art.js'
import { Back, Button, Choice, Coins, Field, Icon } from './ui.jsx'
import { Alkansya, Amount } from './Home.jsx'

// All four alkansyas on one screen. The chosen one is in color and wiggles; the rest wait in gray.
let last = 'same' // so coming back from the next page finds the same one chosen
export function Pick() {
  const [kind, setKind] = useState(last)
  return (
    <main className="pagpili">
      <Back />
      <h1 className="ip-title" tabIndex={-1}>{PICK.title}</h1>
      <div className="pagpili__apat" role="radiogroup" aria-label={PICK.title}>
        {Object.entries(KINDS).map(([k, { title }]) => (
          <label key={k}><input className="ip-sr" type="radio" name="alkansya" checked={k === kind} onChange={() => setKind(last = k)} /><img src={WHOLE[k]} alt="" /><b>{title}</b></label>
        ))}
      </div>
      <p aria-live="polite">{KINDS[kind].what}</p>
      <a className="ip-btn ip-btn--lila" href={`#${kind}`}>{PICK.go}<Icon name="arrow" /></a>
    </main>
  )
}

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
  const most = c.kind === 'growing' && heaviest(c)
  return (
    <section className="usapan" aria-label={SETUP.plan} aria-live="polite">
      <h2 className="ip-label">{SETUP.plan}</h2>
      <dl className="facts">
        <dt>{SETUP.full}</dt><dd>{peso(c.goal)}</dd>
        <dt>{SETUP.reason}</dt><dd>{reason || '…'}</dd>
        {end && <><dt>{SETUP.firstDrop}</dt><dd>{fullDay(dueOf(c, c.circles[0]))}</dd></>}
        {end && <><dt>{SETUP.lastDrop}</dt><dd>{fullDay(end)}</dd></>}
        <dt>{SETUP.count}</dt><dd>{end ? SETUP.countOf(c.circles.length, HOW_OFTEN[c.freq]) : c.kind === 'board' ? SETUP.countBoard : SETUP.countBill(c.amount)}</dd>
        {most && <><dt>{SETUP.heaviest}</dt><dd>{peso(most.sum)}, {range(most.from, most.to)}</dd></>}
      </dl>
      {most && most.to.slice(5, 7) === '12' && <p>{SETUP.december}</p>}
    </section>
  )
}
