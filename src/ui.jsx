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

export function Field({ label, hint, error, peso, children, ...input }) {
  const id = useId()
  const note = error || hint
  return (
    <div className={['ip-field', peso && 'ip-field--amount', error && 'is-error'].filter(Boolean).join(' ')}>
      <label className="ip-label" htmlFor={id}>{label}</label>
      <div className="ip-field__box">
        {peso && <span className="ip-peso" aria-hidden="true">₱</span>}
        <input id={id} autoComplete="off" inputMode={peso ? 'decimal' : undefined} aria-invalid={!!error} aria-describedby={note ? id + 'n' : undefined} {...input} />
      </div>
      {note && <div className="ip-field__msg" id={id + 'n'} role={error ? 'alert' : undefined}>{error && <Icon name="warning" />}<span>{note}</span></div>}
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

export const Choice = ({ label, hint, options, value, onPick }) => {
  const name = useId()
  return (
    <fieldset className="pili">
      <legend className="ip-label">{label}</legend>
      <div className="pili__row">
        {options.map(([v, text]) => <label key={v}><input type="radio" name={name} checked={v === value} onChange={() => onPick(v)} />{text}</label>)}
      </div>
      {hint && <p className="ip-field__msg">{hint}</p>}
    </fieldset>
  )
}

// A plain slip of paper: something to know or decide. kind: bad for trouble.
export const Note = ({ kind, title, live = 'status', children }) => (
  <div className={`note ${kind ? `note--${kind}` : ''}`} role={live}><b>{title}</b>{children}</div>
)

export const Back = () => <Button look="quiet" className="ip-btn--icon balik" aria-label={COMMON.back} onClick={() => history.back()}><Icon name="back" /></Button>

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

// A name someone typed goes in the text face: ours only has the letters our own titles need.
export const Sheet = ({ title, named, done = COMMON.save, onDone, onClose, children }) => (
  <Dialog className="sheet" label={title} onClose={onClose}>
    <form className="ip-sheet" noValidate onSubmit={(e) => { e.preventDefault(); onDone() }}>
      <header>
        <h2 className={named ? 'pangalan' : 'ip-title'}>{title}</h2>
        <Button look="quiet" small onClick={onClose}>{onDone ? COMMON.cancel : COMMON.close}</Button>
      </header>
      {children}
      {onDone && <Button wide type="submit">{done}</Button>}
    </form>
  </Dialog>
)

export const Alert = ({ title, text, keep, act, onAct, onClose }) => (
  <Dialog className="alert" label={title} onClose={onClose}>
    <div className="ip-alert">
      <h2 className="pangalan">{title}</h2>
      <p>{text}</p>
      <Button look="second" wide onClick={onClose}>{keep}</Button>
      <Button look="danger" wide onClick={onAct}>{act}</Button>
    </div>
  </Dialog>
)
