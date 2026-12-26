import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { fill, missed, toISO, total } from './money.js'
import { fullDay, peso } from './format.js'
import { download, forget, load, parse, resume, save, shelve, start } from './store.js'
import { Alert, Button, Icon, Message } from './ui.jsx'
import { KINDS, Pick, Setup } from './Setup.jsx'
import { Home } from './Home.jsx'
import { Earlier, Entries, Entry, Money, Move, Reminder } from './Sheets.jsx'
import hero from './design/pics/hero.webp'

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
  const [coin, setCoin] = useState(0)
  const [kept, setKept] = useState(true)
  const [badFile, setBadFile] = useState(null)
  const view = useHash()
  const today = useToday()
  const { active: c, past, settings } = state

  useEffect(() => setKept(save(state)), [state])
  useEffect(() => listen('storage')((e) => { if (e.key === 'puno') setState(load()) }), [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 8000)
    return () => clearTimeout(t)
  }, [toast])
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    setCoin(0) // so the last coin doesn't drop again each time Home opens
    scrollTo(0, 0)
    document.querySelector('h1')?.focus({ preventScroll: true })
  }, [view])

  const close = () => setSheet(null)
  const change = (next, text) => { setState(next); setToast(text ? { text, undo: state } : null); close() }
  const changeActive = (next, text) => change({ ...state, active: next }, text)
  const set = (more) => setState({ ...state, settings: { ...settings, ...more } })

  const onFill = (n) => {
    const next = fill(c, n, today)
    if (next === c) return
    setCoin((x) => x + 1)
    changeActive(next, `${peso(next.entries.at(-1).amount)} saved`)
    navigator.storage?.persist?.() // asks the browser not to clear the record when space runs low
  }
  const begin = (challenge) => { setState(start(state, challenge)); setToast(null); setCoin(0); location.replace('#') }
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
      else change(next, 'Backup restored')
    } catch (problem) { setBadFile(problem.message) }
  }
  const finish = () => change(shelve(state, 'finished'), 'Challenge finished')

  const setup = !c && (view === 'pick' ? <Pick /> : KINDS[view] ? <Setup key={view} kind={view} today={today} onStart={begin} /> : null)
  const tab = ['history', 'settings'].includes(view) && (c || past.length) ? view : 'home'
  const problems = <>
    {!kept && <Message kind="bad" icon="warning" live="alert" title="That didn’t save">This phone’s storage is full or blocked. <Button look="danger" small onClick={backUp}>Back up now</Button></Message>}
    {badFile && <Message kind="bad" icon="warning" live="alert" title="That file didn’t open">{badFile} Nothing was changed.</Message>}
  </>

  if (setup) return setup
  return (
    <>
      <div className="top-notes">{problems}</div>
      {tab === 'home' && (c
        ? <Home c={c} today={today} coin={coin} onFill={onFill} onOpen={setSheet} onFinish={finish}
            tips={!settings.tipsDone && c.entries.length > 0 && <Tips onRemind={() => setSheet({ type: 'reminder' })} onDone={() => set({ tipsDone: true })} />} />
        : <Welcome again={past.length > 0} onRestore={restore} />)}
      {tab === 'history' && <History c={c} past={past} onOpen={setSheet} />}
      {tab === 'settings' && <Settings c={c} today={today} settings={settings} onOpen={setSheet} onBackUp={backUp} onRestore={restore} onStop={() => { change(shelve(state, 'stopped'), 'Challenge stopped'); location.replace('#') }} />}

      <div className="dock">
        {toast && (
          <div className="ip-toast" role="status">
            <span>{toast.text}</span>
            <Button look="quiet" small onClick={() => { setState(toast.undo); setToast(null); setCoin(0) }}>Undo</Button>
          </div>
        )}
        {(c || past.length > 0) && <Tabs tab={tab} />}
      </div>

      {sheet?.type === 'money' && <Money c={c} today={today} onChange={changeActive} onClose={close} />}
      {sheet?.type === 'entry' && <Entry c={c} id={sheet.id} today={today} onChange={changeActive} onClose={close} />}
      {sheet?.type === 'move' && <Move c={c} today={today} onChange={changeActive} onClose={close} />}
      {sheet?.type === 'reminder' && <Reminder c={c} today={today} time={settings.time} onTime={(time) => set({ time })} onClose={close} />}
      {sheet?.type === 'earlier' && <Earlier c={past.find((x) => x.id === sheet.id)} busy={!!c} onClose={close}
        onResume={() => { change(resume(state, sheet.id), 'Challenge is back'); location.replace('#') }} onDelete={() => setSheet({ type: 'delete', id: sheet.id })} />}
      {sheet?.type === 'delete' && <Alert title={`Delete “${[c, ...past].find((x) => x?.id === sheet.id).name}”?`} text="Its history goes too. This can’t be undone."
        keep="Keep it" act="Delete challenge" onClose={close} onAct={() => change(forget(state, sheet.id))} />}
      {sheet?.type === 'restore' && <Alert title="Replace what’s on this phone?" text={`The backup has ${sheet.next.active ? `${sheet.next.active.name}, ${peso(total(sheet.next.active))} saved` : 'no challenge running'}. It replaces everything here, and this can’t be undone.`}
        keep="Keep what’s here" act="Replace" onClose={close} onAct={() => change(sheet.next)} />}
    </>
  )
}

const TABS = [['home', 'Home'], ['history', 'History'], ['settings', 'Settings']]
const Tabs = ({ tab }) => (
  <nav className="ip-tabs" aria-label="Main">
    {TABS.map(([id, label]) => (
      <a key={id} className="ip-tab" href={`#${id}`} aria-current={tab === id ? 'page' : undefined} onClick={(e) => { e.preventDefault(); location.replace(`#${id}`) }}>
        <Icon name={id} />{label}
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

const Welcome = ({ again, onRestore }) => (
  <main className="screen">
    <section className="ip-state">
      <img src={hero} alt="A woman dropping a coin into a big glass jar" />
      <h1 className="ip-title" tabIndex={-1}>{again ? 'Ready for another?' : 'Puno'}</h1>
      <p>{again ? 'Your earlier challenges are in History.' : 'Fill your jar, one ipon at a time. Your money stays in your own alkansya, bank or e-wallet. Puno only keeps count.'}</p>
      <a className="ip-btn ip-btn--wide" href="#pick">Start an ipon challenge</a>
      {!again && <FilePick className="ip-btn ip-btn--quiet" onFile={onRestore}>Restore a backup</FilePick>}
    </section>
  </main>
)

function useAddToHome() {
  const prompt = useInstall()
  if (installed()) return null
  return prompt ? async () => { prompt.prompt(); await prompt.userChoice; setInstall(null) } : undefined
}
const BY_HAND = /iPhone|iPad/.test(navigator.userAgent)
  ? 'In Safari, tap Share, then Add to Home Screen.'
  : 'Open your browser’s menu, then tap Add to home screen or Install app.'

function Tips({ onRemind, onDone }) {
  const add = useAddToHome()
  return (
    <Message kind="due" icon="bell" title="Make the next one easy">
      {add === null ? 'Set a reminder for your next drop.' : 'Set a reminder, and keep Puno on your home screen.'}
      {add === undefined && ` ${BY_HAND}`}
      <Button look="quiet" small onClick={onRemind}>Set a reminder</Button>
      {add && <Button look="quiet" small onClick={add}>Add to home screen</Button>}
      <Button look="quiet" small onClick={onDone}>Hide this</Button>
    </Message>
  )
}

const History = ({ c, past, onOpen }) => (
  <main className="screen">
    <h1 className="ip-title" tabIndex={-1}>History</h1>
    {c && <section className="ip-stack" aria-label={c.name}>
      <div className="ip-split"><h2 className="ip-title2">{c.name}</h2><span className="ip-of">{peso(total(c))} saved</span></div>
      <Entries c={c} onPick={(id) => onOpen({ type: 'entry', id })} />
    </section>}
    {past.length > 0 && <section className="ip-stack" aria-label="Earlier challenges">
      <h2 className="ip-title2">Earlier challenges</h2>
      <ul className="ip-list rows">
        {past.map((x) => <Row key={x.id} icon="jar" title={x.name} sub={`${peso(total(x))} of ${peso(x.goal)}, ${x.status}`} onClick={() => onOpen({ type: 'earlier', id: x.id })} />)}
      </ul>
    </section>}
  </main>
)

const Row = ({ icon, title, sub, danger, onClick }) => (
  <li>
    <button type="button" className={`row ${danger ? 'row--danger' : ''}`} onClick={onClick}>
      <Icon name={icon} /><span><b>{title}</b>{sub && <small>{sub}</small>}</span>{onClick && <Icon name="next" />}
    </button>
  </li>
)

function Settings({ c, today, settings, onOpen, onBackUp, onRestore, onStop }) {
  const add = useAddToHome()
  return (
    <main className="screen">
      <h1 className="ip-title" tabIndex={-1}>Settings</h1>
      {c && <ul className="ip-list rows" aria-label={c.name}>
        <Row icon="bell" title="Reminder" sub="Adds a repeating event to your calendar" onClick={() => onOpen({ type: 'reminder' })} />
        {missed(c, today).length > 0 && <Row icon="calendar" title="Move my dates" sub="Gives open drops a new date" onClick={() => onOpen({ type: 'move' })} />}
        <Row icon="minus" title="Stop this challenge" sub="Keeps the total and history" onClick={onStop} />
        <Row icon="trash" title="Delete this challenge" danger onClick={() => onOpen({ type: 'delete', id: c.id })} />
      </ul>}
      <ul className="ip-list rows" aria-label="Your record">
        <Row icon="jar" title="Back up" sub={settings.lastBackup ? `Last backup: ${fullDay(settings.lastBackup)}` : 'Saves your record as a file'} onClick={onBackUp} />
        <li><FilePick className="row" onFile={onRestore}><Icon name="history" /><span><b>Restore</b><small>Reads a backup file</small></span><Icon name="next" /></FilePick></li>
        {add && <Row icon="home" title="Add to home screen" sub="Opens like an app, even offline" onClick={add} />}
      </ul>
      {add === undefined && <p className="ip-note"><b>Add to home screen.</b> {BY_HAND}</p>}
      <p className="ip-note">Puno only keeps count. Your money stays in your own alkansya, bank or e-wallet, and your record never leaves this phone. Clearing your browser’s data, or losing the phone, erases the record unless you have a backup.</p>
    </main>
  )
}
