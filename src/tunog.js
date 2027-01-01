// Every sound in the app, its music, and the shaking of the phone. The recordings are in tunog/, with where each one comes from beside them.
import HIMIG from './tunog/himig.mp3?url'

const FILES = Object.entries(import.meta.glob(['./tunog/*.mp3', '!./tunog/himig.mp3'], { eager: true, query: '?url', import: 'default' }))
const TELA = { same: 'lata', growing: 'kawayan', board: 'kahon', bill: 'baboy', dates: 'papel', bottle: 'kahon', tansan: 'tansan', history: 'papel', settings: 'pihit' } // what a page is made of
export const tela = (page) => TELA[page] ?? 'barya'
export const bukasNg = (kind) => (kind === 'dates' ? 'pahina' : `${tela(kind)}-bukas`) // as it opens: the calendar comes off the wall
export const OINK = { 20: 'oink-antok', 50: 'oink-amoy', 100: 'oink-1', 500: 'oink-2', 1000: 'oink-3' } // the bigger the bill, the louder the pig

const loob = {} // the recordings, ready to play
const turn = {} // of the ones that are numbered, which was played last
let ctx, out, himig, awake = false, off = true, later = [] // off: until the app has read the switch in Settings. later: what is still to come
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
  if (off || !awake || !all.length) return
  if (ctx.state !== 'running') gising()
  const source = ctx.createBufferSource(), level = ctx.createGain(), when = ctx.currentTime + at / 1000
  source.buffer = loob[all[turn[name] = ((turn[name] ?? -1) + 1) % all.length]]
  source.playbackRate.value = speed * (.96 + Math.random() * .08)
  level.gain.value = volume
  source.connect(level).connect(out)
  source.start(when)
  if (at) later.push(() => { if (ctx.currentTime < when) source.stop() })
}
// The music goes round for as long as the app is on the screen, well under everything else. The file holds a little of its own
// other end on both sides, so there is no seam.
const LAKAS = .2, SIMULA = .25, HABA = 32 * 4 * 60 / 98
async function tugtog() {
  if (himig || !ctx) return
  himig = ctx.createGain()
  himig.gain.value = 0
  himig.connect(ctx.destination)
  try {
    const source = ctx.createBufferSource()
    source.buffer = await ctx.decodeAudioData(await (await fetch(HIMIG)).arrayBuffer())
    Object.assign(source, { loop: true, loopStart: SIMULA, loopEnd: SIMULA + HABA })
    source.connect(himig)
    source.start(0, SIMULA)
    himig.gain.setTargetAtTime(LAKAS, ctx.currentTime, .05) // at full strength from its first note
  } catch { himig = null } // no signal: the next touch tries again
}
// quiet: the music steps back, for the moment before an alkansya opens. It comes back once the cheer has rung out.
export function hina(quiet) {
  himig?.gain.cancelScheduledValues(ctx.currentTime)
  himig?.gain.setTargetAtTime(quiet ? 0 : LAKAS, ctx.currentTime + (quiet ? 0 : 1), quiet ? .25 : .9)
}
// The music starts as the app opens where the browser allows it, such as from the home screen on Android. Everywhere else a browser
// holds back all sound until the first touch, so the music waits, loaded, and any touch lets it go. What is off, or off the
// screen, keeps its place and goes on from there.
function gising() {
  if (!ctx) return
  if (off || document.hidden) return void ctx.suspend().catch(() => {})
  tugtog()
  if (ctx.state !== 'running') ctx.resume().catch(() => {})
}
document.addEventListener('visibilitychange', gising)
for (const touch of ['pointerdown', 'pointerup', 'touchend', 'keydown']) window.addEventListener(touch, gising, true) // which of them counts differs by browser

// The switch in Settings.
export function tahimik(now) {
  off = now
  if (off) tigil()
  gising()
  tunog(tela('settings'))
}

// Calls off what is still to come; what has begun rings out.
export function tigil() { for (const stop of later.splice(0)) stop() }

// ---------- every page has its own sound, and so does everything that is pressed on it
let page
export function pahina(now) {
  page = now
  if (now === 'pick') ['lata', 'kawayan', 'kahon', 'baboy', 'papel', 'kahon'].forEach((x, i) => tunog(x, i * 140, .6))
  else if (now === 'tansan' || now === 'history') tunog(now === 'tansan' ? 'tansan-3' : 'pahina', 0, 1.3) // thin sounds, so louder
  else tunog(tela(now), 0, .8)
  if (now === 'bill') tunog('oink-1', 160, .7)
}
// data-tunog on a button names another sound, or none.
function press(e) {
  awake = true // only the music comes before the first tap
  if (off) return
  gising()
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
