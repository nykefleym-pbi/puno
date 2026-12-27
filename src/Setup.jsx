import { useState } from 'react'
import { dueOf, endDate, heaviest, makeChallenge } from './money.js'
import { fullDay, peso, readAmount } from './format.js'
import { HOW_OFTEN, KINDS, PICK, SETUP, STRETCH, range } from './words.js'
import { OFTEN, WHOLE } from './art.js'
import { Button, Choice, Coins, Field, Icon, Tape, Top } from './ui.jsx'
import { Alkansya, Printed } from './Home.jsx'

export const Pick = () => (
  <main className="screen screen--alone">
    <Top title={PICK} onBack={() => history.back()} />
    <ul className="estante">
      {Object.entries(KINDS).map(([kind, k]) => (
        <li key={kind}>
          <a href={`#${kind}`}><img src={WHOLE[kind]} alt="" /><span><b>{k.title}</b><strong>{k.what}</strong>{k.line}</span></a>
        </li>
      ))}
    </ul>
  </main>
)

const ALLOWED = { same: ['daily', 'weekly', 'biweekly', 'monthly'], growing: ['weekly', 'biweekly', 'monthly'], board: ['daily', 'weekly'] }
const QUICK = { same: [20, 50, 100, 500], growing: [10, 20, 50, 100], bill: [20, 50, 100] }

// The form is the alkansya's own label: you fill it in the way you'd write on the real one.
export function Setup({ kind, today, onStart }) {
  const [name, setName] = useState('')
  const [often, setOften] = useState(kind === 'same' ? 'daily' : 'weekly')
  const [payday, setPayday] = useState('semi')
  const [text, setText] = useState(kind === 'bill' ? '50' : '20')
  const [bigFirst, setBigFirst] = useState(false)
  const [start, setStart] = useState(today)

  const freq = often === 'biweekly' ? payday : often
  const amount = readAmount(text)
  const dated = kind === 'same' || kind === 'growing'
  const amountError = kind === 'board' || amount ? null : SETUP.amountError
  const startError = start >= today ? null : SETUP.startError
  const ok = !amountError && !startError
  const plan = ok && makeChallenge({ name: name.trim() || SETUP.noName, kind, freq, amount, bigFirst, start })
  const quick = QUICK[kind] && <Coins label={SETUP.quick} value={amount} onPick={(v) => setText(String(v))} options={QUICK[kind].map((v) => [v, peso(v)])} />

  return (
    <main className="screen screen--alone">
      <Top title={KINDS[kind].title} onBack={() => history.back()} />
      <Alkansya kind={kind} amount={amount || 50} waiting>
        <Tape>{name.trim() || SETUP.noName}</Tape>
        <Printed />
        <form className="ip-stack form" noValidate onSubmit={(e) => { e.preventDefault(); if (ok) onStart(plan) }}>
          <Field marker label={SETUP.name} placeholder={SETUP.namePlaceholder} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />

          {ALLOWED[kind] && (
            <fieldset className="ip-freq">
              <legend className="ip-label">{SETUP.often}</legend>
              {ALLOWED[kind].map((v) => (
                <label key={v} className="ip-freq__opt">
                  <input type="radio" name="often" value={v} checked={often === v} onChange={() => setOften(v)} />
                  <img src={OFTEN[v]} alt="" /><b>{SETUP[v][0]}</b><span>{SETUP[v][1]}</span><i><Icon name="check" /></i>
                </label>
              ))}
            </fieldset>
          )}
          {often === 'biweekly' && (
            <div className="ip-stack tight">
              <p className="ip-label">{SETUP.payday}</p>
              <Choice label={SETUP.payday} value={payday} onPick={setPayday} options={[['semi', SETUP.semi], ['biweekly', SETUP.every2]]} />
            </div>
          )}

          {dated && <Field peso label={kind === 'same' ? SETUP.amount : SETUP.first} hint={kind === 'growing' ? SETUP.firstHint : undefined} value={text} onChange={(e) => setText(e.target.value)} error={amountError}>{quick}</Field>}
          {kind === 'growing' && (
            <div className="ip-stack tight">
              <p className="ip-label">{SETUP.end}</p>
              <Choice label={SETUP.end} value={bigFirst} onPick={setBigFirst} options={[[false, SETUP.small], [true, SETUP.big]]} />
            </div>
          )}
          {kind === 'bill' && <div className="ip-stack tight"><p className="ip-label">{SETUP.bill}</p>{quick}</div>}
          {dated && <Field label={SETUP.start} type="date" min={today} value={start} onChange={(e) => setStart(e.target.value)} error={startError} />}

          {plan && <Plan c={plan} />}
          <Button type="submit" wide disabled={!ok}>{SETUP.go}</Button>
        </form>
      </Alkansya>
    </main>
  )
}

function Plan({ c }) {
  const end = endDate(c)
  const most = end && heaviest(c)
  return (
    <section className="usapan" aria-label={SETUP.plan} aria-live="polite">
      <p><span className="ip-amt ip-amt--xl">{peso(c.goal)}</span><br />{SETUP.total}</p>
      <dl className="facts">
        {end && <><dt>{SETUP.firstDrop}</dt><dd>{fullDay(dueOf(c, c.circles[0]))}</dd></>}
        {end && <><dt>{SETUP.lastDrop}</dt><dd>{fullDay(end)}</dd></>}
        <dt>{SETUP.count}</dt><dd>{end ? SETUP.countOf(c.circles.length, HOW_OFTEN[c.freq]) : c.kind === 'board' ? SETUP.countBoard : SETUP.countBill(c.amount)}</dd>
        {c.kind === 'growing' && <><dt>{SETUP.heaviest}</dt><dd>{peso(most.sum)}, {range(most.from, most.to)}</dd></>}
        {c.kind === 'same' && <><dt>{SETUP.most(STRETCH[c.freq])}</dt><dd>{peso(most.sum)}</dd></>}
      </dl>
      {c.kind === 'growing' && most.to.slice(5, 7) === '12' && <p className="kalog">{SETUP.december}</p>}
    </section>
  )
}
