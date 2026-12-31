import { useLayoutEffect, useRef, useState } from 'react'
import AT from './eksena.js'
import { barya } from './barya.js'
import { peso } from './format.js'
import { dueOf, total } from './money.js'
import { BUKAS } from './words.js'
import { LAMAN, SAYA, eksena, mayPapel, papel } from './art.js'
import { bukasNg, hina, tunog } from './tunog.js'
import { Buo, lugarNg } from './Kalendaryo.jsx'
import { Barya, DAMI } from './Bote.jsx'
import { longestOf, pagesOf } from './pahina.js'
import { Button, Lila } from './ui.jsx'

// The day an alkansya is opened: an x-ray looks inside, then its own tool opens it, and the money flies.
// Everything is drawn on a sheet of 200 by 270; --u in style.css is one unit of it. y starts 70 above the drawings.
const row3 = (xs, ys, dip = 0) => ys.flatMap((y) => xs.map((x, i) => [x, y - Math.abs(i - 2) * dip]))
// The calendar's string goes over a nail, and holds it at two corners. It shows its month with the most money, and that lies on the dates, from the first on.
const PAKO = [100, -7.5], SULOK = [51.5, 32.5], K = 112 / 440
const buwanNg = (c) => {
  const cells = longestOf(pagesOf(c)), ym = dueOf(c, cells[0]).slice(0, 7), days = cells.map((x) => Number(dueOf(c, x).slice(8)))
  return { ym, mine: days.join(), lugar: lugarNg(ym).all.filter((p) => days.includes(p.d)).map(({ x, y, half }) => [44 + (10 + x + [30, 20, 41][half]) * K, 31 + (200 + y + [29, 17, 42][half]) * K, half ? .66 : 1]).reverse() }
}
const EKSENA = {
  same: { sara: ['lata-likod', 'lata-bunton', 'lata-harap', 'lata-takip', 'lata-hiwa'], tago: ['lata-bunton'], loob: [40, 62, 120, 115], gamit: 'abrelata', dulo: [32, 92], butas: [100, 50],
    lugar: row3([52, 76, 100, 124, 148], [104, 126, 148], 1.6) },
  growing: { sara: ['kawayan-1', 'kawayan-2', 'kawayan-buo', 'kawayan-lamat'], tago: ['kawayan-1', 'kawayan-2'], loob: [57, 52, 86, 124], gamit: 'itak', dulo: [50, 88], butas: [100, 70], lugar: [] },
  board: { sara: ['kahon-loob', 'kahon-harap', 'kahon-tabla-1', 'kahon-tabla-2', 'kahon-tabla-3'], tago: [], loob: [25, 93, 104, 80], gamit: 'martilyo', dulo: [24, 92], ikot: 80, butas: [152, 122],
    lugar: row3([33, 55, 77, 99, 121], [106, 132, 158]) },
  bill: { sara: ['baboy-likod2', 'baboy-bunton', 'baboy-harap', 'baboy-buo', 'baboy-lamat-1', 'baboy-lamat-2', 'piraso-1', 'piraso-2', 'piraso-3', 'piraso-4'], tago: ['baboy-likod2', 'baboy-bunton', 'baboy-harap', 'baboy-lamat-1', 'baboy-lamat-2', 'piraso-1', 'piraso-2', 'piraso-3', 'piraso-4'],
    loob: [54, 67, 118, 92], gamit: 'martilyo', dulo: [24, 92], butas: [132, 84], lugar: [] },
  dates: { sara: ['tali-2', 'pako'], tago: [], loob: [44, 31, 112, 160], gamit: 'gunting', dulo: [50, 59], butas: [100, 104] },
  bottle: { sara: ['bote-ibaba', 'bote-itaas', 'bote-hiwa'], tago: [], loob: [48, 20, 104, 155], gamit: 'itak', dulo: [50, 88], butas: [100, 58], lugar: [] },
}
const LAKI = .74 // the tool, next to the alkansya
const u = (n) => `calc(var(--u) * ${Math.round(n * 100) / 100})`, xy = (x, y) => `${u(x)} ${u(y)}`
const LIPAD = 30, BUHOS = 22 // how many pieces fly at you, and how many pour out and stay

export const kaya = () => !!document.body.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches // can it be shown here at all?

// A picture of paper without a colour, in the colour of the bill.
const Kulayan = ({ url, ratio, bill, className = '', style, ...rest }) => <span className={`kulayan ${papel(bill)} ${className}`} style={{ '--larawan': `url(${url})`, aspectRatio: ratio, ...style }} {...rest} />

const Piyesa = ({ n, tago, bill }) => {
  const [left, top, width] = AT[n], more = { 'data-p': n, className: `piyesa ${tago ? 'is-tago' : ''}`, style: { left: `${left}%`, top: `${top}%`, width: `${width}%` } }
  return n === 'baboy-bunton' ? <Kulayan url={eksena(n)} ratio="385 / 166" bill={bill} {...more} /> : <img src={eksena(n)} alt="" {...more} />
}

// What is inside, as high as it really is.
const Laman = ({ c, level, tago }) => {
  const [x, y, w, h] = EKSENA[c.kind].loob, paper = c.kind === 'bill'
  return (
    <div className={`loob loob--${c.kind} ${tago ? 'is-tago' : ''}`} data-p={tago ? 'laman' : undefined} style={{ left: u(x), top: u(y + 70), width: u(w), height: u(h) }}>
      <div style={{ top: `${6 + (1 - level) * 90}%`, width: u(144), left: u(w / 2 - 72) }}>
        {paper ? <><Kulayan url={LAMAN.papel} ratio="1300 / 961" bill={c.amount} /><img src={LAMAN.halo} alt="" /></> : <img src={LAMAN.barya} alt="" />}
      </div>
    </div>
  )
}

// The bills on the dates of the calendar, or the coins on the ground of the scene.
const Nakalagay = ({ c, k, level }) => k.lugar.slice(-Math.round(level * k.lugar.length) || k.lugar.length).map(([x, y, maliit = 1], i) => (
  <i key={i} data-lugar="" className={`lilipad lilipad--nakalagay ${c.kind === 'dates' ? `lilipad--papel ${papel(c.amount)}` : ''} mukha-${(i % 4) + 1}`} style={{ left: u(x), top: u(y + 70), scale: maliit }} />
))

export function Bukas({ c, early, onOpen, onEnd }) {
  const el = useRef(null), [buwan] = useState(() => c.kind === 'dates' && buwanNg(c)), k = { ...EKSENA[c.kind], ...buwan }, level = Math.min(1, total(c) / c.goal), done = useRef({ onOpen, onEnd })
  done.current = { onOpen, onEnd }
  useLayoutEffect(() => palabas(el.current, { c, k, level, early, onOpen: () => done.current.onOpen(), onEnd: () => done.current.onEnd() }), [])
  const paper = mayPapel(c), dates = c.kind === 'dates', bottle = c.kind === 'bottle', mixed = bottle ? [] : barya(c).filter((p) => p.v >= 20)
  const piece = (i) => (paper ? i % 6 !== 5 : mixed.length > 0 && i % 5 === 4) ? `lilipad--papel ${papel(paper ? c.amount : mixed[i % mixed.length].v)}` : `mukha-${(i % 4) + 1}`
  const [dx, dy] = k.dulo, [ax, ay, aw] = AT[k.gamit]
  return (
    <div className={`bukasan kulay--${c.kind}`} ref={el}>
      <Lila name="babae" from={1} />
      <p className="bukasan__sabi" data-p="sabi">{BUKAS.gamit[c.kind]}</p>
      <div className="entablado" data-p="entablado">
        {k.sara.includes('kawayan-1') && <Laman c={c} level={level} tago />}
        {bottle && <><Piyesa n="bote-likod" /><div className="buong-bote"><Barya n={Math.ceil(level * DAMI)} taas={440} /></div></>}
        {dates && <div className="sabit" data-p="sabit" style={{ transformOrigin: xy(PAKO[0], PAKO[1] + 70) }}>
          <Piyesa n="tali-1" />
          <div className="sabit" data-p="buo" style={{ transformOrigin: xy(SULOK[0], SULOK[1] + 70) }}><div className="buong-kalendaryo"><Buo ym={buwan.ym} mine={buwan.mine} /></div><Nakalagay c={c} k={k} level={level} /></div>
        </div>}
        {k.sara.map((n) => <Piyesa key={n} n={n} tago={k.tago.includes(n)} bill={c.amount} />)}
        {!dates && <Nakalagay c={c} k={k} level={level} />}
        {Array.from({ length: BUHOS }, (_, i) => <i key={i} data-buhos="" className={`lilipad is-tago ${piece(i)}`} style={{ left: u(k.butas[0]), top: u(k.butas[1] + 70) }} />)}
        <div className="gamit" data-p="gamit">
          <div data-p="palo" style={{ transformOrigin: xy((178 - dx) * LAKI, (58 - dy) * LAKI) }}>
            <img src={eksena(k.gamit)} alt="" style={{ left: u((ax * 2 - dx) * LAKI), top: u((ay * 2.7 - dy) * LAKI), width: u(aw * 2 * LAKI) }} />
            {dates && ['talim-1', 'talim-2'].map((n) => { const [bx, by, bw] = AT[n]; return <img key={n} src={eksena(n)} data-p={n} alt="" style={{ left: u((bx * 2 - dx) * LAKI), top: u((by * 2.7 - dy) * LAKI), width: u(bw * 2 * LAKI), transformOrigin: xy((83.5 - bx * 2) * LAKI, (59 - by * 2.7) * LAKI), zIndex: -1 }} /> })}
            {c.kind === 'same' && <img src={eksena('susi')} data-p="susi" alt="" style={{ left: u((13 - dx) * LAKI), top: u((60 - dy) * LAKI), width: u(38 * LAKI) }} />}
          </div>
        </div>
      </div>
      <div className="xray" data-p="xray">
        <p className="bukasan__sabi">{BUKAS.silip}</p>
        <div className="entablado"><div data-p="kamera">{dates ? <Nakalagay c={c} k={k} level={level} /> : bottle ? <div className="buong-bote"><Barya n={Math.ceil(level * DAMI)} /></div> : <Laman c={c} level={level} />}<Piyesa n={`xray-${c.kind}`} /></div></div>
        <p className="xray__pera" data-p="pera">{peso(0)}</p>
      </div>
      <i className="sinag" data-p="sinag" />
      <div className="entablado">
        <i className="kislap is-tago" data-p="kislap" style={{ left: u(k.butas[0]), top: u(k.butas[1] + 70) }} />
        {Array.from({ length: LIPAD }, (_, i) => <i key={i} data-lipad="" className={`lilipad is-tago ${piece(i)}`} style={{ left: u(k.butas[0]), top: u(k.butas[1] + 70) }} />)}
      </div>
      <Button look="pill" className="bukasan__laktaw" data-tunog="" onClick={() => { onOpen(); onEnd() }}>{BUKAS.laktaw}</Button>
    </div>
  )
}

// The whole show, in milliseconds from the tap.
function palabas(el, { c, k, level, early, onOpen, onEnd }) {
  const runs = [], queue = [], p = (n) => el.querySelector(`[data-p="${n}"]`), all = (n) => [...el.querySelectorAll(`[data-${n}]`)], { kind } = c, paper = mayPapel(c), sum = total(c)
  // one element, from its first moment to its last: [when, how it looks then, how it goes on from there]
  const track = (x, keys) => {
    const end = keys.at(-1)[0]
    runs.push(x.animate([...(keys[0][0] > 0 ? [{ ...keys[0][1], offset: 0 }] : []), ...keys.map(([ms, look, easing = 'linear']) => ({ ...look, offset: ms / end, easing }))], { duration: end, fill: 'both' }))
  }
  const at = (ms, f) => queue.push([ms, f])
  const sound = (name, ms, ...how) => at(ms, (now) => now - ms < 300 && tunog(name, 0, ...how)) // one that comes too late is left out
  const show = (n, ms) => track(p(n), [[ms, { opacity: 0 }], [ms, { opacity: 1 }], [ms + 1, { opacity: 1 }]])
  const hide = (n, ms) => track(p(n), [[ms, { opacity: 1 }], [ms, { opacity: 0 }], [ms + 1, { opacity: 0 }]])
  const SILIP = 700, LAPIT = 1500, TAAS = 3500, LAYO = 4700, GAMIT = 5700

  // ---------- the x-ray: a line of light goes down, and behind it the walls are glass; close up along the bottom, then up to the top of the money
  hina(true)
  const cut = (n) => ({ clipPath: `inset(0 0 ${n}% 0)` }), line = (y, opacity) => ({ transform: `translateY(${y}dvh)`, opacity })
  track(p('xray'), [[SILIP, cut(100)], [LAPIT, cut(0)], [LAYO, cut(0)], [LAYO + 650, cut(100)]])
  track(p('sinag'), [[SILIP - 200, line(0, 0)], [SILIP, line(0, 1)], [LAPIT, line(100, 1)], [LAPIT, line(100, 0)], [LAYO, line(100, 0)], [LAYO, line(100, 1)], [LAYO + 650, line(0, 1)], [LAYO + 800, line(0, 0)]])
  const [lx, ly, lw, lh] = k.loob, high = ly + 70 + lh * (.06 + (1 - level) * .9)
  const look = (x, y, s) => ({ transform: `translate(${50 - (x / 200) * s * 100}%, ${50 - (y / 270) * s * 100}%) scale(${s})` })
  const deep = Math.max(high + 12, ly + 70 + lh * .8), smooth = 'cubic-bezier(.45, 0, .3, 1)'
  track(p('kamera'), [
    [LAPIT, look(100, 135, 1), smooth], [LAPIT + 750, look(lx + lw * .27, deep, 2.6), 'cubic-bezier(.3, 0, .6, 1)'], [TAAS - 450, look(lx + lw * .74, deep - lh * .06, 2.45), smooth],
    [TAAS + 350, look(lx + lw * .5, high + 14, 2.2), 'linear'], [LAYO - 450, look(lx + lw * .5, high + 6, 2.05), smooth], [LAYO, look(100, 135, 1)],
  ])
  const from = LAPIT + 300, to = LAYO - 250
  for (let t = from; t <= to; t += 50) { const f = (t - from) / (to - from), n = t + 50 > to ? sum : Math.round(sum * (1 - (1 - f) ** 2)); at(t, () => { p('pera').textContent = peso(n) }) }
  sound('pihit', SILIP); sound(paper ? 'papel' : 'barya-dami', LAPIT + 200, .7)
  for (let t = from + 300, i = 0; t < to; t += 260, i++) sound(paper && i % 3 ? 'papel' : 'barya', t, .3 + i * .05, 1 + i * .02)

  // ---------- its own tool
  const hits = [], raise = 30, wrap = (x, y) => ({ transform: `translate(${u(x)}, ${u(y + 70)}) rotate(${k.ikot ?? 0}deg)` }), swing = (d) => ({ transform: `rotate(${d}deg)` })
  const away = k.ikot ? [150, 60] : [200, -60]
  let B // the moment it opens
  if (kind === 'same') {
    const rim = (i, n = 16) => { const a = (i / n) * Math.PI; return wrap(100 + 65 * Math.cos(a), 57 + 18 * Math.sin(a)) }, go = GAMIT + 400, stop = go + 1700
    track(p('gamit'), [[GAMIT - 350, wrap(165 + 90, 57 - 70), 'cubic-bezier(.2, .8, .3, 1)'], [go - 100, rim(0)], ...Array.from({ length: 17 }, (_, i) => [go + (i / 16) * (stop - go), rim(i)]), [stop + 420, wrap(35 + 200, -20)]])
    track(p('palo'), Array.from({ length: 14 }, (_, i) => [go + i * 130, swing(i % 2 ? 5 : 0), 'ease-in-out']))
    track(p('susi'), [[go, { transform: 'scaleX(1)' }], ...Array.from({ length: 10 }, (_, i) => [go + (i + 1) * 170, { transform: `scaleX(${i % 2 ? 1 : .15})` }, 'ease-in-out'])])
    track(p('lata-hiwa'), [[go, { clipPath: 'inset(0 0 0 100%)' }], ...Array.from({ length: 16 }, (_, i) => [go + ((i + 1) / 16) * (stop - go), { clipPath: `inset(0 0 0 ${50 + 50 * Math.cos(((i + 1) / 16) * Math.PI)}%)` }])])
    for (let t = go; t < stop; t += 170) sound('pihit', t, .7, 1.2)
    B = stop + 420
    track(p('lata-takip'), [[B - 260, { transform: 'none' }], [B - 200, { transform: 'rotate(-2deg)' }], [B - 130, { transform: 'rotate(2.4deg)' }], [B - 60, { transform: 'rotate(-1.4deg)' }], [B, { transform: 'none' }, 'cubic-bezier(.1, .7, .5, 1)'],
      [B + 380, { transform: `translate(${u(26)}, ${u(-120)}) rotate(-160deg)` }, 'cubic-bezier(.5, 0, .9, .5)'], [B + 900, { transform: `translate(${u(70)}, ${u(260)}) rotate(-420deg)` }]])
    hide('lata-hiwa', B)
    track(p('lata-bunton'), [[B, { opacity: 0, transform: 'translateY(45%)' }], [B, { opacity: 1, transform: 'translateY(45%)' }, 'cubic-bezier(.2, .8, .4, 1)'], [B + 240, { opacity: 1, transform: 'translateY(-7%)' }, 'ease-in'], [B + 360, { opacity: 1, transform: 'none' }]])
    sound('lata', B - 200, .6); sound('lata', B - 90, .7)
  } else if (kind === 'dates') {
    // two snips: after the first the calendar swings by one corner, after the second it falls off the wall
    const one = GAMIT + 650, two = one + 1150, turn = (d) => ({ transform: `rotate(${d}deg)` }), [ax, ay, bx, by] = [125, 12.5, 80, 17.6]
    B = two + 60
    hits.push([one, .3], [two, .4])
    track(p('gamit'), [[GAMIT - 300, wrap(ax + away[0], ay + away[1]), 'cubic-bezier(.2, .8, .3, 1)'], [one - 300, wrap(ax, ay)], [one + 120, wrap(ax, ay), smooth], [two - 400, wrap(bx, by)], [two + 60, wrap(bx, by), 'ease-in'], [two + 600, wrap(bx + away[0], by + away[1])]])
    track(p('palo'), [[one - 300, swing(3), 'ease-in-out'], [one - 90, swing(0)], [one + 120, swing(0)], [two - 400, swing(3), 'ease-in-out'], [two - 90, swing(0)]])
    for (const [n, side] of [['talim-1', 1], ['talim-2', -1]]) track(p(n), [one, two].flatMap((t) => [[t - 420, turn(side * 3), 'ease-out'], [t - 200, turn(side * 15), 'ease-in'], [t, turn(0)], [t + 130, turn(0), 'ease-out']]).concat([[two + 300, turn(side * 5)]]))
    const swingBy = (n, ds) => track(p(n), [[one, turn(0), 'ease-in-out'], ...[340, 620, 860, 1040].map((ms, i) => [one + ms, turn(ds[i]), 'ease-in-out']), ...(n === 'buo' ? [[B, turn(ds[3]), 'cubic-bezier(.5, 0, .9, .6)'], [B + 720, { transform: `translate(${u(-10)}, ${u(260)}) rotate(58deg)` }]] : [])])
    swingBy('sabit', [-19, -9, -15, -13]); swingBy('buo', [31, 16, 25, 22]); swingBy('tali-2', [66, 40, 56, 51])
    track(p('tali-1'), [[two, turn(0), 'ease-in-out'], [two + 260, turn(-52), 'ease-in-out'], [two + 460, turn(-28), 'ease-in-out'], [two + 640, turn(-38)]])
    for (const x of all('lugar').filter((x) => p('buo').contains(x))) track(x, [[B, { opacity: 1 }], [B + 90, { opacity: 0 }]]) // from here on it flies
    sound('magnet', one - 40, .7, 1.3); sound('papel', one + 200, .8); sound('papel', one + 560, .5); sound('magnet', two - 40, .7, 1.3)
  } else {
    // up, and down on it: [when it lands, where, how hard]
    const G = GAMIT, blows = { growing: [[G + 500, 100, 46, 1], [G + 1250, 100, 50, 1]], board: [[G + 500, 152, 119, .8], [G + 1050, 152, 91, .9], [G + 1650, 152, 148, 1]], bill: [[G + 450, 124, 62, .4], [G + 720, 124, 62, .45], [G + 1650, 124, 64, 1.3]], bottle: [[G + 500, 100, 58, .9], [G + 1250, 100, 61, 1.1]] }[kind]
    const move = [[G - 300, wrap(blows[0][1] + away[0], blows[0][2] + away[1]), 'cubic-bezier(.2, .8, .3, 1)'], [G + 150, wrap(blows[0][1], blows[0][2])]], arm = [[G + 150, swing(raise * blows[0][3]), 'ease-in-out']]
    blows.forEach(([t, x, y, hard], i) => {
      const next = blows[i + 1]
      hits.push([t, hard]); move.push([t, wrap(x, y)], [t + 70, wrap(x, y)])
      arm.push([t - 130, swing(raise * hard), 'cubic-bezier(.6, 0, 1, .6)'], [t, swing(0)], [t + 60, swing(0), 'ease-out'])
      if (next) { move.push([(t + next[0]) / 2, wrap(next[1], next[2])]); arm.push([next[0] - 200, swing(raise * next[3]), 'ease-in-out']) }
    })
    B = blows.at(-1)[0] + 60
    move.push([B + 500, wrap(blows.at(-1)[1] + away[0], blows.at(-1)[2] + away[1] * .6)])
    track(p('gamit'), move); track(p('palo'), [...arm, [B + 400, swing(raise)]])
    if (kind === 'growing') {
      const crack = (n) => ({ clipPath: `inset(0 0 ${n}% 0)` })
      track(p('kawayan-lamat'), [[hits[0][0], crack(100)], [hits[0][0] + 90, crack(62)], [hits[1][0], crack(62)], [hits[1][0] + 60, crack(0)]])
      hide('kawayan-buo', B); hide('kawayan-lamat', B); show('laman', B)
      for (const [n, side] of [['kawayan-1', -1], ['kawayan-2', 1]]) track(p(n), [[B, { opacity: 0, transform: 'none' }], [B, { opacity: 1, transform: 'none' }, 'cubic-bezier(.2, .7, .4, 1)'], [B + 380, { opacity: 1, transform: `translateX(${u(side * 13)}) rotate(${side * 19}deg)` }, 'ease-in-out'], [B + 560, { opacity: 1, transform: `translateX(${u(side * 13)}) rotate(${side * 15}deg)` }]])
      sound('kawayan', hits[0][0], 1.2)
    }
    if (kind === 'board') {
      const jolt = (n, t) => [[t, { transform: 'none' }], [t + 50, { transform: `translate(${u(-1.4)}, 0)` }], [t + 120, { transform: 'none' }]]
      ;[2, 1, 3].forEach((n, i) => {
        const t = hits[i][0], drop = [0, 78, 50, 22][n]
        track(p(`kahon-tabla-${n}`), [...(i ? jolt(n, hits[0][0]) : []), [t, { transform: 'none' }, 'ease-out'], [t + 150, { transform: `translate(${u(9)}, ${u(-9)}) rotate(24deg)` }, 'cubic-bezier(.5, 0, .9, .6)'], [t + 520, { transform: `translate(${u(8 + i * 5)}, ${u(drop + 4)}) rotate(${96 + i * 12}deg)` }, 'ease-out'], [t + 600, { transform: `translate(${u(9 + i * 5)}, ${u(drop + 1)}) rotate(${88 + i * 12}deg)` }]])
        sound('kahon', t, 1.1); if (i < 2) sound('kahon', t + 520, .5)
      })
    }
    if (kind === 'bottle') {
      const slit = (n) => ({ clipPath: `inset(0 ${n}% 0 ${n}%)` }), off = 'cubic-bezier(.5, 0, .9, .5)'
      track(p('bote-hiwa'), [[hits[0][0], slit(50)], [hits[0][0] + 90, slit(24)], [hits[1][0], slit(24)], [hits[1][0] + 60, slit(0)]])
      hide('bote-hiwa', B)
      track(p('bote-itaas'), [[B, { transform: 'none' }, 'cubic-bezier(.1, .7, .5, 1)'], [B + 380, { transform: `translate(${u(-34)}, ${u(-120)}) rotate(-130deg)` }, off], [B + 900, { transform: `translate(${u(-84)}, ${u(260)}) rotate(-330deg)` }]])
      for (const x of all('taas')) if (x.classList.contains('is-done')) track(x, [[B, { opacity: 1 }], [B + 120, { opacity: 0 }]]) // what stood in the top spills over
      sound('kahon', hits[0][0], 1.1); sound('barya', hits[0][0] + 40, .7); sound('kahon', hits[1][0], 1.2)
    }
    if (kind === 'bill') {
      show('baboy-lamat-1', hits[1][0]); show('baboy-lamat-2', hits[2][0])
      sound('baboy', hits[0][0], .8); sound('baboy', hits[1][0], .9); sound('oink', hits[1][0] + 180, .8)
      for (const n of ['baboy-likod2', 'baboy-harap']) show(n, B)
      hide('baboy-buo', B)
      for (const n of ['baboy-lamat-1', 'baboy-lamat-2']) at(B, () => { p(n).style.visibility = 'hidden' })
      track(p('baboy-bunton'), [[B, { opacity: 0, transform: 'translateY(40%)' }], [B, { opacity: 1, transform: 'translateY(40%)' }, 'cubic-bezier(.2, .8, .4, 1)'], [B + 260, { opacity: 1, transform: 'translateY(-10%)' }, 'ease-in'], [B + 380, { opacity: 1, transform: 'none' }]])
      ;[[-62, -58, -200], [34, -86, 170], [70, -34, 260], [-6, -104, -140]].forEach(([x, y, turn], i) => {
        const go = (f, g) => ({ opacity: 1, transform: `translate(${u(112 + x * f)}, ${u(52 + y * f * 1.3 + g)}) rotate(${turn * f}deg)` })
        track(p(`piraso-${i + 1}`), [[B, { ...go(0, 0), opacity: 0 }], [B, go(0, 0), 'cubic-bezier(.1, .7, .6, 1)'], [B + 340, go(1, 0), 'cubic-bezier(.5, 0, .9, .6)'], [B + 1000, go(1.7, 330)]])
      })
    }
  }
  // it shakes when it is hit
  if (hits.length) track(p('entablado'), hits.flatMap(([t, hard]) => [[t, { translate: '0 0' }], [t + 40, { translate: `0 ${3 * hard}px` }], [t + 100, { translate: `0 ${-2 * hard}px` }], [t + 170, { translate: '0 0' }]]))
  for (const [t, hard] of [...hits, [B, 2]]) at(t, () => navigator.vibrate?.(Math.round(18 * hard)))

  // ---------- open: a flash, money everywhere, some of it right at you
  track(p('sabi'), [[LAYO + 650, { opacity: 0 }], [LAYO + 900, { opacity: 1 }], [B, { opacity: 1 }], [B + 200, { opacity: 0 }]])
  track(p('kislap'), [[B, { opacity: 0, transform: 'scale(.2)' }], [B + 90, { opacity: 1, transform: 'scale(1)' }, 'ease-out'], [B + 700, { opacity: 0, transform: 'scale(1.8)' }]])
  const throwTo = (x, vx, vy, g, long, big, turn, last) => { // thrown up, and down again by its own weight
    const n = 9, keys = Array.from({ length: n + 1 }, (_, i) => { const s = i / n; return [B + s * long, { opacity: 1, transform: `translate(${u(vx * s)}, ${u(vy * s + g * s * s)}) rotate(${turn * s}deg) scale(${.5 + (big - .5) * Math.min(1, s * 1.6)})` }] })
    track(x, [[B, { ...keys[0][1], opacity: 0 }], ...keys, ...(last ? [[B + long + 60, keys[n][1]]] : [])])
  }
  const spread = (i, n) => ((i * 7) % n) / (n - 1) * 2 - 1 // -1 to 1, not in a row
  all('lipad').forEach((x, i) => { const s = spread(i, LIPAD); throwTo(x, s * (90 + (i % 3) * 40), -210 - ((i * 13) % 90), 420 + ((i * 11) % 80), 900 + (i % 5) * 90, i % 6 === 0 ? 3.4 : 1 + (i % 3) * .3, s * 500) })
  const [bx, by] = k.butas
  all('buhos').forEach((x, i) => { // these come to rest on the ground, the later ones on top
    if (kind === 'same' || paper) return
    const s = spread(i, BUHOS), level2 = i > 14 ? 9 : 0, land = kind === 'board' ? 178 - bx + s * (level2 ? 14 : 26) : (s < 0 ? -1 : 1) * ({ growing: 6, bottle: 20 }[kind] ?? 0) + s * (level2 ? 26 : 62), floor = 178 - level2 - by + (i % 3) * 2, vy = -60 - (i % 4) * 14
    throwTo(x, land, vy, floor - vy, 520 + i * 26, .95, s * 300, true)
  })
  sound(bukasNg(kind), B, 1.2); sound('saya', B + 120, 1); sound(paper ? 'papel' : 'barya-dami', B + 150); sound('barya-dami', B + 520, .8)
  if (kind === 'bill') sound('oink-3', B + 420, .8)
  at(B + 760, onOpen)
  track(el, [[0, { opacity: early ? 1 : 0 }], [220, { opacity: 1 }], [B + 760, { opacity: 1 }], [B + 1150, { opacity: 0 }]])
  at(B + 1140, onEnd)

  // Everything waits until the pictures are there, but not for long. From then on the page, the numbers and the sounds follow the clock of the moving parts.
  const clock = runs.at(-1)
  let frame, began
  const tick = () => {
    const now = clock.currentTime ?? 0
    while (queue[0]?.[0] <= now) queue.shift()[1](now)
    if (queue.length) frame = requestAnimationFrame(tick)
  }
  const go = () => { if (began) return; began = true; runs.forEach((a) => a.play()); tick() }
  queue.sort((a, b) => a[0] - b[0])
  runs.forEach((a) => a.pause())
  const late = setTimeout(go, 800)
  Promise.allSettled([...el.querySelectorAll('img')].map((i) => i.decode?.())).then(go)
  return () => { began = true; clearTimeout(late); cancelAnimationFrame(frame); runs.forEach((a) => a.cancel()); hina(false) }
}

// The girl of the starting page, both hands up.
export const Saya = () => (
  <div className="saya" role="img" aria-label={BUKAS.saya}><img src={SAYA[1]} alt="" /><img src={SAYA[2]} alt="" /><img src={SAYA[0]} alt="" /></div>
)

const PAPELITO = ['#ffc21c', '#ee5429', '#64a031', '#2b938b', '#e06a94', '#a583f2', '#7cc8f5']
export function Papelitos() { // confetti
  const el = useRef(null)
  useLayoutEffect(() => {
    if (!kaya()) return
    const runs = [...el.current.children].map((x, i) => {
      const r = (n) => ((i * 7919 + n * 104729) % 997) / 997, sway = (r(1) - .5) * 26, turn = (r(2) > .5 ? 1 : -1) * (360 + r(3) * 720)
      return x.animate([0, .25, .5, .75, 1].map((f, j) => ({ transform: `translate(${j % 2 ? sway : -sway * .4}vw, ${f * 112}dvh) rotate(${turn * f}deg) rotateX(${f * 900 * (r(4) + .4)}deg)`, easing: 'ease-in-out' })), { duration: 2600 + r(5) * 2600, delay: r(6) * 1500 + (i % 3 === 0 ? 1600 : 0), fill: 'both' })
    })
    return () => runs.forEach((a) => a.cancel())
  }, [])
  return kaya() ? <div className="papelitos" aria-hidden="true" ref={el}>{Array.from({ length: 84 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 101}%`, background: PAPELITO[i % 7], width: [9, 6, 10][i % 3], height: [14, 16, 10][i % 3], borderRadius: i % 3 === 2 ? '50%' : 1 }} />)}</div> : null
}
