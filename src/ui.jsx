import { useEffect, useId, useRef } from 'react'
import PATHS from './icons.js'
import { LILA } from './lila.js'
import { LILAC, papel } from './art.js'
import { money, onBill, onCoin, peso } from './format.js'
import { COMMON } from './wika.js'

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

// With options it is a dropdown: each one is a value, or a value and its text. `end` is a button inside the box.
export function Field({ label, hint, error, peso: amount, options, end, children, ...input }) {
  const id = useId()
  const note = error || hint
  const Box = options ? 'select' : 'input'
  const sign = <span className="ip-peso" aria-hidden="true">{money().sign}</span>
  return (
    <div className={['ip-field', amount && 'ip-field--amount', error && 'is-error'].filter(Boolean).join(' ')}>
      <label className="ip-label" htmlFor={id}>{label}</label>
      <div className="ip-field__box">
        {amount && !money().after && sign}
        <Box id={id} autoComplete="off" inputMode={amount ? 'decimal' : undefined} aria-invalid={!!error} aria-describedby={note ? id + 'n' : undefined} {...input}>
          {options?.map((o) => { const [v, text = v] = [o].flat(); return <option key={v} value={v}>{text}</option> })}
        </Box>
        {amount && money().after && sign}
        {options && <Icon name="next" />}
        {end}
      </div>
      {note && <div className="ip-field__msg" id={id + 'n'} role={error ? 'alert' : undefined}>{error && <Icon name="warning" />}<span>{note}</span></div>}
      {children}
    </div>
  )
}

// A lilac patch that slowly changes shape. `from` is the outline it starts with, so the pages do not all look the same.
export function Lila({ name, from = 0 }) {
  const id = useId().replace(/\W/g, '')
  const { box: [w, h], shapes, floor, fit } = LILA[name]
  const turns = shapes.map((_, i) => shapes[(from + i) % shapes.length])
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <svg className={`lila lila--${name}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={fit} aria-hidden="true">
      <clipPath id={id}>
        <path d={turns[0]}>
          {!still && <animate attributeName="d" dur="15s" repeatCount="indefinite" values={[...turns, turns[0]].join(';')} calcMode="spline" keyTimes="0;.333;.667;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1" />}
        </path>
      </clipPath>
      {floor && <clipPath id={`${id}f`}><path d={floor} /></clipPath>}
      <g clipPath={floor && `url(#${id}f)`}><image href={LILAC} width={w} height={h} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} /></g>
    </svg>
  )
}

// Quick amounts, as a row of coins. The chosen one keeps turning.
export const Coins = ({ label, options, value, onPick }) => (
  <div className="coins" role="group" aria-label={label}>
    {options.map((v) => <button key={v} type="button" className="coin-pick" data-tunog="barya" aria-label={peso(v)} aria-pressed={v === value} onClick={() => onPick(v)}><b>{onCoin(v)}</b></button>)}
  </div>
)

// The bills to save, each in its own colour. The chosen one keeps folding and opening: its right half turns over the left, and shows its back.
export const Bills = ({ label, options, value, onPick }) => (
  <div className="pera" role="group" aria-label={label}>
    {options.map((v) => (
      <button key={v} type="button" className={`pera__isa ${papel(v)}`} data-tunog="" aria-label={peso(v)} aria-pressed={v === value} onClick={() => onPick(v)}>
        <span className="kalahati"><b>{onBill(v)}</b></span>
        <span className="tiklop"><span className="kalahati"><b>{onBill(v)}</b></span><span className="kalahati likod"><b>{onBill(v)}</b></span></span>
      </button>
    ))}
  </div>
)

// quiet: the choices say it all, so only a screen reader gets the label
export const Choice = ({ label, quiet, hint, options, value, onPick }) => {
  const name = useId()
  return (
    <fieldset className="pili">
      <legend className={quiet ? 'ip-sr' : 'ip-label'}>{label}</legend>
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

export const Back = () => <Button look="quiet" className="ip-btn--icon balik" data-tunog="" aria-label={COMMON.back} onClick={() => history.back()}><Icon name="back" /></Button>

// The browser's own dialog keeps focus inside, and Android's Back button closes it before anything else.
export function Dialog({ className, label, must, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal(); if (must) ref.current.querySelector('h2').focus() }, []) // not on a field, that would open the keyboard
  return (
    <dialog ref={ref} className={className} aria-label={label} onCancel={(e) => must && e.preventDefault()} onClose={onClose} onClick={(e) => e.target === ref.current && !must && onClose()}>
      {children}
    </dialog>
  )
}

// must: it has no way out but its own buttons
export const Sheet = ({ title, done = COMMON.save, must, onDone, onClose, children }) => (
  <Dialog className="sheet" label={title} must={must} onClose={onClose}>
    <form className="ip-sheet" noValidate onSubmit={(e) => { e.preventDefault(); onDone?.() }}>
      <header>
        <h2 className="ip-title" tabIndex={-1}>{title}</h2>
        {!must && <Button look="quiet" small onClick={onClose}>{onDone ? COMMON.cancel : COMMON.close}</Button>}
      </header>
      {children}
      {onDone && <Button wide type="submit">{done}</Button>}
    </form>
  </Dialog>
)

// Something to be sure about first. With `good` the answer that acts is the expected one; without `act` there is only something to know.
export const Alert = ({ title, text, keep, act, good, onAct, onClose }) => (
  <Dialog className="alert" label={title} onClose={onClose}>
    <div className="ip-alert">
      <h2 className="pangalan">{title}</h2>
      <p>{text}</p>
      {good && <Button wide onClick={onAct}>{act}</Button>}
      <Button look={good ? 'quiet' : 'second'} wide onClick={onClose}>{keep}</Button>
      {act && !good && <Button look="danger" wide onClick={onAct}>{act}</Button>}
    </div>
  </Dialog>
)
