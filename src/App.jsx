import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { addMoney, amend, endDate, fill, isFull, missed, nahulog, peak, streak, toISO, total } from './money.js'
import { APP, BADGES, COMMON, DONE, ENTRY, HOME, KINDS, LIPAT, LIST, MONEY, MOVE, REMIND, SETTINGS, TABS, TANSAN, TIPS, UNLIMITED, CODE, WARN, WIKA, LANGUAGES, dropped, handa, kuwit, reached, setWika, wika } from './wika.js'
import { brief, buwan, kay, nameOf, now, peso, setMoney } from './format.js'
import { peraOf } from './pera.js'
import { schedule } from './calendar.js'
import { BRASO, DALIRI, LOGO, LOLA, SIMULA, TUBO, mayTatak, tansanPic } from './art.js'
import { MAX, forget, keep, load, parse, resume, running, save, shelve, start } from './store.js'
import { nextTansan, tansan } from './tansan.js'
import { PRICE, configured, forSale, useUnlimited, watch } from './unlimited.js'
import { pahina, payag, tahimik, tigil, tunog } from './tunog.js'
import { Alert, Button, Dialog, Icon, Lila, Note, Sheet } from './ui.jsx'
import { Kard } from './Kard.jsx'
import { Pick, Setup } from './Setup.jsx'
import { Amount, Drop, Full, Home, Next, Pangalan } from './Home.jsx'
import { Barya, Earlier, Entries, Entry, Lipat, Mga, Money, Move, Paano, Reminder, Wika, byMonth } from './Sheets.jsx'
import { Code, Recover, Unlimited, inPiso } from './Unlimited.jsx'

const listen = (event, target = window) => (run) => { target.addEventListener(event, run); return () => target.removeEventListener(event, run) }
const onHash = listen('hashchange')
const onWake = listen('visibilitychange', document) // so a phone left open overnight moves to the new day
const useHash = () => useSyncExternalStore(onHash, () => location.hash.slice(1))
const useToday = () => useSyncExternalStore(onWake, () => toISO(new Date()))

// Chrome hands over its "install" prompt once, early, so it's kept until someone asks for it.
let installPrompt = null
const installSubs = new Set()
const setInstall = (e) => { installPrompt = e; installSubs.forEach((f) => f()) }
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); setInstall(e) })
window.addEventListener('appinstalled', () => setInstall(null))
const useInstall = () => useSyncExternalStore((f) => { installSubs.add(f); return () => installSubs.delete(f) }, () => installPrompt)
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true

export default function App() {
  const [state, setState] = useState(load)
  const [sheet, setSheet] = useState(null)
  const [toast, setToast] = useState(null)
  const [act, setAct] = useState(null) // the money that just moved, so Home can show it: { from: the alkansya before, text, then: what is said after that }
  const [early, setEarly] = useState(null) // one that was opened before it was full, while they look at what was in it
  const [kept, setKept] = useState(true)
  const [badFile, setBadFile] = useState(null)
  const [, setHere] = useState(null) // the language that was fetched last, so the screen is drawn again in it
  const view = useHash()
  const today = useToday()
  const { active: c, past, settings } = state
  const mine = running(state)
  setWika(settings.wika) // before anything below is drawn, since all of it reads its words and its money sign from there
  const unlimited = useUnlimited()
  const max = unlimited.owned ? Infinity : MAX
  const toUnlimited = forSale() && (() => setSheet({ type: 'unlimited' }))

  useEffect(() => setKept(save(state)), [state])
  useEffect(watch, [])
  // Back from the gateway's page. What the address says only decides which screen to show: the server decides if it was paid.
  useEffect(() => {
    const back = new URLSearchParams(location.search).get('bayad')
    if (!back) return
    history.replaceState(null, '', location.pathname + location.hash)
    if (forSale()) setSheet({ type: 'unlimited', back })
  }, [])
  const had = useRef(unlimited.owned)
  useEffect(() => {
    if (unlimited.owned && !had.current && !sheet) setToast(UNLIMITED.doneToast)
    had.current = unlimited.owned
  }, [unlimited.owned])
  useEffect(() => listen('storage')((e) => { if (e.key === 'puno') setState(load()) }), [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(t)
  }, [toast])
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    setAct(null) // so the last coin doesn't drop again each time Home opens
    scrollTo(0, 0)
    document.querySelector('h1')?.focus({ preventScroll: true })
  }, [view])

  const close = () => setSheet(null)
  const change = (next, text) => { setState(next); setToast(text ?? null); close() }
  const changeActive = (active, text) => change({ ...state, active }, text)
  const moveMoney = (active, text) => { const [said = text, then] = reached(peak(c), total(active), c.goal); setAct({ from: c, text: said, then }); changeActive(active) }
  const set = (more) => setState({ ...state, settings: { ...settings, ...more } })

  const onFill = (n) => payag(() => {
    const next = fill(c, n, today, now())
    if (next === c) return
    moveMoney(next, dropped(next.entries.at(-1).amount, next.entries.length, streak(next, today)))
    navigator.storage?.persist?.() // asks the browser not to clear the record when space runs low
  })
  const onBarya = (sum) => payag(() => { // coins for the bottle
    const next = addMoney(c, 'extra', sum, today, '', now())
    moveMoney(next, dropped(sum, next.entries.length, streak(next, today)))
    navigator.storage?.persist?.()
  })
  const begin = (challenge) => { setState(start(state, challenge)); setToast(null); setAct(null); setSheet({ type: 'kard', c: challenge, start: true }); location.replace('#') }
  const go = (next, text) => { setAct(null); change(next, text); location.replace('#') } // to the alkansya
  const backedUp = () => { setState((s) => ({ ...s, settings: { ...s.settings, lastBackup: today } })); setToast(DONE.backup); close() }
  const backUp = async () => {
    const name = `puno-backup-${today}.json`
    const saved = await keep(name, 'application/json', JSON.stringify({ ...state, settings: { ...settings, lastBackup: today } }, null, 1))
    if (saved) backedUp()
    else if (saved === null) setSheet({ type: 'backup', name })
  }
  const restore = async (file) => {
    setBadFile(null)
    try {
      const next = parse(await file.text())
      if (c || past.length) setSheet({ type: 'restore', next })
      else change(next, DONE.restored)
    } catch (problem) { setBadFile(problem.message) }
  }
  const finish = () => change(shelve(state, 'finished'), DONE.finished)
  const openEarly = () => { if (total(c)) setEarly(c); go(shelve(state, 'finished'), total(c) ? null : DONE.finished) }
  const onDelete = (id) => {
    let next = null
    try { next = amend(c, id) } catch { /* that money was taken out since */ }
    setSheet({ type: 'burahin', next, entry: c.entries.find((e) => e.id === id) })
  }

  const setup = mine.length < max && (view === 'pick' ? <Pick /> : KINDS[view] ? <Setup key={view} kind={view} today={today} onStart={begin} /> : null)
  const tab = ['tansan', 'history', 'settings'].includes(view) && (c || past.length) ? view : 'home'
  const caps = tansan(state, today)
  setMoney(setup ? settings : (tab === 'home' && early) || c || settings)
  const page = setup ? view : tab !== 'home' ? tab : (early ?? c)?.kind
  useEffect(() => tahimik(!!settings.tahimik), [settings.tahimik])
  useEffect(() => { // when it cannot be fetched, the words stay as they are, and the next time the app opens it tries again
    let still = true
    handa(settings.wika).then(() => still && setHere(settings.wika)).catch(() => {})
    return () => { still = false }
  }, [settings.wika])
  useLayoutEffect(() => { const { lang, dir = 'ltr', title } = LANGUAGES[wika()]; Object.assign(document.documentElement, { lang, dir }); document.title = title }, [wika()])
  useEffect(() => { pahina(page); return tigil }, [view, page, c?.id])
  // What comes up by itself: the reminder, until this alkansya has one, and once, after the first drop has landed, the home screen.
  const quiet = tab === 'home' && !setup && !sheet && !early && c && !isFull(c)
  const must = quiet && !c.paalala && !!schedule(c, today)
  const tips = quiet && !must && !settings.tipsDone && c.entries.length > 0 && !installed()
  useEffect(() => {
    if (!must && !tips) return
    const t = setTimeout(() => setSheet({ type: must ? 'reminder' : 'tips', must }), act ? 2600 : 700)
    return () => clearTimeout(t)
  }, [must, tips, act, c?.id])
  const stopped = past.filter((x) => x.status === 'stopped')
  const problems = <>
    {!kept && <Note kind="bad" live="alert" title={WARN.notSaved}><p>{WARN.notSavedText}</p><Button look="danger" small onClick={backUp}>{WARN.notSavedAct}</Button></Note>}
    {badFile && <Note kind="bad" live="alert" title={WARN.badFile}><p>{badFile} {WARN.unchanged}</p></Note>}
  </>

  if (setup) return setup
  return (
    <>
      <div className="top-notes">{problems}</div>
      {tab === 'home' && (early ? <Full c={early} early onOpen={setSheet} onFinish={() => setEarly(null)} /> : c
        ? <Home c={c} today={today} act={act} onFill={onFill} onOpen={setSheet} onFinish={() => (isFull(c) ? finish() : setSheet({ type: 'finish' }))} />
        : past.length > 0 ? <Again paused={stopped.length > 0} onOpen={setSheet} /> : <Welcome onOpen={setSheet} onRestore={restore} />)}
      {tab === 'tansan' && <Caps c={c} today={today} caps={caps} />}
      {tab === 'history' && <History c={c} past={past} onOpen={setSheet} onDelete={onDelete} />}
      {tab === 'settings' && <Settings unlimited={unlimited} c={c} today={today} settings={settings} onOpen={setSheet} onSet={set} onBackUp={backUp} onRestore={restore} />}

      <div className="dock">
        {toast && <div className="ip-toast" role="status" key={toast}>{toast}</div>}
        {tab === 'home' && !early && c && <Drop c={c} today={today} onFill={onFill} onOpen={setSheet} />}
        {(c || past.length > 0) && <Tabs tab={tab} />}
      </div>

      {sheet?.type === 'money' && <Money c={c} today={today} onChange={moveMoney} onClose={close} />}
      {sheet?.type === 'barya' && <Barya onDrop={onBarya} onClose={close} />}
      {sheet?.type === 'kard' && <Kard c={sheet.c} start={sheet.start} early={sheet.early} onClose={close} />}
      {sheet?.type === 'paano' && <Paano c={c} many={unlimited.owned} onClose={close} />}
      {sheet?.type === 'lipat' && <Lipat list={mine} now={c?.id} full={mine.length >= max} onUnlimited={toUnlimited} onPick={(id) => { setAct(null); change(resume(state, id, max)) }} onOld={stopped.length > 0 && (() => setSheet({ type: 'ituloy' }))} onClose={close} />}
      {sheet?.type === 'ituloy' && <Sheet title={LIPAT.old} onClose={close}><Mga list={stopped} onPick={(id) => go(resume(state, id, max), DONE.resumed)} /></Sheet>}
      {sheet?.type === 'unlimited' && <Unlimited s={unlimited} full={mine.length >= MAX} back={sheet.back} onOpen={setSheet} onClose={close} />}
      {sheet?.type === 'code' && <Code again={unlimited.code} onClose={close} />}
      {sheet?.type === 'recover' && <Recover onDone={() => setSheet({ type: 'unlimited' })} onClose={close} />}
      {sheet?.type === 'wika' && <Wika settings={settings} onSet={set} onClose={close} />}
      {sheet?.type === 'tips' && <Tips onClose={() => { set({ tipsDone: true }); close() }} />}
      {sheet?.type === 'backup' && <Alert good title={WARN.backup} text={WARN.backupText(sheet.name)} keep={WARN.backupKeep} act={WARN.backupAct} onClose={close} onAct={backedUp} />}
      {sheet?.type === 'stop' && <Alert title={WARN.stop(c.name)} text={WARN.stopText} keep={WARN.stopKeep} act={WARN.stopAct} onClose={close} onAct={() => go(shelve(state, 'stopped'), DONE.stopped(c.name))} />}
      {sheet?.type === 'early' && <Alert title={WARN.early(c.name)} text={WARN.earlyText(c, total(c))} keep={WARN.earlyKeep} act={WARN.earlyAct} onClose={close} onAct={openEarly} />}
      {sheet?.type === 'burahin' && <Alert title={WARN.entry(ENTRY.title(c, sheet.entry), peso(sheet.entry.amount))} text={sheet.next ? WARN.entryText(sheet.entry) : MONEY.spent}
        keep={WARN.deleteKeep} act={sheet.next && WARN.deleteAct} onClose={close} onAct={() => changeActive(sheet.next, ENTRY.deleted)} />}
      {sheet?.type === 'finish' && <Alert title={WARN.finish(c.name)} text={WARN.finishText} keep={WARN.finishKeep} act={WARN.finishAct} onClose={close} onAct={finish} />}
      {sheet?.type === 'entry' && <Entry c={c} id={sheet.id} today={today} onChange={changeActive} onDelete={() => onDelete(sheet.id)} onClose={close} />}
      {sheet?.type === 'move' && <Move c={c} today={today} onChange={changeActive} onClose={close} />}
      {sheet?.type === 'reminder' && <Reminder c={c} today={today} time={settings.time} must={sheet.must} onClose={close}
        onSet={(time) => change({ ...state, active: { ...c, paalala: time }, settings: { ...settings, time } })} />}
      {sheet?.type === 'earlier' && <Earlier c={past.find((x) => x.id === sheet.id)} busy={mine.length >= max} onUnlimited={toUnlimited} onClose={close}
        onResume={() => go(resume(state, sheet.id, max), DONE.resumed)} onDelete={() => setSheet({ type: 'delete', id: sheet.id })} />}
      {sheet?.type === 'delete' && <Alert title={WARN.delete(past.find((x) => x.id === sheet.id).name)} text={WARN.deleteText}
        keep={WARN.deleteKeep} act={WARN.deleteAct} onClose={close} onAct={() => change(forget(state, sheet.id))} />}
      {sheet?.type === 'restore' && <Alert title={WARN.replace} text={kay(sheet.next.active, () => WARN.replaceText(sheet.next.active, sheet.next.active && total(sheet.next.active)))}
        keep={WARN.replaceKeep} act={WARN.replaceAct} onClose={close} onAct={() => change(sheet.next)} />}
    </>
  )
}

const Tabs = ({ tab }) => (
  <nav className="ip-tabs" aria-label="Menu">
    {TABS.map(([id, label, icon]) => (
      <a key={id} className="ip-tab" href={`#${id}`} aria-current={tab === id ? 'page' : undefined} onClick={(e) => { e.preventDefault(); location.replace(`#${id}`) }}>
        <Icon name={icon} />{label}
      </a>
    ))}
  </nav>
)

const FilePick = ({ className, onFile, children }) => (
  <label className={className}>
    <input className="ip-sr" type="file" onChange={(e) => { if (e.target.files[0]) onFile(e.target.files[0]); e.target.value = '' }} />
    {children}
  </label>
)

// The language and the currency are here too, since there is no Settings before the first alkansya.
const Welcome = ({ onOpen, onRestore }) => (
  <main className="simula">
    <button type="button" className="simula__wika" aria-label={`${WIKA.title} / ${WIKA.both}`} aria-haspopup="dialog" onClick={() => onOpen({ type: 'wika' })}><Icon name="wika" />{wika().toUpperCase()}</button>
    <img className="simula__logo" src={LOGO} alt={APP.name} />
    <div className="simula__pic" role="img" aria-label={APP.heroAlt}>
      {/* she, the fingers behind the coin, the coin, then her hand: the last three move as one arm */}
      <div className={`eksena ${mayTatak() ? '' : 'walang-tatak'}`}>
        <Lila name="babae" />
        <img src={SIMULA} alt="" />
        <img className="braso" src={DALIRI} alt="" />
        <i className="butas"><i className="braso"><i className="kusing" /></i></i>
        <img className="braso" src={BRASO} alt="" />
      </div>
    </div>
    <h1 className="ip-title" tabIndex={-1}>{APP.title[0]} <span>{APP.title[1]}</span></h1>
    <p><b>{APP.pitch[0]}</b> {APP.pitch[1]}</p>
    <a className="ip-btn ip-btn--lila" href="#pick"><Icon name="play" />{APP.start}<Icon name="arrow" /></a>
    <FilePick className="ip-btn simula__balik" onFile={onRestore}><Icon name="cloud" />{APP.restore}</FilePick>
    <div className="simula__tubo"><Lila name="burol" /><img src={TUBO} alt="" /></div>
  </main>
)

const Again = ({ paused, onOpen }) => (
  <main className="isapa">
    <div className="isapa__lola"><Lila name="lola" /><img src={LOLA} alt={APP.lolaAlt} /></div>
    <div>
      <h1 className="ip-title ip-title--xl" tabIndex={-1}>{APP.again}</h1>
      <div className="mga-btn">
        {paused && <Button wide onClick={() => onOpen({ type: 'ituloy' })}>{APP.againOld}</Button>}
        <a className={`ip-btn ip-btn--wide ${paused ? 'ip-btn--second' : ''}`} href="#pick">{APP.againNew}</a>
      </div>
    </div>
  </main>
)

// null: it is on the home screen already; undefined: this browser leaves it to them
function useAddToHome() {
  const prompt = useInstall()
  if (installed()) return null
  return prompt ? async () => { prompt.prompt(); await prompt.userChoice; setInstall(null) } : undefined
}

function Tips({ onClose }) {
  const add = useAddToHome()
  return (
    <Dialog className="alert" label={TIPS.title} onClose={onClose}>
      <div className="ip-alert">
        <img className="icon" src="/icon-192.png" alt="" />
        <h2 className="pangalan">{TIPS.title}</h2>
        <p>{TIPS.text}{COMMON.dot}</p>
        {add ? <Button wide onClick={async () => { await add(); onClose() }}>{TIPS.add}</Button> : <p className="ip-note">{/iPhone|iPad/.test(navigator.userAgent) ? TIPS.iphone : TIPS.android}</p>}
        <Button look="quiet" wide onClick={onClose}>{TIPS.later}</Button>
      </div>
    </Dialog>
  )
}

// A tap flips a tansan into the air, and it lands spinning. One that is not theirs yet only rattles.
function pitik(e, got) {
  tigil()
  tunog('tansan-1', 0, got ? 1.4 : .8)
  if (got) { tunog('tansan-2', 560, 1.4); tunog('tansan-3', 640, 1.2) } else tunog('tansan-1', 130, .5)
  const cap = e.currentTarget.querySelector('img')
  if (!cap.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (const a of cap.getAnimations()) a.cancel()
  const pose = (offset, up, flip, tilt, easing) => ({ offset, easing, transform: `perspective(420px) translateY(${up}px) rotateX(${flip}deg) rotate(${tilt}deg)` })
  if (got) cap.animate([
    pose(0, 0, 0, 0, 'cubic-bezier(.2, .7, .4, 1)'), pose(.3, -74, 540, 8, 'cubic-bezier(.6, 0, .8, .5)'), pose(.56, 0, 1080, 14, 'ease-out'),
    pose(.66, -13, 1062, -9, 'ease-in'), pose(.75, 0, 1080, 7, 'ease-out'), pose(.82, 0, 1092, -5, 'ease-in-out'), pose(.9, 0, 1074, 3, 'ease-in-out'), pose(1, 0, 1080, 0),
  ], 1000)
  else cap.animate({ rotate: ['0deg', '-9deg', '8deg', '-6deg', '3deg', '0deg'] }, 380)
}

// about how wide words are, in letter heights: a Chinese or Japanese letter is as wide as it is high
const lapad = (text) => [...text].reduce((a, x) => a + (x > '\u2e80' ? 1.02 : .56), 0)

function Caps({ c, today, caps }) {
  const next = c && nextTansan(caps)
  const row = c && endDate(c) ? streak(c, today) : 0
  return (
    <main className="screen">
      <Lila name="sulok" />
      <h1 className="ip-title" tabIndex={-1}>{TANSAN.title}</h1>
      <p>{TANSAN.line}</p>
      {(next || row > 1) && <section className={`banda hugis kulay--${c.kind}`}>
        {row > 1 && <div><span className="halaga salita" style={{ '--n': Math.max(4.9, lapad(TANSAN.row(row))) }}>{TANSAN.row(row)}</span><p>{TANSAN.rowLine}</p></div>}
        {next && <Next t={next} />}
      </section>}
      <section>
        <h2 className="ip-title2">{TANSAN.count(caps.filter((t) => t.got).length, caps.length)}</h2>
        <ul className="tansan">
          {caps.map(({ id, got }) => (
            <li key={id}><button type="button" data-tunog="" onClick={(e) => pitik(e, got)}><img src={tansanPic(got ? id : 'wala')} alt={got ? TANSAN.got : TANSAN.not} /><b>{BADGES[id].name}</b><small>{BADGES[id].how}</small></button></li>
          ))}
        </ul>
      </section>
    </main>
  )
}

// A tap knocks the stacks over, and the coins hop back up one after another.
function kalat(e) {
  tigil()
  tunog('barya-dami', 180)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (const [s, li] of [...e.currentTarget.children].entries()) {
    const coins = [...li.querySelectorAll('i')], { left, right } = coins[0].getBoundingClientRect(), wide = (coins.length - 1) * 9 + 6
    const inward = Math.max(0, wide - left) - Math.max(0, right + wide - document.documentElement.clientWidth) // so no coin falls off the screen
    for (const [i, coin] of coins.entries()) {
      const side = inward + (i - (coins.length - 1) / 2) * 17 + ((i * 7 + s * 3) % 5) - 2, down = i * 8 // to where the lowest one stands
      const falls = 260 + i * 25, hops = 620 + s * 60 + i * 95, lands = hops + 270, all = lands + 130
      const at = (ms, x, y, turn, easing) => ({ offset: ms / all, translate: `${x}px ${y}px`, rotate: `${turn}deg`, easing })
      for (const a of coin.getAnimations()) a.cancel()
      tunog('barya', lands, .5, .92 + i * .04)
      coin.animate([
        at(0, 0, 0, 0, 'ease-in'), at(falls, side, down, side / 3, 'ease-out'), at(falls + 70, side * 1.06, down - 5, side / 4, 'ease-in'), at(falls + 140, side * 1.08, down, side / 5, 'linear'),
        at(hops, side * 1.08, down, side / 5, 'ease-out'), at(hops + 150, side * .35, -34, -side / 6, 'ease-in'), at(lands, 0, 0, 0, 'ease-out'), at(lands + 60, 0, -3, 0, 'ease-in'), at(all, 0, 0, 0),
      ], all)
    }
  }
}

// A stack of coins for each of the last months, tallest where the most went in.
function Stacks({ c }) {
  const months = byMonth(c).slice(0, 6).reverse().map(([key, list]) => [key, list.reduce((a, e) => a + (e.type === 'out' ? 0 : e.amount), 0)]).filter(([, sum]) => sum)
  const most = Math.max(...months.map(([, sum]) => sum))
  if (!months.length) return null
  return (
    <ul className="patong" aria-label={LIST.each} onClick={kalat}>
      {months.map(([key, sum]) => (
        <li key={key}>
          <span aria-hidden="true">{Array.from({ length: Math.max(1, Math.round((sum / most) * 8)) }, (_, i) => <i key={i} />)}</span>
          <b>{brief(sum)}</b><small>{buwan(key)}</small>
        </li>
      ))}
    </ul>
  )
}

const History = ({ c, past, onOpen, onDelete }) => {
  const earlier = past.filter((x) => x.status !== 'active')
  return (
  <main className="screen">
    <Lila name="sulok" from={1} />
    <h1 className="ip-title" tabIndex={-1}>{LIST.title}</h1>
    <p>{LIST.line}</p>
    {c && <section aria-label={c.name}>
      <header className={`banda hugis kulay--${c.kind}`}><h2><Pangalan c={c} onOpen={onOpen} /></h2><Amount n={total(c)} /><Stacks c={c} /></header>
      {c.entries.length > 0 && <p className="ip-note">{LIST.slide}</p>}
      <Entries c={c} onPick={(id) => onOpen({ type: 'entry', id })} onDelete={onDelete} />
    </section>}
    {earlier.length > 0 && <section aria-label={LIST.earlier}>
      <h2 className="ip-title2">{LIST.earlier}</h2>
      <Mga list={earlier} onPick={(id) => onOpen({ type: 'earlier', id })} />
    </section>}
  </main>
  )
}

// red: it ends the saving
const Row = ({ icon, title, sub, red, onClick }) => (
  <li>
    <button type="button" className={`row ${red ? 'row--pula' : ''}`} onClick={onClick}>
      <Tile icon={icon} /><span><b>{title}</b>{sub && <small>{sub}</small>}</span><Icon name="next" />
    </button>
  </li>
)

const Tile = ({ icon }) => <span className="tile"><Icon name={icon} /></span>

function Settings({ unlimited, c, today, settings, onOpen, onSet, onBackUp, onRestore }) {
  const add = useAddToHome()
  return (
    <main className="screen">
      <Lila name="sulok" from={2} />
      <h1 className="ip-title" tabIndex={-1}>{SETTINGS.title}</h1>
      {c && <section>
        <header className={`banda hugis kulay--${c.kind}`}><h2><Pangalan c={c} onOpen={onOpen} /></h2><p>{LIST.of(total(c), c.goal)}{COMMON.dot || ' ·'} {HOME.count(nahulog(c), c.circles.length)}{COMMON.dot}</p></header>
        <ul className="grupo">
          <Row icon="bell" title={REMIND.title} sub={REMIND.row(c.paalala)} onClick={() => onOpen({ type: 'reminder' })} />
          {missed(c, today).length > 0 && <Row icon="usog" title={MOVE.title} sub={MOVE.row} onClick={() => onOpen({ type: 'move' })} />}
          <Row red icon="pahinga" title={SETTINGS.stop} sub={SETTINGS.stopSub} onClick={() => onOpen({ type: 'stop' })} />
          {!isFull(c) && <Row red icon="bukas" title={SETTINGS.early} sub={SETTINGS.earlySub} onClick={() => onOpen({ type: 'early' })} />}
        </ul>
      </section>}
      <ul className="grupo">
        <Row icon="wika" title={`${WIKA.title} / ${WIKA.both}`} sub={`${LANGUAGES[wika()].name}${kuwit()}${nameOf(peraOf(settings).code)}`} onClick={() => onOpen({ type: 'wika' })} />
        <li>
          <button type="button" className="row" role="switch" aria-checked={!settings.tahimik} aria-label={SETTINGS.sound} data-tunog="" onClick={() => onSet({ tahimik: !settings.tahimik })}>
            <Tile icon="tunog" /><span><b>{SETTINGS.sound}</b><small>{settings.tahimik ? SETTINGS.soundOff : SETTINGS.soundOn}</small></span><i className="switch" />
          </button>
        </li>
      </ul>
      <section>
        <h2 className="ip-title2">{SETTINGS.record}</h2>
        <ul className="grupo">
          <Row icon="save" title={SETTINGS.backup} sub={settings.lastBackup ? SETTINGS.lastBackup(settings.lastBackup) : SETTINGS.backupSub} onClick={onBackUp} />
          <li><FilePick className="row" onFile={onRestore}><Tile icon="balik" /><span><b>{SETTINGS.restore}</b><small>{SETTINGS.restoreSub}</small></span><Icon name="next" /></FilePick></li>
          {add !== null && <Row icon="phone" title={TIPS.title} sub={TIPS.text} onClick={add ?? (() => onOpen({ type: 'tips' }))} />}
        </ul>
      </section>
      {configured() && <section>
        <h2 className="ip-title2">{UNLIMITED.title}</h2>
        <ul className="grupo">
          {unlimited.owned
            ? <>
              <Row icon="alkansya" title={UNLIMITED.what} sub={UNLIMITED.rowOwned} onClick={() => onOpen({ type: 'unlimited' })} />
              <Row icon="lapis" title={unlimited.code ? CODE.makeAgain : CODE.make} sub={unlimited.code ? CODE.row : CODE.rowNone} onClick={() => onOpen({ type: 'code' })} />
            </>
            : <>
              {forSale() && <Row icon="alkansya" title={UNLIMITED.what} sub={inPiso(() => UNLIMITED.row(PRICE))} onClick={() => onOpen({ type: 'unlimited' })} />}
              <Row icon="balik" title={UNLIMITED.have} sub={CODE.row} onClick={() => onOpen({ type: 'recover' })} />
            </>}
        </ul>
      </section>}
      <p className="ip-note">{SETTINGS.note}</p>
      <a className="pribado" href="/privacy.html">{SETTINGS.privacy}</a>
    </main>
  )
}
