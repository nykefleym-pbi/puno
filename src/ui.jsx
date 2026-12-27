import { useEffect, useId, useRef } from 'react'
import PATHS from './icons.js'
import { COMMON } from './words.js'

export function Icon({ name }) {
  const [front, shade] = PATHS[name]
  return (
    <svg className="ip-ic" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d={front} />
      {shade && <path fillRule="evenodd" opacity=".58" d={shade} />}
    </svg>
  )
}

// look: undefined for the main one, or second, quiet, danger
export const Button = ({ look, wide, small, className = '', ...rest }) => (
  <button type="button" {...rest} className={['ip-btn', look && `ip-btn--${look}`, wide && 'ip-btn--wide', small && 'ip-btn--small', className].filter(Boolean).join(' ')} />
)

export function Field({ label, hint, error, peso, marker, children, ...input }) {
  const id = useId()
  const note = error || hint
  return (
    <div className={['ip-field', peso && 'ip-field--amount', marker && 'ip-field--marker', error && 'is-error'].filter(Boolean).join(' ')}>
      <label className="ip-label" htmlFor={id}>{label}</label>
      <div className="ip-field__box">
        {peso && <span className="ip-peso" aria-hidden="true">₱</span>}
        <input id={id} autoComplete="off" inputMode={peso ? 'decimal' : undefined} aria-invalid={!!error} aria-describedby={note ? id + 'n' : undefined} {...input} />
      </div>
      {note && <div className="ip-field__msg" id={id + 'n'} role={error ? 'alert' : undefined}><Icon name={error ? 'warning' : 'info'} /><span>{note}</span></div>}
      {children}
    </div>
  )
}

// Quick amounts, as a row of coins.
export const Coins = ({ label, options, value, onPick }) => (
  <div className="coins" role="group" aria-label={label}>
    {options.map(([v, text]) => <button key={v} type="button" className="coin-pick" aria-pressed={v === value} onClick={() => onPick(v)}>{text}</button>)}
  </div>
)

export const Choice = ({ label, options, value, onPick }) => {
  const name = useId()
  return (
    <fieldset className="ip-seg">
      <legend className="ip-sr">{label}</legend>
      {options.map(([v, text]) => <label key={v}><input type="radio" name={name} checked={v === value} onChange={() => onPick(v)} />{text}</label>)}
    </fieldset>
  )
}

// A slip of paper held up with tape. kind: missed (yellow pad), tip (white) or bad (red)
export const Note = ({ kind, icon, title, live = 'status', children }) => (
  <div className={`note note--${kind}`} role={live}><Icon name={icon} /><div><b>{title}</b>{children}</div></div>
)

export const Tape = ({ as: As = 'p', children, ...rest }) => <As className="tape" {...rest}><span>{children}</span></As>

export const Top = ({ title, onBack }) => (
  <header className="ip-top">
    <span>{onBack && <Button look="quiet" className="ip-btn--icon" aria-label={COMMON.back} onClick={onBack}><Icon name="back" /></Button>}</span>
    <h1 tabIndex={-1}>{title}</h1>
    <span />
  </header>
)

// The browser's own dialog keeps focus inside, and Android's Back button closes it before anything else.
function Dialog({ className, label, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} className={className} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {children}
    </dialog>
  )
}

export const Sheet = ({ title, done = COMMON.save, onDone, onClose, children }) => (
  <Dialog className="sheet" label={title} onClose={onClose}>
    <form className="ip-sheet" noValidate onSubmit={(e) => { e.preventDefault(); onDone() }}>
      <header className="ip-top">
        <Button look="quiet" small onClick={onClose}>{onDone ? COMMON.cancel : COMMON.close}</Button>
        <h2>{title}</h2>
        {onDone ? <Button look="quiet" small type="submit">{done}</Button> : <span />}
      </header>
      <div className="ip-stack sheet__body">{children}</div>
    </form>
  </Dialog>
)

export const Alert = ({ title, text, keep, act, onAct, onClose }) => (
  <Dialog className="alert" label={title} onClose={onClose}>
    <div className="ip-alert">
      <h2 className="ip-title2">{title}</h2>
      <p>{text}</p>
      <Button look="second" wide onClick={onClose}>{keep}</Button>
      <Button look="danger" wide onClick={onAct}>{act}</Button>
    </div>
  </Dialog>
)
