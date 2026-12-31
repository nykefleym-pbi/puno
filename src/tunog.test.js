import { readdirSync } from 'node:fs'
import { beforeAll, beforeEach, expect, test, vi } from 'vitest'
import { dropped, reached } from './words.js'

// Stands in for the browser's sound: it notes what is played, and when.
const played = [], levels = []
class Sound {
  currentTime = 0; state = 'suspended'; destination = {}
  constructor() { ctx = this }
  createDynamicsCompressor() { return { connect: () => {} } }
  createGain() { const gain = { cancelScheduledValues: () => {}, setTargetAtTime: (v) => { gain.value = v } }; levels.push(gain); return { gain, connect: () => {} } }
  createBufferSource() {
    const source = { playbackRate: {}, connect: (x) => x, start: (when) => { if (source.loop) { music = source; return } played.push(source); source.name = source.buffer; source.when = Math.round(when * 1000) }, stop: () => { source.stopped = true } }
    return source
  }
  async decodeAudioData(data) { return data }
  async suspend() { this.state = 'suspended' }
  async resume() { if (allowed) this.state = 'running' }
}
let music, ctx, allowed = false // allowed: whether the browser lets sound through
const names = () => played.map((s) => s.name)
let s
beforeAll(async () => {
  window.AudioContext = Sound
  globalThis.fetch = async (url) => ({ arrayBuffer: async () => url.match(/([^/]+)\.mp3/)[1] })
  s = await import('./tunog.js')
  s.tahimik(false)
  await new Promise((r) => setTimeout(r, 50))
})
beforeEach(() => { played.length = 0; document.body.innerHTML = '' })
const press = (html) => { document.body.innerHTML = html; document.body.firstChild.click() }

test('the music is loaded and at full strength as the app opens; held back, any touch starts it', () => {
  expect(music?.buffer).toBe('himig')
  expect(levels[0].value).toBe(.2)
  expect(ctx.state).toBe('suspended')
  allowed = true
  window.dispatchEvent(new Event('touchend'))
  expect(ctx.state).toBe('running')
  expect(names()).toEqual([])
})

test('no button sounds before the first tap; then every button has the sound of its page', () => {
  s.pahina('same')
  expect(names()).toEqual([])
  press('<button>Ihulog</button>')
  expect(names()).toEqual(['lata-1'])
  press('<button>Ihulog</button>')
  expect(names()).toEqual(['lata-1', 'lata-2'])
  press('<p>hindi button</p>')
  press('<button data-tunog="">may sarili</button>')
  press('<a href="#history">ang pahina ang tutunog</a>')
  expect(names()).toHaveLength(2)
  press('<button data-tunog="barya">₱20</button>')
  expect(names().at(-1)).toBe('barya-1')
})

test('the music goes round without a seam and steps back for an opening', async () => {
  await vi.waitFor(() => expect(music?.buffer).toBe('himig'))
  expect(music.loopEnd - music.loopStart).toBeCloseTo(78.367, 2)
  expect(levels[0].value).toBe(.2)
  s.hina(true)
  expect(levels[0].value).toBe(0)
  s.hina(false)
  expect(levels[0].value).toBe(.2)
  const was = music
  press('<button>Ihulog</button>')
  expect(music).toBe(was)
})

test('it rests while the app is not on the screen, whatever is touched', () => {
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
  document.dispatchEvent(new Event('visibilitychange'))
  s.tunog('magnet')
  window.dispatchEvent(new Event('pointerup'))
  expect(ctx.state).toBe('suspended')
  hidden.mockRestore()
  document.dispatchEvent(new Event('visibilitychange'))
  expect(ctx.state).toBe('running')
})

test('the switch in Settings turns everything off, whatever happens after it, and on again', () => {
  s.tahimik(true)
  press('<button>Ihulog</button>')
  s.pahina('settings')
  document.dispatchEvent(new Event('visibilitychange'))
  window.dispatchEvent(new Event('touchend'))
  expect(names()).toEqual([])
  expect(ctx.state).toBe('suspended')
  s.tahimik(false)
  expect(ctx.state).toBe('running')
  expect(names().map((x) => x.replace(/-\d$/, ''))).toEqual(['pihit'])
})

test('every page opens with its own sound, and the pig oinks', () => {
  const opens = (page) => { played.length = 0; s.pahina(page); return names().map((x) => x.replace(/-\d$/, '')) }
  expect(opens('growing')).toEqual(['kawayan'])
  expect(opens('board')).toEqual(['kahon'])
  expect(opens('bill')).toEqual(['baboy', 'oink'])
  expect(opens('tansan')).toEqual(['tansan'])
  expect(opens('history')).toEqual(['pahina'])
  expect(opens('settings')).toEqual(['pihit'])
  expect(opens('pick')).toEqual(['lata', 'kawayan', 'kahon', 'baboy', 'papel', 'kahon'])
  expect(opens(undefined)).toEqual(['barya'])
})

test('what is still to come can be called off, and every name that is used has a recording', () => {
  s.tunog('magnet')
  s.tunog('magnet', 300)
  s.tigil()
  expect(played.map((x) => [x.when, !!x.stopped])).toEqual([[0, false], [300, true]])
  const files = readdirSync('src/tunog').filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4))
  for (const name of [...Object.values(s.OINK), 'magnet', 'pahina', 'dikit-1', 'papel-1', 'barya-dami', 'lata-bukas', 'kawayan-bukas', 'kahon-bukas', 'baboy-bukas']) expect(files).toContain(name)
})

test('only shaking back and forth is a shake', () => {
  const run = vi.fn(), stop = s.kalog(run)
  const feel = (...list) => { for (const [x, z] of list) window.dispatchEvent(Object.assign(new Event('devicemotion'), { accelerationIncludingGravity: { x, y: 0, z } })) }
  feel([0, 9.8], [2, 9], [5, 6], [9, 2], [9.8, 0], [9.8, 0]) // turned on its side
  feel(...Array(40).fill([0, 9.8]), [30, 9.8], [30, 9.8], [0, 9.8]) // put down hard
  expect(run).not.toHaveBeenCalled()
  vi.useFakeTimers({ now: Date.now() + 5000 })
  feel(...Array(40).fill([0, 9.8]), [25, 9.8], [-25, 9.8], [25, 9.8])
  expect(run).toHaveBeenCalledTimes(1)
  vi.useRealTimers()
  stop()
  feel([25, 9.8], [-25, 9.8], [25, 9.8])
  expect(run).toHaveBeenCalledTimes(1)
})

test('an iPhone is asked once, and the hulog goes on whatever the answer is', async () => {
  const ask = vi.fn(async () => { throw new Error('no') }), then = vi.fn()
  window.DeviceMotionEvent = globalThis.DeviceMotionEvent = { requestPermission: ask }
  s.payag(then)
  await vi.waitFor(() => expect(then).toHaveBeenCalledTimes(1))
  s.payag(then)
  expect(then).toHaveBeenCalledTimes(2)
  expect(ask).toHaveBeenCalledTimes(1)
  delete window.DeviceMotionEvent
})

test('each line after a hulog comes up once before any comes back; amounts and parts of the target are said when they are reached', () => {
  const lines = Array.from({ length: 43 }, (_, i) => dropped(50, i + 1, 1))
  expect(new Set(lines).size).toBe(43)
  expect(lines).toContain('₱50 pasok! Budol-proof ka muna ngayon!')
  expect(lines).toContain('₱50, pasok! Ang sarap pakinggan.')
  expect(dropped(50, 5, 5)).toBe('₱50, pasok! 5 sunod na!')
  expect(reached(80, 100, 7300)).toEqual(['₱100 na! Uy, may progress!'])
  expect(reached(100, 120, 7300)).toEqual([])
  expect(reached(4950, 5000, 10000)).toEqual(['₱5,000 na! Angas mo naman!', '50% complete! Halfway to your dreams!'])
  expect(reached(7280, 7300, 7300)).toEqual(['100% complete! LEGENDARY IPON ACHIEVED!'])
})
