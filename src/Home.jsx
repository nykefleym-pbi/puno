import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { barya, BUNTON, lugar, taas } from './barya.js'
import { dueOf, endDate, filled, hulogCount, isFull, loose, missed, openCount, streak, target, total } from './money.js'
import { ikli, kay, money, month, onLoose, peso } from './format.js'
import { numero } from './pera.js'
import { BADGES, FULL, HOME, KARD, KINDS, MOVE, PAANO, TANSAN, isa, kuwit, pakaliwa, reached, shake } from './wika.js'
import { ABOT, BOTE, HAND, ITAAS, TOP, isPaper, mayPapel, mayTatak, openPic, papel, piso, tansanPic, tulad } from './art.js'
import { galaw, rinig, uga } from './galaw.js'
import { bukasNg, kalog, tunog } from './tunog.js'
import { Mukha, TAAS, kahon, lugarNg } from './Kalendaryo.jsx'
import { Barya, DAMI } from './Bote.jsx'
import { longestOf, pagesOf } from './pahina.js'
import { pilas } from './pilas.js'
import { Button, Icon, Lila, Note } from './ui.jsx'
import { Bukas, Papelitos, Saya, kaya } from './Bukas.jsx'

// The alkansya itself: a top with its slot, over a body that is as tall as what is printed on it.
// top: what stands in for the still picture; amount: which bill the hand holds. The hand rests at the slot while a drop is waiting.
// The hand of the calendar holds a bill with tape on its back, and has the sleeve to reach every date.
// coins: the bottle is shown whole, with this many coins in it, and what is printed on it is its label.
export function Alkansya({ kind, amount, waiting, top, coins, className = '', children, ref }) {
  const whole = coins !== undefined
  return (
    <div className={`alk alk--${kind} ${whole ? 'bote' : ''} ${mayTatak() ? '' : 'walang-tatak'} ${className}`} ref={ref}>
      {whole && <><img className="bote__likod" src={BOTE[0]} alt="" /><Barya n={coins} /></>}
      <div className="alk__top">
        {whole ? <img className="bote__harap" src={BOTE[1]} alt="" /> : top || <img src={TOP[kind]} alt="" />}
        <div className="alk__slot" aria-hidden="true">
          <span className={`kamay ${waiting ? 'is-waiting' : 'is-wala'}`}><img src={ABOT[kind] ?? HAND[kind]} alt="" /><i className={`hawak ${mayPapel({ kind }) ? papel(amount) : 'hawak--piso'}`} /></span>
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

const antas = (c) => (total(c) >= c.goal ? DAMI : Math.min(DAMI - 1, Math.ceil((Math.max(0, total(c)) / c.goal) * DAMI))) // how many coins show in the bottle
const puno = (c) => (c.kind === 'bottle' ? new Set(Array.from({ length: antas(c) }, (_, i) => i + 1)) : filled(c)) // the places that show money
const maluwag = (c) => (c.kind === 'bottle' ? [] : barya(c)) // what lies loose under them; in a bottle it is all one
const pahina = (c, cells, all) => { // which hulog are on a page, and out of how many
  if (c.kind === 'dates') return month(dueOf(c, cells[0]).slice(0, 7))
  const number = (n) => ikli(numero(c, n))
  return HOME.page(c, number(cells[0].n), number(cells.at(-1).n), all ? number(c.circles.length) : undefined)
}

const isWaiting = (c, today) => {
  if (c.kind === 'bottle') return !c.entries.some((e) => e.type === 'extra' && e.date === today)
  if (c.kind === 'board') return !c.entries.some((e) => e.type === 'drop' && e.date === today)
  const next = target(c, today)
  return !!next && (next.slot === null || dueOf(c, next) <= today)
}

// Its name is also the way to the others.
export const Pangalan = ({ c, onOpen }) => (
  <button type="button" className="lipat" aria-haspopup="dialog" onClick={() => onOpen({ type: 'lipat' })}>{c.name}<Icon name="next" /></button>
)

const pader = (c) => (c.kind === 'dates' ? { className: 'pader', top: <img src={ITAAS} alt="" /> } : {}) // the calendar, whole, on its nail

export const Home = (props) => (isFull(props.c) ? <Full key={props.c.id} {...props} /> : <Open key={props.c.id} {...props} />)

// Shaking the phone shakes the alkansya, but not one behind a sheet.
function useKalog(alk, c, open, then) {
  useEffect(() => kalog(() => {
    if (document.querySelector('dialog[open]')) return
    const has = total(c) > 0, bills = has && mayPapel(c)
    uga(alk.current, { kind: c.kind, percent: open ? 50 : (total(c) / c.goal) * 100, bills, coins: has && (!bills || maluwag(c).some((p) => !isPaper(p.v))) })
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
  const alk = useRef(null), roll = useRef(null), stack = useRef(null)
  const heap = useMemo(() => maluwag(c), [c])
  const saved = total(c)
  const percent = Math.min(100, (saved / c.goal) * 100)
  const board = c.kind === 'board', bottle = c.kind === 'bottle'
  const picks = c.entries.filter((e) => e.type === 'drop' && e.date === today)
  const waiting = isWaiting(c, today)
  const row = next && next.slot !== null && !waiting ? streak(c, today) : 0 // once today's drop is in
  const cells = pages[at], more = pages.length > 1
  // the line under the name: what just went in or out, or else how it is going
  const line = (!shaken && ((later && act?.then) || (act?.text ?? (row > 2 && HOME.rest(row, dueOf(c, next)))))) || shake(percent, c.kind)
  useKalog(alk, c, false, () => setShaken(true))

  const dates = c.kind === 'dates'
  const turnTo = (p, behavior) => { if (stack.current) return stack.current.go(p, behavior === 'instant' ? 0 : undefined); const el = roll.current; if (el.scrollTo) el.scrollTo({ left: p * el.clientWidth * (pakaliwa() ? -1 : 1), behavior }); else setAt(p) }
  useLayoutEffect(() => { // it opens where you are
    if (dates && more) { stack.current = pilas(roll.current, home, setAt); return () => { stack.current.off(); stack.current = null } }
    if (home) turnTo(home, 'instant')
  }, [])
  useEffect(() => {
    if (!more || shown || act || !roll.current.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    shown = true
    if (dates) return void stack.current.silip()
    const to = (home === pages.length - 1) !== pakaliwa() ? '36px 0' : '-36px 0'
    for (const page of roll.current.children) page.animate({ translate: ['0 0', to, '0 0'] }, { duration: 1100, delay: 700, easing: 'ease-in-out' })
  }, [])

  // What changed since `act.from` is shown happening: numbers filled or opened again, and loose money that came, went or was changed.
  useLayoutEffect(() => {
    if (!act) return
    setShaken(false); setLater(false)
    const before = puno(act.from), after = puno(c), old = maluwag(act.from), gained = total(c) - total(act.from)
    const fresh = [...after].filter((n) => !before.has(n)), open = [...before].filter((n) => !after.has(n)).reverse()
    if (bottle && !fresh.length && !open.length && after.size) (gained > 0 ? fresh : open).push(after.size) // too little for another place: the top one moves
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
      kind: c.kind, bill: c.kind === 'bill' && fresh.length > 0 && tulad(c.amount), resting: isWaiting(act.from, today), again: waiting, papel: mayPapel(c) && papel(c.amount), hold: hawak([...rain, ...change.flatMap(([, list]) => list.filter((p) => !had(p)))]),
      fell: fresh.slice(-14).map(tile), // a big hulog in a bottle: the last ones are enough to see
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
    <main className={`bahay kulay--${c.kind} ${next || bottle ? 'may-hulog' : ''}`}>
      <Lila name="sulok" />
      <button type="button" className="alam" aria-label={PAANO.open} onClick={() => onOpen({ type: 'paano' })}><Icon name="info" /></button>
      <div className="itaas">
        <h1 className="pangalan" tabIndex={-1}><Pangalan c={c} onOpen={onOpen} /></h1>
        <p role="status"><span key={line} className={act || shaken ? 'bago' : undefined}>{line}</span></p>
      </div>
      <Alkansya kind={c.kind} amount={c.amount} waiting={waiting} coins={bottle ? antas(c) : undefined} ref={alk} {...pader(c)}>
        <section className="laman" aria-label={HOME.region}>
          <Amount n={saved} />
          <p className="target">{HOME.goal} <b>{peso(c.goal)}</b></p>
          <Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button>
          <div className="saan">
            <p aria-live="polite">{bottle ? HOME.count(hulogCount(c), 0) : pahina(c, cells, true)}</p>
            {more && <div className="tuldok">{pages.map((list, p) => <button key={p} type="button" aria-label={pahina(c, list)} aria-current={p === at || undefined} onClick={() => turnTo(p, 'smooth')} />)}</div>}
          </div>
          <progress className="ip-sr" aria-label={HOME.meter} max="100" value={Math.floor(percent)} />
        </section>
        {board && <div className="sabi">
          <h2 className="ip-title2">{picks.length ? HOME.picked(picks.map((e) => peso(e.amount)).join(', ')) : HOME.pick}</h2>
          <p>{picks.length ? HOME.pickedLine : HOME.pickLine}</p>
        </div>}
        {!next && !board && !bottle && <Note title={HOME.allIn} live="status">
          <p>{HOME.allInLine}</p>
          <Button wide onClick={onFinish}>{HOME.finishWith(saved)}</Button>
        </Note>}
        <Missed c={c} today={today} onFill={onFill} onOpen={onOpen} onFinish={onFinish} />
        {!bottle && <Tracker c={c} today={today} pages={pages} at={at} roll={roll} onFill={onFill} onOpen={onOpen}
          onTurn={dates ? undefined : (e) => { const p = Math.round(Math.abs(e.target.scrollLeft) / (e.target.clientWidth || 1)); if (pages[p]) setAt(p) }} />}
        <Loose heap={heap} sum={loose(c)} />
      </Alkansya>
    </main>
  )
}

// The one main button: it drops what is due now, and stays under the thumb.
export function Drop({ c, today, onFill, onOpen }) {
  if (c.kind === 'bottle' && !isFull(c)) return (
    <button type="button" className="hulog" data-tunog="barya" onClick={() => onOpen({ type: 'barya' })}>
      <img src={piso()} alt="" /><span><b>{HOME.coins}</b> <small>{HOME.coinsLine}</small></span>
    </button>
  )
  const next = isFull(c) ? null : target(c, today)
  if (!next) return null
  const due = dueOf(c, next)
  const when = !due ? HOME.bill : due === today ? HOME.today : HOME.on(due)
  return (
    <button type="button" className="hulog" onClick={() => onFill(next.n)}>
      {mayPapel(c) ? <i className={`papel ${papel(c.amount)}`} /> : <img src={piso()} alt="" />}
      <span><b>{(c.kind === 'dates' ? HOME.stick : mayPapel(c) ? HOME.hide : HOME.drop)(next.amount)}</b> <small>{isa(c, next.n)}{(c.kind !== 'dates' || due === today) && kuwit() + when}</small></span>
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
const kind = (c) => (mayPapel(c) ? `numero--papel ${papel(c.amount)}` : '')

// One month on the wall. The page is a drawing; over each date that is a hulog lies a button, and once it is in, a folded bill.
function Buwan({ c, cells, now, late, children, ...rest }) {
  const ym = dueOf(c, cells[0]).slice(0, 7), day = (x) => Number(dueOf(c, x).slice(8)), mine = new Map(cells.map((x) => [day(x), x]))
  const today = cells.find((x) => x.n === now), missed = late ? cells.filter((x) => late.has(x.n)) : []
  return (
    <div className="buwanan" {...rest}>
      <svg viewBox={`0 0 420 ${TAAS}`} aria-hidden="true"><Mukha ym={ym} today={today && day(today)} late={missed.map(day).join()} mine={cells.map(day).join()} /></svg>
      <ul>
        {lugarNg(ym).all.filter((p) => mine.has(p.d)).map((p) => <li key={p.d} className={p.half ? `hati hati--${p.half}` : undefined} style={kahon(p)}>{children(mine.get(p.d), p.d)}</li>)}
      </ul>
    </div>
  )
}

function Tracker({ c, today, pages, at, roll, onFill, onOpen, onTurn }) {
  const done = filled(c)
  const next = target(c, today)
  const late = new Set(missed(c, today).map((x) => x.n))
  const board = c.kind === 'board'
  const dates = c.kind === 'dates', lay = dates ? undefined : rows(pages[0].length)
  const describe = (x) => HOME.cell(board ? isa(c, x.n) : isa(c, x.n) + kuwit() + peso(x.amount), done.has(x.n), dates ? null : dueOf(c, x))
  const state = (x) => (done.has(x.n) ? 'is-done' : x.n === next?.n ? 'is-today' : late.has(x.n) ? 'is-missed' : '')
  const cell = (p) => (x, text, i = x.n) => (
    <button type="button" data-n={x.n} data-tunog={done.has(x.n) ? 'barya' : undefined} tabIndex={p === at ? undefined : -1} className={`numero ${kind(c)} ${dates ? 'petsa' : ''} ${mukha(i)} ${state(x)}`} aria-label={describe(x)}
      onClick={() => (done.has(x.n) ? onOpen({ type: 'entry', id: c.entries.find((e) => e.type === 'drop' && e.n === x.n).id }) : onFill(x.n))}><b>{text}</b></button>
  )
  return (
    <section className={`mga-hulog ${dates ? 'kalendaryo' : ''}`} aria-label={HOME.drops} ref={roll} onScroll={onTurn} style={lay}>
      {pages.map((cells, p) => (dates ? <Buwan key={cells[0].n} c={c} cells={cells} now={next?.n} late={late} aria-hidden={p !== at || undefined}>{(x, d) => cell(p)(x, d)}</Buwan> : // only the page in view can be reached with a keyboard or a screen reader; the dots lead to the others
        <ul key={cells[0].n} className={`tumpok ${board ? 'tabla' : ''}`} aria-hidden={p !== at || undefined}>
          {cells.map((x, i) => (
            <li key={x.n} style={board ? undefined : place(lay, i)}>
              {cell(p)(x, ikli(numero(c, x.n)), i)}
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
  const paper = mayPapel(c)
  useKalog(alk, c, opened)
  useEffect(() => {
    if (!opened) return
    title.current.focus({ preventScroll: true }); scrollTo(0, 0)
    if (!scene) { tunog(bukasNg(c.kind)); tunog(paper ? 'papel' : 'barya-dami', 450); tunog('saya', 200) }
  }, [opened])
  useEffect(() => {
    const more = act ? total(c) - total(act.from) : 0
    rinig(c.kind, { out: more < 0, paper, into: more > 0, bill: c.kind === 'bill' && more > 0 && tulad(c.amount) })
    if (more > 0) tunog(paper ? 'papel' : 'barya-dami', 300)
  }, [act])
  const all = paper ? 25 : 30, lay = rows(all), inside = early ? filled(c).size : all, done = filled(c), low = early && total(c) < c.goal / 2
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
      <Alkansya ref={alk} kind={c.kind} coins={c.kind === 'bottle' && !opened ? (early ? antas(c) : DAMI) : undefined} {...(opened ? { top: <img src={openPic(c, low)} alt="" />, className: 'bukas' } : { ...pader(c), className: `siksik ${pader(c).className ?? ''}` })}>
        <section className="laman">
          <Amount n={total(c)} />
        </section>
        {opened
          ? <div className="sabi"><p>{FULL.line2(c)} {FULL.warn(c.name)}</p>
            <div className="mga-btn"><Button wide look="second" onClick={() => onOpen({ type: 'kard', c, early: early && total(c) < c.goal })}>{KARD.open}</Button><Button wide onClick={onFinish}>{early ? FULL.got : FULL.finish}</Button></div>
          </div>
          : <Button wide data-tunog="" onClick={() => (kaya() ? setScene(true) : setOpened(true))}>{KINDS[c.kind].open}</Button>}
        {c.kind === 'bottle' ? null : c.kind === 'dates' ? <div className="mga-hulog kalendaryo" aria-hidden="true">
          <Buwan c={c} cells={longestOf(pagesOf(c))}>{(x, d) => <span className={`numero petsa ${kind(c)} ${mukha(x.n)} ${!opened && (!early || done.has(x.n)) ? 'is-done' : ''}`}><b>{d}</b></span>}</Buwan>
        </div> : <div className="mga-hulog" style={lay} aria-hidden="true">
          <ul className="tumpok">{Array.from({ length: all }, (_, i) => <li key={i} style={place(lay, i)}><span className={`numero ${kind(c)} ${mukha(i)} ${i < inside ? 'is-done' : ''}`} /></li>)}</ul>
        </div>}
        {early ? <Loose heap={maluwag(c)} sum={loose(c)} /> : <div className="paa"><Button look="pill" onClick={() => onOpen({ type: 'money' })}>{HOME.more}</Button></div>}
      </Alkansya>
    </main>
  )
}
