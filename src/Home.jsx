import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { barya, BUNTON, lugar, taas } from './barya.js'
import { dueOf, endDate, filled, isFull, loose, missed, openCount, streak, target, total } from './money.js'
import { ikli, kay, money, onLoose, peso } from './format.js'
import { numero } from './pera.js'
import { BADGES, FULL, HOME, KARD, KINDS, MOVE, PAANO, TANSAN, isa, kuwit, pakaliwa, reached, shake } from './wika.js'
import { HAND, TOP, isPaper, mayTatak, openPic, papel, piso, tansanPic, tulad } from './art.js'
import { galaw, rinig, uga } from './galaw.js'
import { kalog, tela, tunog } from './tunog.js'
import { Button, Icon, Lila, Note } from './ui.jsx'
import { Bukas, Papelitos, Saya, kaya } from './Bukas.jsx'

// The alkansya itself: a top with its slot, over a body that is as tall as what is printed on it.
// top: what stands in for the still picture; amount: which bill the hand holds. The hand rests at the slot while a drop is waiting.
export function Alkansya({ kind, amount, waiting, top, className = '', children, ref }) {
  return (
    <div className={`alk alk--${kind} ${mayTatak() ? '' : 'walang-tatak'} ${className}`} ref={ref}>
      <div className="alk__top">
        {top || <img src={TOP[kind]} alt="" />}
        <div className="alk__slot" aria-hidden="true">
          <span className={`kamay ${waiting ? 'is-waiting' : 'is-wala'}`}><img src={HAND[kind]} alt="" /><i className={`hawak ${kind === 'bill' ? papel(amount) : 'hawak--piso'}`} /></span>
        </div>
      </div>
      <div className="alk__loob" aria-hidden="true" />
      <div className="alk__body hugis">{children}</div>
    </div>
  )
}

// Long amounts get smaller type, so they stay on one line: --n is how wide the amount is, in letter heights.
// c: the alkansya it is in, when that is not the one on the screen
export const Amount = ({ n, c, className = '' }) => {
  const [text, sign] = c ? kay(c, () => [peso(n), money().sign]) : [peso(n), money().sign], bare = text.replace(/[\u2066-\u2069]/g, ''), digits = text.replace(/\D/g, '').length
  const lead = sign.replace(/\s/, '').length * .67 // a sign can be a few letters long
  return <span className={`halaga ${className}`} style={{ '--n': lead + digits * .6 + (bare.length - sign.trim().length - digits) * .23 }}>{text}</span>
}

// What to aim for: the next badge and how little is left.
export const Next = ({ t }) => (
  <a className="susunod" href="#tansan">
    <img src={tansanPic(t.id)} alt="" /><span>{TANSAN.next} <b>{BADGES[t.id].name}</b> {BADGES[t.id].left(t.left)}</span>
  </a>
)

// 30 dates at a time, or 25 of what has no date: that fills every row of a page.
export function pagesOf(c) {
  const size = c.circles[0].slot === null ? 25 : 30
  return Array.from({ length: Math.ceil(c.circles.length / size) }, (_, p) => c.circles.slice(p * size, (p + 1) * size))
}

const isWaiting = (c, today) => {
  if (c.kind === 'board') return !c.entries.some((e) => e.type === 'drop' && e.date === today)
  const next = target(c, today)
  return !!next && (next.slot === null || dueOf(c, next) <= today)
}

// Its name is also the way to the others.
export const Pangalan = ({ c, onOpen }) => (
  <button type="button" className="lipat" aria-haspopup="dialog" onClick={() => onOpen({ type: 'lipat' })}>{c.name}<Icon name="next" /></button>
)

export const Home = (props) => (isFull(props.c) ? <Full key={props.c.id} {...props} /> : <Open key={props.c.id} {...props} />)

// Shaking the phone shakes the alkansya, but not one behind a sheet.
function useKalog(alk, c, open, then) {
  useEffect(() => kalog(() => {
    if (document.querySelector('dialog[open]')) return
    const has = total(c) > 0, bills = has && c.kind === 'bill'
    uga(alk.current, { kind: c.kind, percent: open ? 50 : (total(c) / c.goal) * 100, bills, coins: has && (!bills || barya(c).some((p) => !isPaper(p.v))) })
    then?.()
  }), [c, open])
}

let shown = false // the pile moves aside once, to show there is more next to it
function Open({ c, today, act, onFill, onOpen, onFinish }) {
  const pages = pagesOf(c)
  const next = target(c, today)
  const home = Math.max(0, pages.findIndex((cells) => cells.some((x) => x.n === next?.n)))
  const [at, setAt] = useState(home)
  const [shaken, setShaken] = useState(false), [later, setLater] = useState(false)
  const alk = useRef(null), roll = useRef(null)
  const heap = useMemo(() => barya(c), [c])
  const saved = total(c)
  const percent = Math.min(100, (saved / c.goal) * 100)
  const board = c.kind === 'board'
  const picks = c.entries.filter((e) => e.type === 'drop' && e.date === today)
  const waiting = isWaiting(c, today)
  const row = next && next.slot !== null && !waiting ? streak(c, today) : 0 // once today's drop is in
  const cells = pages[at], more = pages.length > 1, number = (n) => ikli(numero(c, n))
  // the line under the name: what just went in or out, or else how it is going
  const line = (!shaken && ((later && act?.then) || (act?.text ?? (row > 2 && HOME.rest(row, dueOf(c, next)))))) || shake(percent, c.kind)
  useKalog(alk, c, false, () => setShaken(true))

  const turnTo = (p, behavior) => { const el = roll.current; if (el.scrollTo) el.scrollTo({ left: p * el.clientWidth * (pakaliwa() ? -1 : 1), behavior }); else setAt(p) }
  useLayoutEffect(() => { if (home) turnTo(home, 'instant') }, []) // it opens where you are
  useEffect(() => {
    if (!more || shown || act || !roll.current.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    shown = true
    const to = (home === pages.length - 1) !== pakaliwa() ? '36px 0' : '-36px 0'
    for (const page of roll.current.children) page.animate({ translate: ['0 0', to, '0 0'] }, { duration: 1100, delay: 700, easing: 'ease-in-out' })
  }, [])

  // What changed since `act.from` is shown happening: numbers filled or opened again, and loose money that came, went or was changed.
  useLayoutEffect(() => {
    if (!act) return
    setShaken(false); setLater(false)
    const before = filled(act.from), after = filled(c), old = barya(act.from)
    const fresh = [...after].filter((n) => !before.has(n)), open = [...before].filter((n) => !after.has(n)).reverse()
    const page = pages.findIndex((list) => list.some((x) => x.n === (fresh[0] ?? open[0])))
    if (more && page >= 0) turnTo(page, 'instant')
    const bunton = alk.current.querySelector('.bunton'), o = alk.current.getBoundingClientRect(), h = bunton.getBoundingClientRect()
    const tile = (n) => ({ el: alk.current.querySelector(`[data-n="${n}"]`) }), here = (p) => ({ el: bunton.children[heap.indexOf(p)] })
    const wide = h.width / BUNTON
    const box = (p) => { const { x, up } = lugar(p.at); return { x: h.left - o.left + x * wide, y: h.bottom - o.top - (up + 1) * wide, w: wide, h: wide } }
    const there = (p) => { // one that is not on the page now
      const el = document.createElement('li')
      el.className = looks(p); el.innerHTML = `<b>${onLoose(p.v)}</b>`; el.style.setProperty('--ikot', `${lugar(p.at).turn}deg`)
      return { el, box: box(p) }
    }
    const had = (p) => old.find((q) => q.id === p.id)
    const parts = (p) => (had(p) || !p.from ? [p] : p.from.flatMap(parts)) // the pieces it was changed for, as they lay or fell
    const change = heap.filter((p) => !had(p) && p.from).map((p) => [p, parts(p)])
    const used = change.flatMap(([, list]) => list.map((p) => p.id)), rain = heap.filter((p) => !had(p) && !p.from)
    const small = new Map(change.flatMap(([, list]) => list.map((p) => [p.id, there(had(p) ?? p)])))
    const show = galaw(alk.current, {
      kind: c.kind, bill: c.kind === 'bill' && fresh.length > 0 && tulad(c.amount), resting: isWaiting(act.from, today), again: waiting, papel: c.kind === 'bill' && papel(c.amount), hold: hawak([...rain, ...change.flatMap(([, list]) => list.filter((p) => !had(p)))]),
      fell: fresh.map(tile),
      rain: [...change.flatMap(([, list]) => list.filter((p) => !had(p)).map((p) => small.get(p.id))), ...rain.map(here)],
      change: change.map(([p, list]) => ({ ...here(p), parts: list.map((q) => small.get(q.id)) })),
      slide: heap.filter((p) => had(p) && had(p).at !== p.at).map((p) => ({ ...here(p), box: box(had(p)) })),
      gone: [
        ...old.filter((p) => !used.includes(p.id) && !heap.some((q) => q.id === p.id)).reverse().map(there),
        ...open.filter((n) => pages[Math.max(page, 0)].some((x) => x.n === n)).map(tile),
      ].slice(0, 12),
    })
    // when a page is full, the next one comes by itself
    const t = more && next && fresh.length && home !== page && setTimeout(() => turnTo(home, 'smooth'), (show?.end ?? 0) + 500)
    const then = act.then && setTimeout(() => setLater(true), 4000)
    return () => { clearTimeout(t); clearTimeout(then); show?.clean() }
  }, [act])

  return (
    <main className={`bahay kulay--${c.kind} ${next ? 'may-hulog' : ''}`}>
      <Lila name="sulok" />
      <button type="button" className="alam" aria-label={PAANO.open} onClick={() => onOpen({ type: 'paano' })}><Icon name="info" /></button>
      <div className="itaas">
        <h1 className="pangalan" tabIndex={-1}><Pangalan c={c} onOpen={onOpen} /></h1>
        <p role="status"><span key={line} className={act || shaken ? 'bago' : undefined}>{line}</span></p>
      </div>
      <Alkansya kind={c.kind} amount={c.amount} waiting={waiting} ref={alk}>
        <section className="laman" aria-label={HOME.region}>
          <Amount n={saved} />
          <p className="target">{HOME.goal} <b>{peso(c.goal)}</b></p>
          <Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button>
          <div className="saan">
            <p aria-live="polite">{HOME.page(c, number(cells[0].n), number(cells.at(-1).n), number(c.circles.length))}</p>
            {more && <div className="tuldok">{pages.map((list, p) => <button key={p} type="button" aria-label={HOME.page(c, number(list[0].n), number(list.at(-1).n))} aria-current={p === at || undefined} onClick={() => turnTo(p, 'smooth')} />)}</div>}
          </div>
          <progress className="ip-sr" aria-label={HOME.meter} max="100" value={Math.floor(percent)} />
        </section>
        {board && <div className="sabi">
          <h2 className="ip-title2">{picks.length ? HOME.picked(picks.map((e) => peso(e.amount)).join(', ')) : HOME.pick}</h2>
          <p>{picks.length ? HOME.pickedLine : HOME.pickLine}</p>
        </div>}
        {!next && !board && <Note title={HOME.allIn} live="status">
          <p>{HOME.allInLine}</p>
          <Button wide onClick={onFinish}>{HOME.finishWith(saved)}</Button>
        </Note>}
        <Missed c={c} today={today} onFill={onFill} onOpen={onOpen} onFinish={onFinish} />
        <Tracker c={c} today={today} pages={pages} at={at} roll={roll} onFill={onFill} onOpen={onOpen}
          onTurn={(e) => { const p = Math.round(Math.abs(e.target.scrollLeft) / (e.target.clientWidth || 1)); if (pages[p]) setAt(p) }} />
        <Loose heap={heap} sum={loose(c)} />
      </Alkansya>
    </main>
  )
}

// The one main button: it drops what is due now, and stays under the thumb.
export function Drop({ c, today, onFill }) {
  const next = isFull(c) ? null : target(c, today)
  if (!next) return null
  const due = dueOf(c, next)
  const when = !due ? HOME.bill : due === today ? HOME.today : HOME.on(due)
  return (
    <button type="button" className="hulog" onClick={() => onFill(next.n)}>
      {c.kind === 'bill' ? <i className={`papel ${papel(c.amount)}`} /> : <img src={piso()} alt="" />}
      <span><b>{(due ? HOME.drop : HOME.hide)(next.amount)}</b> <small>{isa(c, next.n)}{kuwit()}{when}</small></span>
    </button>
  )
}

function Missed({ c, today, onFill, onOpen, onFinish }) {
  const open = missed(c, today)
  if (!open.length) return null
  const [oldest] = open
  const shown = target(c, today).n === oldest.n // the main button already offers this one
  return (
    <Note title={HOME.missed(open.length, open.reduce((a, x) => a + x.amount, 0))}>
      <p>{HOME.missedLine}</p>
      <div className="note__acts">
        {!shown && <Button look="quiet" small onClick={() => onFill(oldest.n)}>{HOME.dropOld(c, oldest)}</Button>}
        <Button look="quiet" small onClick={() => onOpen({ type: 'move' })}>{MOVE.title}</Button>
        {endDate(c) < today && <Button look="quiet" small onClick={onFinish}>{HOME.finishWith(total(c))}</Button>}
      </div>
    </Note>
  )
}

// The numbers stand in even rows and columns, and every page of an alkansya has the same ones. Money fills them from the bottom up.
function rows(count) {
  const across = count === 25 ? 5 : count <= 12 ? 4 : 6
  return { '--across': across, '--rows': Math.ceil(count / across) }
}
const place = (lay, i) => ({ gridArea: `${lay['--rows'] - Math.floor(i / lay['--across'])} / ${(i % lay['--across']) + 1}` })

const mukha = (i) => `mukha-${(i % 4) + 1}` // one of four ways a coin can lie
const kind = (c) => (c.kind === 'bill' ? `numero--papel ${papel(c.amount)}` : '')
function Tracker({ c, today, pages, at, roll, onFill, onOpen, onTurn }) {
  const done = filled(c)
  const next = target(c, today)
  const late = new Set(missed(c, today).map((x) => x.n))
  const board = c.kind === 'board'
  const lay = rows(pages[0].length)
  const describe = (x) => HOME.cell(board ? isa(c, x.n) : isa(c, x.n) + kuwit() + peso(x.amount), done.has(x.n), dueOf(c, x))
  const state = (x) => (done.has(x.n) ? 'is-done' : x.n === next?.n ? 'is-today' : late.has(x.n) ? 'is-missed' : '')
  return (
    <section className="mga-hulog" aria-label={HOME.drops} ref={roll} onScroll={onTurn} style={lay}>
      {pages.map((cells, p) => ( // only the page in view can be reached with a keyboard or a screen reader; the dots lead to the others
        <ul key={cells[0].n} className={`tumpok ${board ? 'tabla' : ''}`} aria-hidden={p !== at || undefined}>
          {cells.map((x, i) => (
            <li key={x.n} style={board ? undefined : place(lay, i)}>
              <button type="button" data-n={x.n} data-tunog={done.has(x.n) ? 'barya' : undefined} tabIndex={p === at ? undefined : -1} className={`numero ${kind(c)} ${mukha(i)} ${state(x)}`} aria-label={describe(x)}
                onClick={() => (done.has(x.n) ? onOpen({ type: 'entry', id: c.entries.find((e) => e.type === 'drop' && e.n === x.n).id }) : onFill(x.n))}><b>{ikli(numero(c, x.n))}</b></button>
            </li>
          ))}
        </ul>
      ))}
    </section>
  )
}

// What was added on top of the numbered drops: loose coins and bills at the bottom, worth exactly that much.
const looks = (p) => (!isPaper(p.v) ? `maluwag mukha-${lugar(p.at).face} ${p.v < 10 * money().step ? 'maluwag--maliit' : ''}` : `maluwag maluwag--papel mukha-${lugar(p.at).face} ${papel(p.v)}`)
const hawak = (list) => { const most = Math.max(0, ...list.map((p) => p.v)); return isPaper(most) && papel(most) } // what the hand brings: the biggest of them
const Loose = ({ heap, sum }) => {
  const high = taas(heap)
  return (
    <ul className="bunton" role="img" aria-label={high ? HOME.loose(sum) : undefined} aria-hidden={!high || undefined} style={{ '--heap': high }}>
      {heap.map((p) => {
        const { x, up, turn } = lugar(p.at)
        return <li key={p.id} className={looks(p)} style={{ left: `${(x / BUNTON) * 100}%`, bottom: `${(up / high) * 100}%`, zIndex: p.at, '--ikot': `${turn}deg` }}><b>{onLoose(p.v)}</b></li>
      })}
    </ul>
  )
}

// Full: first the closed alkansya, then the moment everyone waits for. early: opened before it was full, so only what is in it shows.
export function Full({ c, act, early, onFinish, onOpen }) {
  const [scene, setScene] = useState(!!early && kaya()) // it is being opened, for all to see
  const [opened, setOpened] = useState(!!early && !scene)
  const title = useRef(null), alk = useRef(null)
  const paper = c.kind === 'bill'
  useKalog(alk, c, opened)
  useEffect(() => {
    if (!opened) return
    title.current.focus({ preventScroll: true }); scrollTo(0, 0)
    if (!scene) { tunog(`${tela(c.kind)}-bukas`); tunog(paper ? 'papel' : 'barya-dami', 450); tunog('saya', 200) }
  }, [opened])
  useEffect(() => {
    const more = act ? total(c) - total(act.from) : 0
    rinig(c.kind, { out: more < 0, paper, into: more > 0, bill: paper && more > 0 && tulad(c.amount) })
    if (more > 0) tunog(paper ? 'papel' : 'barya-dami', 300)
  }, [act])
  const all = paper ? 25 : 30, lay = rows(all), inside = early ? filled(c).size : all, low = early && total(c) < c.goal / 2
  return (
    <main className={`bahay puno kulay--${c.kind} ${opened ? 'bukas-na' : ''} ${low ? 'konti' : ''}`}>
      <Lila name="sulok" from={1} />
      {scene && <Bukas c={c} early={early} onOpen={() => setOpened(true)} onEnd={() => setScene(false)} />}
      {opened && <Papelitos />}
      <div className="itaas">
        {opened && <Saya />}
        <h1 className="ip-title ip-title--xl" ref={title} tabIndex={-1}>{opened || early ? FULL.title2 : FULL.title}</h1>
        {!opened && !early && <p><b>{reached(c.goal - .01, c.goal, c.goal).join(' ')}</b> {FULL.line(c.name)}{openCount(c) > 0 && ` ${FULL.open}`}</p>}
      </div>
      <Alkansya ref={alk} kind={c.kind} top={opened && <img src={openPic(c, low)} alt="" />} className={opened ? 'bukas' : 'siksik'}>
        <section className="laman">
          <Amount n={total(c)} />
        </section>
        {opened
          ? <div className="sabi"><p>{FULL.line2(c)} {FULL.warn(c.name)}</p>
            <div className="mga-btn"><Button wide look="second" onClick={() => onOpen({ type: 'kard', c, early: early && total(c) < c.goal })}>{KARD.open}</Button><Button wide onClick={onFinish}>{early ? FULL.got : FULL.finish}</Button></div>
          </div>
          : <Button wide data-tunog="" onClick={() => (kaya() ? setScene(true) : setOpened(true))}>{KINDS[c.kind].open}</Button>}
        <div className="mga-hulog" style={lay} aria-hidden="true">
          <ul className="tumpok">{Array.from({ length: all }, (_, i) => <li key={i} style={place(lay, i)}><span className={`numero ${kind(c)} ${mukha(i)} ${i < inside ? 'is-done' : ''}`} /></li>)}</ul>
        </div>
        {early ? <Loose heap={barya(c)} sum={loose(c)} /> : <div className="paa"><Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button></div>}
      </Alkansya>
    </main>
  )
}
