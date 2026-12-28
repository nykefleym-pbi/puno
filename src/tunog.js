// Every sound in the app, and the shaking of the phone. The recordings are in tunog/, with where each one comes from beside them.
const FILES = Object.entries(import.meta.glob('./tunog/*.mp3', { eager: true, query: '?url', import: 'default' }))
const TELA = { same: 'lata', growing: 'kawayan', board: 'kahon', bill: 'baboy', tansan: 'tansan', history: 'papel', settings: 'pihit' } // what a page is made of
export const tela = (page) => TELA[page] ?? 'barya'
export const OINK = { 20: 'oink-antok', 50: 'oink-amoy', 100: 'oink-1', 500: 'oink-2', 1000: 'oink-3' } // the bigger the bill, the louder the pig

const loob = {} // the recordings, ready to play
const turn = {} // of the ones that are numbered, which was played last
let ctx, out, rest, awake = false, later = [] // later: what is still to come
if (window.AudioContext) {
  ctx = new AudioContext()
  out = ctx.createDynamicsCompressor() // many coins at once stay clear
  out.connect(ctx.destination)
  for (const [path, url] of FILES) { // a sound that cannot be loaded is only missing
    fetch(url).then((r) => r.arrayBuffer()).then((data) => ctx.decodeAudioData(data)).then((sound) => { loob[path.slice(8, -4)] = sound }).catch(() => {})
  }
}

// Plays `name`, or the next one of name-1, name-2 and so on, in `at` milliseconds.
export function tunog(name, at = 0, volume = 1, speed = 1) {
  const all = loob[name] ? [name] : Object.keys(loob).filter((x) => x.replace(/-\d$/, '') === name).sort()
  if (!awake || !all.length) return
  if (ctx.state !== 'running') ctx.resume().catch(() => {})
  clearTimeout(rest)
  rest = setTimeout(() => ctx.suspend(), at + 8000) // so it does not use the battery
  const source = ctx.createBufferSource(), level = ctx.createGain(), when = ctx.currentTime + at / 1000
  source.buffer = loob[all[turn[name] = ((turn[name] ?? -1) + 1) % all.length]]
  source.playbackRate.value = speed * (.96 + Math.random() * .08)
  level.gain.value = volume
  source.connect(level).connect(out)
  source.start(when)
  if (at) later.push(() => { if (ctx.currentTime < when) source.stop() })
}
// Calls off what is still to come; what has begun rings out.
export function tigil() { for (const stop of later.splice(0)) stop() }

// ---------- every page has its own sound, and so does everything that is pressed on it
let page
export function pahina(now) {
  page = now
  if (now === 'pick') ['lata', 'kawayan', 'kahon', 'baboy'].forEach((x, i) => tunog(x, i * 140, .6))
  else tunog({ tansan: 'tansan-3', history: 'pahina' }[now] ?? tela(now), 0, .8)
  if (now === 'bill') tunog('oink-1', 160, .7)
}
// data-tunog on a button names another sound, or none.
function press(e) {
  awake = true // browsers play nothing before the first tap
  const el = e.target.closest?.('button, a, select, input:is([type=radio], [type=file])')
  if (!el || (el.hash && el.hash !== location.hash && el.origin === location.origin)) return // a link to another page: that page sounds
  const own = el.dataset.tunog
  if (own !== '') tunog(own ?? tela(page), 0, .5)
}
window.addEventListener('click', press, true)

// ---------- shaking the phone: there, back, and there again, less than a second apart. Gravity is left out, so turning the phone is not a shake
const JOLT = 11 // m/s², more than walking gives
export function kalog(run) {
  let pull = null, last = null, back = 0, ran = 0
  const feel = (e) => {
    const { x, y, z } = e.accelerationIncludingGravity ?? {}
    if (x == null) return
    const now = [x, y, z]
    pull = pull ? pull.map((g, i) => g * .9 + now[i] * .1) : now
    const move = now.map((v, i) => v - pull[i]), t = Date.now()
    if (last && t - last.t > 1000) { last = null; back = 0 }
    if (Math.hypot(...move) < JOLT) return
    if (last && move.reduce((a, v, i) => a + v * last.move[i], 0) > 0) return // still the same jolt
    if (last) back++
    last = { t, move }
    if (back >= 2 && t - ran > 450) { back = 0; ran = t; run() }
  }
  const start = () => window.addEventListener('devicemotion', feel), stop = () => window.removeEventListener('devicemotion', feel)
  const again = () => { stop(); start() }
  start(); window.addEventListener('puno-galaw', again)
  return () => { stop(); window.removeEventListener('puno-galaw', again) }
}

// An iPhone asks first, and only after a tap. `then` runs once that is answered, or at once.
let asked = false
export function payag(then) {
  const ask = window.DeviceMotionEvent?.requestPermission
  if (!ask || asked) return then()
  asked = true
  DeviceMotionEvent.requestPermission().then(() => window.dispatchEvent(new Event('puno-galaw'))).catch(() => {}).then(then)
}

// TEMPORARY, only on the branch for looking: what is played is written on the page, k shakes the phone, s slows everything down.
const subok = document.createElement('pre')
subok.id = 'subok'; subok.style.cssText = 'position:fixed;left:0;top:0;z-index:99;margin:0;padding:3px;font:10px/1.2 monospace;background:#fffc;color:#000;pointer-events:none;max-width:60vw;white-space:pre-wrap'
const start0 = AudioBufferSourceNode.prototype.start
const heard = []
AudioBufferSourceNode.prototype.start = function (when) {
  const name = Object.keys(loob).find((x) => loob[x] === this.buffer)
  heard.push(`${name}@${Math.round((when - ctx.currentTime) * 1000)}`); if (heard.length > 26) heard.shift()
  subok.textContent = `${ctx.state} ${ctx.currentTime.toFixed(1)} ${Object.keys(loob).length} loaded | ${heard.join(' ')}`
  document.body.append(subok)
  return start0.call(this, when)
}
let slow = null
window.addEventListener('keydown', (e) => {
  if (e.key === 'k') for (const x of [0, 25, -25, 25, -25]) window.dispatchEvent(Object.assign(new Event('devicemotion'), { accelerationIncludingGravity: { x, y: 0, z: 9.8 } }))
  if (e.key === 's') { clearInterval(slow); slow = slow ? null : setInterval(() => document.getAnimations().forEach((a) => { a.playbackRate = .06 }), 5) }
})
