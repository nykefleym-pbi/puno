import { useState } from 'react'
import { dueOf, endDate, heaviest, makeChallenge } from './money.js'
import { HOW_OFTEN, UNIT, day, fullDay, peso, plural, readAmount } from './format.js'
import { Button, Chips, Choice, Field, Icon, Top } from './ui.jsx'
import daily from './design/pics/daily.webp'
import weekly from './design/pics/weekly.webp'
import biweekly from './design/pics/biweekly.webp'
import monthly from './design/pics/monthly.webp'

const Coin = ({ size }) => <i className="coin" style={{ width: size, height: size }} />
export const KINDS = {
  same: { title: 'Same amount', line: 'Save the same amount each time.', art: <><Coin size={26} /><Coin size={26} /><Coin size={26} /></> },
  growing: { title: 'Growing, like the 52-week', line: 'Start small. Each drop is one step bigger.', art: <><Coin size={16} /><Coin size={26} /><Coin size={38} /></> },
  board: { title: 'Number board', line: 'Pick any number from 1 to 100 and save that many pesos.', art: <><b>7</b><b className="on">42</b><b>85</b></> },
  bill: { title: 'Bill challenge', line: 'The invisible ₱50: hide every ₱50 bill you get.', art: <img src={biweekly} alt="" /> },
}

export const Pick = () => (
  <main className="screen screen--alone">
    <Top title="Pick a challenge" onBack={() => history.back()} />
    <ul className="kinds">
      {Object.entries(KINDS).map(([kind, k]) => (
        <li key={kind}>
          <a className="ip-card kind" href={`#${kind}`}>
            <span className="kind__art" aria-hidden="true">{k.art}</span>
            <span><b>{k.title}</b>{k.line}</span>
          </a>
        </li>
      ))}
    </ul>
  </main>
)

const OFTEN = [
  ['daily', 'Daily', 'Every day', daily],
  ['weekly', 'Weekly', 'Once a week', weekly],
  ['biweekly', 'Bi-weekly', 'Every payday', biweekly],
  ['monthly', 'Monthly', 'Once a month', monthly],
]
const ALLOWED = { same: ['daily', 'weekly', 'biweekly', 'monthly'], growing: ['weekly', 'biweekly', 'monthly'], board: ['daily', 'weekly'] }
const QUICK = { same: [20, 50, 100, 500], growing: [10, 20, 50, 100] }

export function Setup({ kind, today, onStart }) {
  const [name, setName] = useState('')
  const [often, setOften] = useState(kind === 'same' ? 'daily' : 'weekly')
  const [payday, setPayday] = useState('semi')
  const [text, setText] = useState(kind === 'bill' ? '50' : '20')
  const [bigFirst, setBigFirst] = useState(false)
  const [start, setStart] = useState(today)

  const freq = often === 'biweekly' ? payday : often
  const amount = readAmount(text)
  const amountError = kind === 'board' || amount ? null : 'Enter ₱1 or more.'
  const startError = start >= today ? null : 'Pick today or a later date.'
  const ok = !amountError && !startError
  const plan = ok && makeChallenge({ name: name.trim() || 'My ipon', kind, freq, amount, bigFirst, start })

  return (
    <main className="screen screen--alone">
      <Top title={KINDS[kind].title} onBack={() => history.back()} />
      <form className="ip-stack form" noValidate onSubmit={(e) => { e.preventDefault(); if (ok) onStart(plan) }}>
        <Field label="What is it for?" placeholder="Beach trip" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />

        {ALLOWED[kind] && (
          <fieldset className="ip-freq">
            <legend className="ip-label">How often will you save?</legend>
            {OFTEN.filter(([v]) => ALLOWED[kind].includes(v)).map(([v, title, line, pic]) => (
              <label key={v} className="ip-freq__opt">
                <input type="radio" name="often" value={v} checked={often === v} onChange={() => setOften(v)} />
                <img src={pic} alt="" /><b>{title}</b><span>{line}</span><i><Icon name="check" /></i>
              </label>
            ))}
          </fieldset>
        )}
        {often === 'biweekly' && (
          <div className="ip-stack tight">
            <p className="ip-label">When is your payday?</p>
            <Choice label="When is your payday?" value={payday} onPick={setPayday} options={[['semi', '15th and month-end'], ['biweekly', 'Every two weeks']]} />
          </div>
        )}

        {QUICK[kind] && (
          <Field peso label={kind === 'same' ? 'Amount each time' : 'First amount, and how much it grows'} value={text} onChange={(e) => setText(e.target.value)} error={amountError}>
            <Chips label="Quick amounts" value={amount} onPick={(v) => setText(String(v))} options={QUICK[kind].map((v) => [v, peso(v)])} />
          </Field>
        )}
        {kind === 'growing' && <Choice label="Which end first?" value={bigFirst} onPick={setBigFirst} options={[[false, 'Small first'], [true, 'Big first']]} />}
        {kind === 'bill' && (
          <div className="ip-stack tight">
            <p className="ip-label">Which bill will you hide?</p>
            <Chips label="Which bill will you hide?" value={amount} onPick={(v) => setText(String(v))} options={[20, 50, 100].map((v) => [v, peso(v)])} />
          </div>
        )}

        {QUICK[kind] && <Field label="Start date" type="date" min={today} value={start} onChange={(e) => setStart(e.target.value)} error={startError} />}

        {plan && <Preview c={plan} />}
        <Button type="submit" wide disabled={!ok}>Start</Button>
      </form>
    </main>
  )
}

const STRETCH = { daily: 'any 7 days', weekly: 'any 4 weeks', biweekly: 'any 4 weeks', semi: 'one month', monthly: 'one month' }

function Preview({ c }) {
  const end = endDate(c)
  const most = end && heaviest(c)
  return (
    <section className="ip-card" aria-label="Your plan" aria-live="polite">
      <div><span className="ip-of">You’ll have</span><br /><span className="ip-amt ip-amt--lg">{peso(c.goal)}</span></div>
      <dl className="facts">
        {end && dueOf(c, c.circles[0]) !== c.start && <><dt>First {UNIT[c.freq].toLowerCase()}</dt><dd>{fullDay(dueOf(c, c.circles[0]))}</dd></>}
        {end && <><dt>Last {UNIT[c.freq].toLowerCase()}</dt><dd>{fullDay(end)}</dd></>}
        {end && <><dt>Drops</dt><dd>{c.circles.length}, {HOW_OFTEN[c.freq]}</dd></>}
        {c.kind === 'growing' && <><dt>Heaviest stretch</dt><dd>{peso(most.sum)}{most.from === most.to ? ` on ${day(most.to)}` : `, ${day(most.from)} to ${day(most.to)}`}</dd></>}
        {c.kind === 'same' && <><dt>Most in {STRETCH[c.freq]}</dt><dd>{peso(most.sum)}</dd></>}
        {c.kind === 'board' && <><dt>Drops</dt><dd>{plural(100, 'number')}, and none is ever late</dd></>}
        {c.kind === 'bill' && <><dt>Drops</dt><dd>100 pieces of {peso(c.amount)}, whenever you get one</dd></>}
      </dl>
    </section>
  )
}
