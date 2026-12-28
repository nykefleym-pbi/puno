import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { fill, filled, isFull, missed, streak, toISO, total } from './money.js'
import { APP, BADGES, DONE, HOME, KINDS, LIST, MOVE, REMIND, SETTINGS, TABS, TANSAN, TIPS, WARN, dropped } from './words.js'
import { brief, month } from './format.js'
import { BRASO, DALIRI, LOGO, LOLA, SIMULA, TUBO, tansanPic } from './art.js'
import { download, forget, load, parse, resume, save, shelve, start } from './store.js'
import { nextTansan, tansan } from './tansan.js'
import { Alert, Button, Dialog, Icon, Lila, Note } from './ui.jsx'
import { Pick, Setup } from './Setup.jsx'
import { Amount, Drop, Home, Next } from './Home.jsx'
import { Earlier, Entries, Entry, Money, Move, Paano, Reminder, byMonth } from './Sheets.jsx'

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
  const [act, setAct] = useState(null) // the money that just moved, so Home can show it: { from: the alkansya before }
  const [kept, setKept] = useState(true)
  const [badFile, setBadFile] = useState(null)
  const view = useHash()
  const today = useToday()
  const { active: c, past, settings } = state

  useEffect(() => setKept(save(state)), [state])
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
  const change = (next, text) => { setState(next); setToast(text ? { text } : null); close() }
  const changeActive = (active, text) => change({ ...state, active }, text)
  const moveMoney = (active, text) => { setAct({ from: c }); changeActive(active, text); setToast({ text, late: true }) }
  const set = (more) => setState({ ...state, settings: { ...settings, ...more } })

  const onFill = (n) => {
    const next = fill(c, n, today)
    if (next === c) return
    moveMoney(next, dropped(next.entries.at(-1).amount, next.entries.length, streak(next, today)))
    navigator.storage?.persist?.() // asks the browser not to clear the record when space runs low
  }
  const begin = (challenge) => { setState(start(state, challenge)); setToast(null); setAct(null); location.replace('#') }
  const backUp = () => {
    const next = { ...state, settings: { ...settings, lastBackup: today } }
    download(`puno-backup-${today}.json`, 'application/json', JSON.stringify(next, null, 1))
    setState(next)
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
  const tipsDone = () => set({ tipsDone: true })

  const setup = !c && (view === 'pick' ? <Pick /> : KINDS[view] ? <Setup key={view} kind={view} today={today} onStart={begin} /> : null)
  const tab = ['tansan', 'history', 'settings'].includes(view) && (c || past.length) ? view : 'home'
  const caps = tansan(state, today)
  // Once, after the first drop has landed: the reminder and the home screen, as a pop-up of their own.
  const tips = tab === 'home' && !setup && !sheet && !settings.tipsDone && c?.entries.length > 0 && !isFull(c)
  useEffect(() => {
    if (!tips) return
    const t = setTimeout(() => setSheet({ type: 'tips' }), act ? 2600 : 900)
    return () => clearTimeout(t)
  }, [tips, act])
  const problems = <>
    {!kept && <Note kind="bad" live="alert" title={WARN.notSaved}><p>{WARN.notSavedText}</p><Button look="danger" small onClick={backUp}>{WARN.notSavedAct}</Button></Note>}
    {badFile && <Note kind="bad" live="alert" title={WARN.badFile}><p>{badFile} {WARN.unchanged}</p></Note>}
  </>

  if (setup) return setup
  return (
    <>
      <div className="top-notes">{problems}</div>
      {tab === 'home' && (c
        ? <Home c={c} today={today} act={act} onFill={onFill} onOpen={setSheet} onFinish={() => (isFull(c) ? finish() : setSheet({ type: 'finish' }))} />
        : past.length > 0 ? <Again /> : <Welcome onRestore={restore} />)}
      {tab === 'tansan' && <Caps c={c} today={today} caps={caps} />}
      {tab === 'history' && <History c={c} past={past} onOpen={setSheet} />}
      {tab === 'settings' && <Settings c={c} today={today} settings={settings} onOpen={setSheet} onBackUp={backUp} onRestore={restore} onStop={() => { change(shelve(state, 'stopped'), DONE.stopped); location.replace('#') }} />}

      <div className="dock">
        {toast && <div className={`ip-toast ${toast.late ? 'ip-toast--late' : ''}`} role="status" key={toast.text}>{toast.text}</div>}
        {(c || past.length > 0) && <div className="ibaba">
          {tab === 'home' && c && <Drop c={c} today={today} onFill={onFill} />}
          <Tabs tab={tab} />
        </div>}
      </div>

      {sheet?.type === 'money' && <Money c={c} today={today} onChange={moveMoney} onClose={close} />}
      {sheet?.type === 'paano' && <Paano c={c} onClose={close} />}
      {sheet?.type === 'tips' && <Tips onRemind={() => { tipsDone(); setSheet({ type: 'reminder' }) }} onClose={() => { tipsDone(); close() }} />}
      {sheet?.type === 'finish' && <Alert title={WARN.finish(c.name)} text={WARN.finishText} keep={WARN.finishKeep} act={WARN.finishAct} onClose={close} onAct={finish} />}
      {sheet?.type === 'entry' && <Entry c={c} id={sheet.id} today={today} onChange={changeActive} onClose={close} />}
      {sheet?.type === 'move' && <Move c={c} today={today} onChange={changeActive} onClose={close} />}
      {sheet?.type === 'reminder' && <Reminder c={c} today={today} time={settings.time} onTime={(time) => set({ time })} onClose={close} />}
      {sheet?.type === 'earlier' && <Earlier c={past.find((x) => x.id === sheet.id)} busy={!!c} onClose={close}
        onResume={() => { change(resume(state, sheet.id), DONE.resumed); location.replace('#') }} onDelete={() => setSheet({ type: 'delete', id: sheet.id })} />}
      {sheet?.type === 'delete' && <Alert title={WARN.delete([c, ...past].find((x) => x?.id === sheet.id).name)} text={WARN.deleteText}
        keep={WARN.deleteKeep} act={WARN.deleteAct} onClose={close} onAct={() => change(forget(state, sheet.id))} />}
      {sheet?.type === 'restore' && <Alert title={WARN.replace} text={WARN.replaceText(sheet.next.active, sheet.next.active && total(sheet.next.active))}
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

const Welcome = ({ onRestore }) => (
  <main className="simula">
    <img className="simula__logo" src={LOGO} alt={APP.name} />
    <div className="simula__pic" role="img" aria-label={APP.heroAlt}>
      {/* she, the fingers behind the coin, the coin, then her hand: the last three move as one arm */}
      <div className="eksena">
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

const Again = () => (
  <main className="isapa">
    <div className="isapa__lola"><Lila name="lola" /><img src={LOLA} alt={APP.lolaAlt} /></div>
    <div>
      <h1 className="ip-title ip-title--xl" tabIndex={-1}>{APP.again}</h1>
      <p>{APP.againLine}</p>
      <a className="ip-btn ip-btn--wide" href="#pick">{APP.againStart}</a>
    </div>
  </main>
)

function useAddToHome() {
  const prompt = useInstall()
  if (installed()) return null
  return prompt ? async () => { prompt.prompt(); await prompt.userChoice; setInstall(null) } : undefined
}
const BY_HAND = /iPhone|iPad/.test(navigator.userAgent) ? TIPS.iphone : TIPS.android

function Tips({ onRemind, onClose }) {
  const add = useAddToHome()
  return (
    <Dialog className="alert" label={TIPS.title} onClose={onClose}>
      <div className="ip-alert">
        <span className="tile"><Icon name="bell" /></span>
        <h2 className="pangalan">{TIPS.title}</h2>
        <p>{add === null ? TIPS.remindOnly : TIPS.both}</p>
        <Button wide onClick={onRemind}>{TIPS.remind}</Button>
        {add && <Button look="second" wide onClick={async () => { await add(); onClose() }}>{TIPS.add}</Button>}
        {add === undefined && <p className="ip-note"><b>{TIPS.add}.</b> {BY_HAND}</p>}
        <Button look="quiet" wide onClick={onClose}>{TIPS.later}</Button>
      </div>
    </Dialog>
  )
}

function Caps({ c, today, caps }) {
  const next = c && nextTansan(caps)
  const row = c && c.circles[0].slot !== null ? streak(c, today) : 0
  return (
    <main className="screen">
      <Lila name="sulok" />
      <h1 className="ip-title" tabIndex={-1}>{TANSAN.title}</h1>
      <p>{TANSAN.line}</p>
      {(next || row > 1) && <section className={`banda hugis kulay--${c.kind}`}>
        {row > 1 && <div><span className="halaga" style={{ '--n': 4.9 }}>{TANSAN.row(row)}</span><p>{TANSAN.rowLine}</p></div>}
        {next && <Next t={next} />}
      </section>}
      <section>
        <h2 className="ip-title2">{TANSAN.count(caps.filter((t) => t.got).length, caps.length)}</h2>
        <ul className="tansan">
          {caps.map(({ id, got }) => (
            <li key={id}><img src={tansanPic(got ? id : 'wala')} alt={got ? TANSAN.got : TANSAN.not} /><b>{BADGES[id].name}</b><small>{BADGES[id].how}</small></li>
          ))}
        </ul>
      </section>
    </main>
  )
}

// A stack of coins for each of the last months, tallest where the most went in.
function Stacks({ c }) {
  const months = byMonth(c).slice(0, 6).reverse().map(([key, list]) => [key, list.reduce((a, e) => a + (e.type === 'out' ? 0 : e.amount), 0)]).filter(([, sum]) => sum)
  const most = Math.max(...months.map(([, sum]) => sum))
  if (!months.length) return null
  return (
    <ul className="patong" aria-label={LIST.each}>
      {months.map(([key, sum]) => (
        <li key={key}>
          <span aria-hidden="true">{Array.from({ length: Math.max(1, Math.round((sum / most) * 8)) }, (_, i) => <i key={i} />)}</span>
          <b>{brief(sum)}</b><small>{month(key).slice(0, 3)}</small>
        </li>
      ))}
    </ul>
  )
}

const History = ({ c, past, onOpen }) => (
  <main className="screen">
    <Lila name="sulok" from={1} />
    <h1 className="ip-title" tabIndex={-1}>{LIST.title}</h1>
    <p>{LIST.line}</p>
    {c && <section aria-label={c.name}>
      <header className={`banda hugis kulay--${c.kind}`}><h2>{c.name}</h2><Amount n={total(c)} /><Stacks c={c} /></header>
      <Entries c={c} onPick={(id) => onOpen({ type: 'entry', id })} />
    </section>}
    {past.length > 0 && <section aria-label={LIST.earlier}>
      <h2 className="ip-title2">{LIST.earlier}</h2>
      <ul className="dati">
        {past.map((x) => (
          <li key={x.id}>
            <button type="button" className={`banda hugis kulay--${x.kind}`} onClick={() => onOpen({ type: 'earlier', id: x.id })}>
              <b>{x.name}</b><small>{LIST.of(total(x), x.goal)}, {LIST.status[x.status]}</small>
            </button>
          </li>
        ))}
      </ul>
    </section>}
  </main>
)

const Row = ({ icon, title, sub, danger, onClick }) => (
  <li>
    <button type="button" className={`row ${danger ? 'row--danger' : ''}`} onClick={onClick}>
      <Tile icon={icon} /><span><b>{title}</b>{sub && <small>{sub}</small>}</span>{!danger && <Icon name="next" />}
    </button>
  </li>
)

const Tile = ({ icon }) => <span className="tile"><Icon name={icon} /></span>

function Settings({ c, today, settings, onOpen, onBackUp, onRestore, onStop }) {
  const add = useAddToHome()
  return (
    <main className="screen">
      <Lila name="sulok" from={2} />
      <h1 className="ip-title" tabIndex={-1}>{SETTINGS.title}</h1>
      {c && <section>
        <header className={`banda hugis kulay--${c.kind}`}><h2>{c.name}</h2><p>{LIST.of(total(c), c.goal)}. {HOME.count(filled(c).size, c.circles.length)}.</p></header>
        <ul className="grupo">
          <Row icon="bell" title={REMIND.title} sub={REMIND.row} onClick={() => onOpen({ type: 'reminder' })} />
          {missed(c, today).length > 0 && <Row icon="usog" title={MOVE.title} sub={MOVE.row} onClick={() => onOpen({ type: 'move' })} />}
          <Row icon="pahinga" title={SETTINGS.stop} sub={SETTINGS.stopSub} onClick={onStop} />
          <Row icon="bura" title={SETTINGS.delete} danger onClick={() => onOpen({ type: 'delete', id: c.id })} />
        </ul>
      </section>}
      <section>
        <h2 className="ip-title2">{SETTINGS.record}</h2>
        <ul className="grupo">
          <Row icon="save" title={SETTINGS.backup} sub={settings.lastBackup ? SETTINGS.lastBackup(settings.lastBackup) : SETTINGS.backupSub} onClick={onBackUp} />
          <li><FilePick className="row" onFile={onRestore}><Tile icon="balik" /><span><b>{SETTINGS.restore}</b><small>{SETTINGS.restoreSub}</small></span><Icon name="next" /></FilePick></li>
          {add && <Row icon="phone" title={TIPS.add} sub={TIPS.addRow} onClick={add} />}
        </ul>
      </section>
      {add === undefined && <p className="ip-note"><b>{TIPS.add}.</b> {BY_HAND}</p>}
      <p className="ip-note">{SETTINGS.note}</p>
    </main>
  )
}
