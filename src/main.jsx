import { createRoot } from 'react-dom/client'
import './style.css'
import './bantay.js'
import App from './App.jsx'
import { bilang } from './bilang.js'
import { BAGO, LUMA, dala, load, salubong, save } from './store.js'
import { APP, handa, setWika } from './wika.js'

const root = createRoot(document.getElementById('root'))
const show = () => root.render(<App />)

// Someone who comes from the old address brings a record along.
if (location.hash.startsWith('#dala=')) {
  save(salubong(location.hash, load()))
  history.replaceState(null, '', location.pathname)
}
// The words come first, so the app never opens in another language than theirs. When they take too long it does open, and App.jsx goes on trying.
await Promise.race([handa(load().settings.wika), new Promise((ok) => setTimeout(ok, 2000))]).catch(() => {})
// At the old address: say so, with a link that brings the record along, and go there by itself once the new one can be reached.
// After that this one stays closed, so there are never two records.
if (location.hostname === LUMA) {
  let text = null
  try { text = localStorage.getItem('puno') } catch { /* storage is blocked */ }
  setWika(load().settings.wika)
  root.render(
    <main className="screen lumipat">
      <h1 className="ip-title">{APP.moved}</h1><p>{APP.movedText(BAGO.slice(8))}</p><a className="ip-btn ip-btn--wide" href={dala(text)}>{APP.movedAct}</a>
    </main>)
  fetch(`${BAGO}/manifest.webmanifest`, { mode: 'no-cors', cache: 'no-store' }).then(() => {
    try { localStorage.setItem('puno-lumipat', '1') } catch { /* storage is blocked */ }
    location.replace(dala(text))
  }).catch(() => localStorage.getItem('puno-lumipat') || show())
} else {
  show()
  if (import.meta.env.PROD) bilang() // not at the old address, so someone who is sent on counts once
}
if (import.meta.env.PROD) navigator.serviceWorker?.register('/sw.js')
