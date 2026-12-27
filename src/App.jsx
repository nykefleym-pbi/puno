import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { fill, missed, toISO, total } from './money.js'
import { peso } from './format.js'
import { APP, COMMON, DONE, KINDS, LIST, MOVE, REMIND, SETTINGS, TABS, TIPS, WARN, dropped } from './words.js'
import { FILLED, HERO, LOLA, WHOLE } from './art.js'
import { download, forget, load, parse, resume, save, shelve, start } from './store.js'
import { Alert, Button, Icon, Note } from './ui.jsx'
import { Pick, Setup } from './Setup.jsx'
import { Drop, Home } from './Home.jsx'
import { Earlier, Entries, Entry, Money, Move, Reminder } from './Sheets.jsx'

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
    changeActive(next, dropped(next.entries.at(-1).amount, next.entries.length))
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
      else change(next, DONE.restored)
    } catch (problem) { setBadFile(problem.message) }
  }
  const finish = () => change(shelve(state, 'finished'), DONE.finished)

  const setup = !c && (view === 'pick' ? <Pick /> : KINDS[view] ? <Setup key={view} kind={view} today={today} onStart={begin} /> : null)
  const tab = ['history', 'settings'].includes(view) && (c || past.length) ? view : 'home'
  const problems = <>
    {!kept && <Note kind="bad" icon="warning" live="alert" title={WARN.notSaved}>{WARN.notSavedText} <Button look="danger" small onClick={backUp}>{WARN.notSavedAct}</Button></Note>}
    {badFile && <Note kind="bad" icon="warning" live="alert" title={WARN.badFile}>{badFile} {WARN.unchanged}</Note>}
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
      {tab === 'settings' && <Settings c={c} today={today} settings={settings} onOpen={setSheet} onBackUp={backUp} onRestore={restore} onStop={() => { change(shelve(state, 'stopped'), DONE.stopped); location.replace('#') }} />}

      <div className="dock">
        {toast && (
          <div className="ip-toast" role="status">
            <span>{toast.text}</span>
            <Button look="quiet" small onClick={() => { setState(toast.undo); setToast(null); setCoin(0) }}>{COMMON.undo}</Button>
          </div>
        )}
        {(c || past.length > 0) && <div className="mesa">
          {tab === 'home' && c && <Drop c={c} today={today} onFill={onFill} />}
          <Tabs tab={tab} />
        </div>}
      </div>

      {sheet?.type === 'money' && <Money c={c} today={today} onChange={changeActive} onClose={close} />}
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

const Welcome = ({ again, onRestore }) => (
  <main className="screen">
    <section className="ip-state">
      <img src={again ? LOLA : HERO} alt={again ? APP.lolaAlt : APP.heroAlt} />
      <h1 className="ip-title ip-title--xl" tabIndex={-1}>{again ? APP.again : APP.name}</h1>
      {again ? <p>{APP.againLine}</p> : <><p className="kalog">{APP.proverb}</p><p>{APP.pitch}</p></>}
      <a className="ip-btn ip-btn--wide" href="#pick">{again ? APP.againStart : APP.start}</a>
      {!again && <FilePick className="ip-btn ip-btn--quiet" onFile={onRestore}>{APP.restore}</FilePick>}
      {!again && <p className="ip-note">{APP.honest}</p>}
    </section>
  </main>
)

function useAddToHome() {
  const prompt = useInstall()
  if (installed()) return null
  return prompt ? async () => { prompt.prompt(); await prompt.userChoice; setInstall(null) } : undefined
}
const BY_HAND = /iPhone|iPad/.test(navigator.userAgent) ? TIPS.iphone : TIPS.android

function Tips({ onRemind, onDone }) {
  const add = useAddToHome()
  return (
    <Note kind="tip" icon="bell" title={TIPS.title}>
      {add === null ? TIPS.remindOnly : TIPS.both}
      {add === undefined && ` ${BY_HAND}`}
      <Button look="quiet" small onClick={onRemind}>{TIPS.remind}</Button>
      {add && <Button look="quiet" small onClick={add}>{TIPS.add}</Button>}
      <Button look="quiet" small onClick={onDone}>{TIPS.hide}</Button>
    </Note>
  )
}

const History = ({ c, past, onOpen }) => (
  <main className="screen">
    <div><h1 className="ip-title" tabIndex={-1}>{LIST.title}</h1><p className="ip-of">{LIST.line}</p></div>
    {c && <section className="ip-stack" aria-label={c.name}>
      <div className="ip-split"><h2 className="ip-title2">{c.name}</h2><span className="ip-of">{LIST.saved(total(c))}</span></div>
      <Entries c={c} onPick={(id) => onOpen({ type: 'entry', id })} />
    </section>}
    {past.length > 0 && <section className="ip-stack" aria-label={LIST.earlier}>
      <h2 className="ip-title2">{LIST.earlier}</h2>
      <ul className="ip-list rows dati">
        {past.map((x) => <Row key={x.id} pic={(x.status === 'finished' ? FILLED : WHOLE)[x.kind]} title={x.name} sub={`${LIST.of(total(x), x.goal)}, ${LIST.status[x.status]}`} onClick={() => onOpen({ type: 'earlier', id: x.id })} />)}
      </ul>
    </section>}
  </main>
)

const Row = ({ icon, pic, title, sub, danger, onClick }) => (
  <li>
    <button type="button" className={`row ${danger ? 'row--danger' : ''}`} onClick={onClick}>
      {pic ? <img src={pic} alt="" /> : <Icon name={icon} />}<span><b>{title}</b>{sub && <small>{sub}</small>}</span>{onClick && <Icon name="next" />}
    </button>
  </li>
)

function Settings({ c, today, settings, onOpen, onBackUp, onRestore, onStop }) {
  const add = useAddToHome()
  return (
    <main className="screen">
      <h1 className="ip-title" tabIndex={-1}>{SETTINGS.title}</h1>
      {c && <ul className="ip-list rows" aria-label={c.name}>
        <Row icon="bell" title={REMIND.title} sub={REMIND.row} onClick={() => onOpen({ type: 'reminder' })} />
        {missed(c, today).length > 0 && <Row icon="calendar" title={MOVE.title} sub={MOVE.row} onClick={() => onOpen({ type: 'move' })} />}
        <Row icon="minus" title={SETTINGS.stop} sub={SETTINGS.stopSub} onClick={onStop} />
        <Row icon="trash" title={SETTINGS.delete} danger onClick={() => onOpen({ type: 'delete', id: c.id })} />
      </ul>}
      <ul className="ip-list rows" aria-label={SETTINGS.record}>
        <Row icon="alkansya" title={SETTINGS.backup} sub={settings.lastBackup ? SETTINGS.lastBackup(settings.lastBackup) : SETTINGS.backupSub} onClick={onBackUp} />
        <li><FilePick className="row" onFile={onRestore}><Icon name="history" /><span><b>{SETTINGS.restore}</b><small>{SETTINGS.restoreSub}</small></span><Icon name="next" /></FilePick></li>
        {add && <Row icon="plus" title={TIPS.add} sub={TIPS.addRow} onClick={add} />}
      </ul>
      {add === undefined && <p className="ip-note"><b>{TIPS.add}.</b> {BY_HAND}</p>}
      <p className="ip-note">{SETTINGS.note}</p>
    </main>
  )
}
