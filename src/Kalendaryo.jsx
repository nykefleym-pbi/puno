import { memo } from 'react'
import { addDays, dateAt } from './money.js'
import { KALENDARYO as K } from './words.js'
import { araw, buwanSaLangit, pista } from './kalendaryo.js'

// One page of the wall calendar that hangs in every Filipino kitchen. It is all one drawing, so it looks the same on every phone.
// A page is 420 wide: seven days of 60. The 29th to the 31st share a box with the week before when the month needs a sixth row.
const ASUL = '#1f2c6d', PULA = '#d3281c', PUTI = '#fffdf6', LINYA = '#8a90b4', LALIM = 58, ULO = 50
export const TAAS = 418
const dalawa = (n) => String(n).padStart(2, '0')

// Where every day of a month stands: { d, x, y, half }, from the left and top of its box. half: 1 above, 2 below the line of a shared box.
export function lugarNg(ym) {
  const first = `${ym}-01`, blank = new Date(first).getUTCDay(), days = Number(addDays(dateAt('monthly', first, 1), -1).slice(8))
  return { blank, days, all: Array.from({ length: days }, (_, i) => {
    const spot = i + blank, row = Math.floor(spot / 7)
    return { d: i + 1, x: (spot % 7) * 60, y: ULO + Math.min(row, 4) * LALIM, linggo: spot % 7 === 0, half: row === 5 ? 2 : row === 4 && spot + 7 < blank + days ? 1 : 0 }
  }) }
}
// The part of its box that a day takes, in percent of the page: what a finger taps, and what a bill covers.
export const kahon = ({ x, y, half }) => ({ left: `${(x / 420) * 100}%`, top: `${((y + (half === 2 ? LALIM / 2 : 0)) / TAAS) * 100}%`, width: `${100 / 7}%`, height: `${((half ? LALIM / 2 : LALIM) / TAAS) * 100}%` })

const Sulat = ({ s, w, fill = ASUL, malaki, children, ...rest }) => <text textAnchor="middle" fontFamily={malaki ? 'Anton, Impact, sans-serif' : 'Alegreya Sans, sans-serif'} fontWeight={malaki ? 400 : 700} fontSize={s} fill={fill} textLength={w} lengthAdjust={w ? 'spacingAndGlyphs' : undefined} {...rest}>{children}</text>

// The moon with a sleepy face. What is dark is red.
const DILIM = ['M0-14A14 14 0 0 1 0 14A14 14 0 0 1 0-14Z', 'M0-14A14 14 0 0 0 0 14A22 22 0 0 0 0-14Z', '', 'M0-14A14 14 0 0 1 0 14A22 22 0 0 1 0-14Z']
const Buwan = ({ phase, days, name, x, y }) => {
  const guhit = phase ? PULA : PUTI, side = phase === 1 ? 5.5 : phase === 3 ? -5.5 : 0
  return (
    <g transform={`translate(${x + 30} ${y})`}>
      <Sulat s="6.6" y="10" fill={PULA}>{K.langit[phase]}</Sulat>
      <g transform="translate(0 27)">
        <circle r="14" fill={PUTI} stroke={PULA} strokeWidth="1.1" />
        <path d={DILIM[phase]} fill={PULA} />
        <g fill="none" stroke={guhit} strokeWidth="1" strokeLinecap="round" transform={`translate(${side} 0) scale(${side ? .8 : 1} 1)`}>
          <path d="M-7.5-4.6Q-5-7-2.4-4.8M2.4-4.8Q5-7 7.5-4.6M-7-2.4Q-5-.6-3-2.2M3-2.2Q5-.6 7-2.4M0-4Q-1.8 1-1.6 2.6Q0 4 1.6 2.6M-4 6.6Q0 9.6 4 6.6M-3 6.9Q0 7.6 3 6.9" />
        </g>
      </g>
      <Sulat s="7.4" y="51" fill={PULA}>{name} {days.join(', ')}</Sulat>
    </g>
  )
}

// The month before and the month after, small.
const Maliit = ({ ym, x }) => {
  const { all } = lugarNg(ym), [y, m] = ym.split('-')
  return (
    <g transform={`translate(${x} 346)`}>
      <rect width="82" height="70" fill={PUTI} stroke={ASUL} strokeWidth="1" />
      <Sulat malaki s="8.4" x="4" y="10" textAnchor="start" fill={PULA}>{K.buwan[m - 1].toUpperCase()}</Sulat><Sulat malaki s="8.4" x="78" y="10" textAnchor="end">{y}</Sulat>
      {K.araw.map((a, i) => <Sulat key={a} s="4.6" x={7.5 + i * 11.2} y="18" fill={i ? ASUL : PULA}>{a}</Sulat>)}
      {all.map(({ d, x: left, y: top, linggo, half }) => <Sulat key={d} s="7.4" x={7.5 + (left / 60) * 11.2} y={26 + ((top - ULO) / LALIM + (half === 2 ? 1 : 0)) * 8} fill={linggo ? PULA : ASUL}>{d}</Sulat>)}
    </g>
  )
}

// today, late: the days of the month the app points at. mine: the days that have a hulog; the others are printed lighter.
export const Mukha = memo(function Mukha({ ym, today, late = '', mine }) {
  const { blank, days, all } = lugarNg(ym), [y, m] = ym.split('-').map(Number), name = K.buwan[m - 1]
  const near = (n) => new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7), holidays = pista(y), here = new Map(holidays.filter(([date]) => date.startsWith(ym)).map(([date, id]) => [Number(date.slice(8)), id]))
  const free = [...Array.from({ length: blank }, (_, i) => i), ...Array.from({ length: Math.max(0, 35 - blank - days) }, (_, i) => blank + days + i)] // the empty boxes: there are always four
  const naiwan = String(late).split(',').map(Number), sarili = mine?.split(',').map(Number)
  return (
    <>
      <rect width="420" height={TAAS} fill={PUTI} />
      <path d={`M0 0H112V28H0ZM308 0H420V28H308Z`} fill={ASUL} /><path d="M114 0H306V28H114Z" fill={PULA} />
      <Sulat malaki s="25" x="56" y="24" letterSpacing="1.5" fill={PUTI}>{y}</Sulat><Sulat malaki s="25" x="210" y="24" letterSpacing=".6" fill={PUTI}>{name.toUpperCase()}</Sulat><Sulat malaki s="25" x="364" y="24" letterSpacing="1.5" fill={PUTI}>{y}</Sulat>
      {K.araw.map((a, i) => <Sulat key={a} malaki s="16" x={30 + i * 60} y="46" letterSpacing=".4" fill={i ? ASUL : PULA}>{a}</Sulat>)}
      {buwanSaLangit(ym).map(([phase, list], i) => <Buwan key={phase} phase={phase} days={list} name={name} x={(free[i] % 7) * 60} y={ULO + Math.floor(free[i] / 7) * LALIM} />)}
      {all.map(({ d, x, y: top, linggo, half }) => {
        const holiday = here.get(d), red = linggo || holiday, now = d === today, missed = naiwan.includes(d), color = now ? PUTI : red ? PULA : ASUL
        const tsino = araw(`${ym}-${dalawa(d)}`)
        return (
          <g key={d} transform={`translate(${x} ${top})`} opacity={sarili && !sarili.includes(d) ? .3 : 1}>
            {now && <path d={half === 1 ? `M0 0H60L0 ${LALIM}Z` : half === 2 ? `M60 0V${LALIM}H0Z` : `M0 0H60V${LALIM}H0Z`} fill={red ? PULA : ASUL} />}
            {missed && !now && <path d={half === 1 ? 'M2.5 2.5H54L2.5 52Z' : half === 2 ? 'M57.5 6V55.5H6Z' : 'M2.5 2.5H57.5V55.5H2.5Z'} fill="none" stroke={red ? PULA : ASUL} strokeWidth="2.6" strokeDasharray="6 4" />}
            {half
              ? <><Sulat malaki s="26" x={half === 1 ? 19 : 42} y={half === 1 ? 26 : 53} fill={color}>{d}</Sulat></>
              : <>
                <Sulat malaki s="49" x={d < 10 ? 34 : 36} y="48.5" w={d < 10 ? undefined : 43} fill={color}>{d}</Sulat>
                {[...tsino].map((a, i) => <text key={i} x="7.6" y={13 + i * 9} textAnchor="middle" fontSize="8" fontFamily="sans-serif" fill={now ? PUTI : PULA}>{a}</text>)}
              </>}
            {holiday && !half && [2.6, 0].map((edge) => K.pista[holiday].map((line, i, list) => <Sulat key={`${edge} ${i}`} s="8.4" x="33" y={34 + (i - (list.length - 1) / 2) * 8.4} fill={PULA} stroke={edge ? PUTI : undefined} strokeWidth={edge} strokeLinejoin="round">{line}</Sulat>))}
          </g>
        )
      })}
      <g fill="none" stroke={LINYA} strokeWidth=".9">
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${ULO + i * LALIM}H420`} />)}
        {[1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 60} ${ULO}V${ULO + 5 * LALIM}`} />)}
        {all.filter((p) => p.half === 2).map((p) => <path key={p.d} d={`M${p.x + 60} ${p.y}L${p.x} ${p.y + LALIM}`} />)}
      </g>
      <Maliit ym={near(-1)} x="0" /><Maliit ym={near(1)} x="338" />
      <g transform="translate(88 346)">
        <rect width="112" height="70" fill={PUTI} stroke={ASUL} strokeWidth="1" /><rect x="22" y="3" width="68" height="9.5" fill={PULA} />
        <Sulat malaki s="7.4" x="56" y="10.6" letterSpacing=".3" fill={PUTI}>{K.pistaNg}</Sulat>
        {holidays.map(([date, id], i) => <g key={id} transform={`translate(0 ${18.6 + i * 5.35})`}>
          <Sulat s="5.6" x="6" textAnchor="start" fill={PULA}>{K.buwan[date.slice(5, 7) - 1].slice(0, 3)}</Sulat><Sulat s="5.6" x="26" textAnchor="end" fill={PULA}>{Number(date.slice(8))}</Sulat><Sulat s="5.6" x="31" textAnchor="start">{K.pista[id].join(' ')}</Sulat>
        </g>)}
      </g>
      <g transform="translate(206 346)">
        <rect width="126" height="70" fill={PUTI} stroke={ASUL} strokeWidth="1" /><rect x="26" y="3" width="74" height="9.5" fill={ASUL} />
        <Sulat malaki s="7.4" x="63" y="10.6" letterSpacing="1" fill={PUTI}>{K.tala}</Sulat>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M7 ${24 + i * 10}H119`} stroke={LINYA} strokeWidth=".7" />)}
      </g>
    </>
  )
})

// The frame of small links around the whole page: w and h are the inside, x and y its corner.
export const Gilid = ({ x, y, w, h }) => {
  const n = Math.round(w / 9), m = Math.round(h / 9)
  return (
    <g>
      <path fillRule="evenodd" fill={ASUL} d={`M${x - 10} ${y - 10}h${w + 20}v${h + 20}h${-w - 20}ZM${x} ${y}v${h}h${w}v${-h}Z`} />
      <g fill="none" stroke={PUTI} strokeLinecap="round">
        <path strokeWidth="1" d={`M${x - 8.2} ${y - 8.2}h${w + 16.4}v${h + 16.4}h${-w - 16.4}ZM${x - 1.8} ${y - 1.8}h${w + 3.6}v${h + 3.6}h${-w - 3.6}Z`} />
        <path strokeWidth="2.4" strokeDasharray={`4 ${w / n - 4}`} d={`M${x + 2} ${y - 5}h${w - 4}M${x + 2} ${y + h + 5}h${w - 4}`} />
        <path strokeWidth="2.4" strokeDasharray={`4 ${h / m - 4}`} d={`M${x - 5} ${y + 2}v${h - 4}M${x + w + 5} ${y + 2}v${h - 4}`} />
      </g>
    </g>
  )
}

// The whole calendar, as it comes off the wall: the picture's empty place on top, with a tin strip that has the slot. 440 by 630.
export const Buo = ({ ym, mine }) => (
  <svg viewBox="0 0 440 630" aria-hidden="true">
    <rect width="440" height="630" fill={PUTI} /><Gilid x={10} y={10} w={420} h={610} />
    <path d="M0 0H440V22H0Z" fill="#5a6488" /><path d="M0 0H440V6H0Z" fill="#c5cbe0" /><path d="M0 19H440V22H0Z" fill="#2c3350" /><rect x="170" y="9" width="100" height="7" rx="1.5" fill="#1d191b" />
    <g transform="translate(10 200)"><Mukha ym={ym} mine={mine} /></g>
  </svg>
)
