import { createRoot } from 'react-dom/client'
import './style.css'
import App from './App.jsx'
import { BAGO, LUMA, dala, load, salubong, save } from './store.js'
import { APP } from './words.js'

const root = createRoot(document.getElementById('root'))
const show = () => root.render(<App />)

// Someone who comes from the old address brings a record along.
if (location.hash.startsWith('#dala=')) {
  save(salubong(location.hash, load()))
  history.replaceState(null, '', location.pathname)
}
// At the old address: go to the new one, once it can be reached. After that this one stays closed, so there are never two records.
if (location.hostname === LUMA) {
  fetch(`${BAGO}/manifest.webmanifest`, { mode: 'no-cors', cache: 'no-store' }).then(() => {
    const text = localStorage.getItem('puno')
    localStorage.setItem('puno-lumipat', '1')
    location.replace(dala(text))
  }).catch(() => (localStorage.getItem('puno-lumipat') ? root.render(<main className="screen"><h1 className="ip-title">{APP.moved}</h1><p>{APP.movedText(BAGO.slice(8))}</p></main>) : show()))
} else show()
if (import.meta.env.PROD) navigator.serviceWorker?.register('/sw.js')
