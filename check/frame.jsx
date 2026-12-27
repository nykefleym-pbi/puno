// Shows one state of the real app: ?state or ?state@Button text|Other button
import { createRoot } from 'react-dom/client'
import '../src/style.css'
import { STATES } from './states.js'
const [name, taps] = decodeURIComponent(location.search.slice(1)).split('@')
const [today, record, view] = STATES[name]
const Real = Date, shift = new Real(today + 'T08:00:00').getTime() - Real.now()
globalThis.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [Real.now() + shift])) } static now() { return Real.now() + shift } }
Storage.prototype.getItem = () => JSON.stringify(record)
Storage.prototype.setItem = () => {}
if (view) location.hash = view
const { default: App } = await import('../src/App.jsx')
createRoot(document.getElementById('root')).render(<App />)
if (taps) for (const t of taps.split('|')) {
  await new Promise((r) => setTimeout(r, t.startsWith('~') ? 20 : 400))
  if (t.startsWith('+')) { scrollTo(0, +t); continue }
  if (t.startsWith('~')) { document.getAnimations().forEach((a) => { a.pause(); a.currentTime = +t.slice(1) }); continue }
  const el = [...document.querySelectorAll('button, a, label')].findLast((b) => (b.getAttribute('aria-label') ?? b.textContent).includes(t))
  if (!el) document.title = 'NOT FOUND ' + t
  el?.click()
}
