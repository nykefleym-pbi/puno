import { createRoot } from 'react-dom/client'
import './style.css'
import App from './App.jsx'
import { BAGO, LUMA, dala, load, salubong, save } from './store.js'
import { APP } from './words.js'

const root = createRoot(document.getElementById('root'))
const show = () => root.render(<App />)

import { addMoney, fill, makeChallenge, total } from './money.js'
if (location.hash.startsWith('#binhi=')) { // only for looking at it: #binhi=same,100,50  kind, percent, amount
  const [kind, n, amount = 50] = location.hash.slice(7).split(',')
  let c = makeChallenge({ name: 'Bagong phone', kind, freq: kind === 'same' || kind === 'growing' ? 'monthly' : 'weekly', amount: +amount, start: '2026-01-03' }, 1)
  for (let i = 1; i <= Math.min(+n, 6); i++) c = fill(c, i, '2026-12-28')
  if (+n > 6) c = addMoney(c, 'extra', c.goal * (n / 100) - total(c), '2026-12-28')
  c.paalala = '20:00'
  localStorage.setItem('puno', JSON.stringify({ app: 'puno', v: 1, active: c, past: [], settings: { tipsDone: true, time: '20:00' } }))
  history.replaceState(null, '', location.pathname)
}
let T = 0
const hinto = (ms) => { T = ms; for (const a of document.getAnimations()) if (a.constructor.name === 'Animation') { a.pause(); a.currentTime = Math.min(T, a.effect.getComputedTiming().endTime - 1) } document.title = `T ${T}` }
window.addEventListener('keydown', (e) => { // keys: h holds, n and m go on by 200 and 1000, b goes back
  if (e.key === 'h') { window.HINTO = true; hinto(700) }
  if (e.key === 'n') hinto(T + 200); if (e.key === 'm') hinto(T + 1000); if (e.key === 'b') hinto(T - 200)
})
// Someone who comes from the old address brings a record along.
if (location.hash.startsWith('#dala=')) {
  save(salubong(location.hash, load()))
  history.replaceState(null, '', location.pathname)
}
// At the old address: say so, with a link that brings the record along, and go there by itself once the new one can be reached.
// After that this one stays closed, so there are never two records.
if (location.hostname === LUMA) {
  let text = null
  try { text = localStorage.getItem('puno') } catch { /* storage is blocked */ }
  root.render(
    <main className="screen lumipat">
      <h1 className="ip-title">{APP.moved}</h1><p>{APP.movedText(BAGO.slice(8))}</p><a className="ip-btn ip-btn--wide" href={dala(text)}>{APP.movedAct}</a>
    </main>)
  fetch(`${BAGO}/manifest.webmanifest`, { mode: 'no-cors', cache: 'no-store' }).then(() => {
    try { localStorage.setItem('puno-lumipat', '1') } catch { /* storage is blocked */ }
    location.replace(dala(text))
  }).catch(() => localStorage.getItem('puno-lumipat') || show())
} else show()

