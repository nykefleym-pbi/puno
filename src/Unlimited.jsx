import { useEffect, useState } from 'react'
import { CODE, UNLIMITED } from './wika.js'
import { kay } from './format.js'
import { download } from './store.js'
import { PRICE, buy, cancel, check, makeCode, redeem } from './unlimited.js'
import { Button, Field, Icon, Note, Sheet } from './ui.jsx'
import { Amount } from './Home.jsx'

// The price is in Philippine pesos, whatever the alkansya on the screen saves in.
const PISO = { pera: 'PHP' }
export const inPiso = (words) => kay(PISO, words)

const said = (error) => UNLIMITED.problem[error.kind] ?? UNLIMITED.problem.other

// Runs one thing at a time, and keeps what went wrong to say so.
function useAct() {
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)
  const act = async (run) => {
    if (busy) return
    setBusy(true); setProblem(null)
    try { await run() } catch (error) { setProblem(said(error)) }
    setBusy(false)
  }
  return [act, busy, problem]
}

const EVERY = 5000
const Problem = ({ text }) => text && <p className="ip-field__msg mali" role="alert"><Icon name="warning" /><span>{text}</span></p>

const Why = ({ list }) => (
  <ul className="paano">
    {list.map(([icon, title, text]) => <li key={title}><span className="tile"><Icon name={icon} /></span><span><b>{title}</b>{text}</span></li>)}
  </ul>
)

// s: what is known (unlimited.js). back: how they came back from the gateway's page, if they did. full: three are running already.
export function Unlimited({ s, back, full, onOpen, onClose }) {
  const [wait, setWait] = useState(back === 'ok')
  const [asked, setAsked] = useState(false) // the server has answered at least once since they came back
  const [act, busy, problem] = useAct()

  // While they wait, ask again every few seconds. The answer is always the server's.
  useEffect(() => {
    if (!wait || s.owned) return
    let off = false, timer
    const ask = async () => {
      if (!document.hidden) await check().then(() => !off && setAsked(true), () => {})
      if (!off) timer = setTimeout(ask, EVERY)
    }
    ask()
    return () => { off = true; clearTimeout(timer) }
  }, [wait, s.owned])

  if (s.owned) return (
    <Sheet title={UNLIMITED.done} onClose={onClose}>
      <p>{UNLIMITED.doneText}</p>
      <Why list={UNLIMITED.why.filter(([icon]) => icon === 'salo')} />
      {!s.code && <Note title={CODE.make}><p>{CODE.why}</p><Button wide onClick={() => onOpen({ type: 'code' })}>{CODE.act}</Button></Note>}
      <a className={`ip-btn ip-btn--wide ${s.code ? '' : 'ip-btn--second'}`} href="#pick" onClick={onClose}>{UNLIMITED.add}</a>
    </Sheet>
  )

  if (wait && s.bill?.status !== 'failed') return asked && !s.bill ? (
    <Sheet title={UNLIMITED.elsewhere} onClose={onClose}>
      <p>{UNLIMITED.elsewhereText}</p>
      <Button look="second" wide onClick={() => setWait(false)}>{UNLIMITED.unpaid}</Button>
    </Sheet>
  ) : (
    <Sheet title={UNLIMITED.waiting} onClose={onClose}>
      <p role="status">{UNLIMITED.waitingText}</p>
      <Button look="second" wide onClick={() => setWait(false)}>{UNLIMITED.unpaid}</Button>
    </Sheet>
  )

  const pay = () => act(async () => { if (!await buy()) setWait(true) })
  const note = s.stale ? 'stale' : s.lost ? 'lost' : s.bill?.status === 'failed' ? 'failed' : s.refunded ? 'refunded' : back && back !== 'ok' ? 'cancelled' : null
  return (
    <Sheet title={UNLIMITED.title} onClose={onClose}>
      {note ? <Note kind={note === 'failed' ? 'bad' : undefined} title={UNLIMITED[note]}>
        <p>{UNLIMITED[`${note}Text`]}</p>
        {note === 'stale' && <Button look="second" small disabled={busy} onClick={() => act(check)}>{UNLIMITED.retry}</Button>}
      </Note> : full && <p>{UNLIMITED.full}</p>}
      <div className="banda hugis kulay--unlimited"><h3>{UNLIMITED.what}</h3><Amount n={PRICE} c={PISO} /><p>{UNLIMITED.once}</p></div>
      <Why list={UNLIMITED.why} />
      <div className="mga-btn">
        <Button wide disabled={busy} onClick={pay}>{busy ? UNLIMITED.opening : s.bill ? UNLIMITED.again : inPiso(() => UNLIMITED.buy(PRICE))}</Button>
        <Problem text={problem} />
        {s.bill && <Button look="quiet" wide disabled={busy} onClick={() => act(cancel)}>{UNLIMITED.cancel}</Button>}
        <Button look="quiet" wide onClick={() => onOpen({ type: 'recover' })}>{UNLIMITED.have}</Button>
      </div>
      <p className="ip-note">{UNLIMITED.how}</p>
    </Sheet>
  )
}

// Shown once. The server keeps only a hash of it, so it can't be shown again, only replaced.
export function Code({ again, onClose }) {
  const [code, setCode] = useState(null)
  const [copied, setCopied] = useState(false)
  const [replaces] = useState(again)
  const [act, busy, problem] = useAct()
  const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true) } catch { /* it can still be read, or saved as a file */ } }
  if (!code) return (
    <Sheet title={CODE.title} onClose={onClose}>
      <p>{CODE.why}</p>
      {replaces && <p><b>{CODE.replace}</b></p>}
      <Button wide disabled={busy} onClick={() => act(async () => setCode(await makeCode()))}>{busy ? CODE.making : CODE.act}</Button>
      <Problem text={problem} />
    </Sheet>
  )
  return (
    <Sheet title={CODE.title} must onClose={onClose}>
      <p className="susi" dir="ltr">{code}</p>
      <p>{CODE.once}</p>
      <div className="mga-btn">
        <Button wide onClick={copy}>{copied ? CODE.copied : CODE.copy}</Button>
        <Button look="second" wide onClick={() => download('puno-recovery-code.txt', 'text/plain', CODE.fileText(code))}>{CODE.save}</Button>
        <Button look="quiet" wide onClick={onClose}>{CODE.kept}</Button>
      </div>
    </Sheet>
  )
}

export function Recover({ onDone, onClose }) {
  const [text, setText] = useState('')
  const [wrong, setWrong] = useState(null)
  const [busy, setBusy] = useState(false)
  const go = async () => {
    if (busy || !text.trim()) return
    setBusy(true); setWrong(null)
    try {
      const result = await redeem(text)
      if (result === 'ok') return onDone()
      setWrong(CODE[result] ?? CODE.wrong)
    } catch (error) { setWrong(error.kind === 'slow' ? CODE.slow : said(error)) }
    setBusy(false)
  }
  return (
    <Sheet title={CODE.enter} done={busy ? CODE.restoring : CODE.restore} onDone={go} onClose={onClose}>
      <Field label={CODE.label} value={text} placeholder="PUNO-" dir="ltr" maxLength={60} autoCapitalize="characters" autoCorrect="off" spellCheck={false}
        onChange={(e) => { setText(e.target.value); setWrong(null) }} error={wrong} hint={CODE.hint} />
      <p className="ip-note">{CODE.notRecord}</p>
    </Sheet>
  )
}
