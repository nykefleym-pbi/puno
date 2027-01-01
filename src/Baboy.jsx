import { BABOY, piso, tulad } from './art.js'

// The pig on its own setup page, in parts, so it can react to the bill that is picked: the bigger the bill, the bigger the reaction.
// The poses are named after the peso bills, and other currencies use the one in the same place.
// Units are the 390 of a phone's width. The poses are here and hold without motion; what moves is in style.css.
const INK = '#2a1420', DEEP = '#5e1230', TONGUE = '#ff8fab'
const Eyes = ({ children }) => [55.2, 104.8].map((x) => <g key={x} transform={`translate(${x} 67.8)`}>{children}</g>)
const Eye = () => <><ellipse rx="5.6" ry="7.4" fill={INK} /><circle cx="-1.9" cy="-3.1" r="2" fill="#fff" /></>
const Smile = ({ d }) => <path d={d} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />

const SAYA = {
  20: { // half asleep: one slow nod, "puwede na"
    ears: [-16, 16],
    face: <>
      <Eyes><Eye /><g className="talukap"><path d="M-8.6 1 C-8.6 -14 8.6 -14 8.6 1 Z" fill="#a8305d" /><path d="M-8.6 1 H8.6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" /></g></Eyes>
      <Smile d="M73 119 q8 4 16 0" />
    </>,
  },
  50: { // awake: it leans over and sniffs the bill
    head: 'translate(5 0) rotate(5 81 140)', ears: [8, -6],
    face: <>
      <Eyes><g transform="translate(3.4 -2.4)"><Eye /></g></Eyes>
      <Smile d="M72 118 q10 8 20 -2" />
      <g className="singhot" fill="none" stroke="#ffd3df" strokeWidth="2.6" strokeLinecap="round"><path d="M113 80 q6 -2 9 -7" /><path d="M115 89 h10" /></g>
    </>,
  },
  100: { // kilig: eyes shut, a wide smile, hearts
    ears: [-4, 4],
    back: <g className="puso" fill="#ffd3df">{[[172, 44, 1], [196, 22, .7], [156, 14, .55]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 9 C-16 -1 -9 -13 0 -5 C9 -13 16 -1 0 9 Z" /></g>)}</g>,
    face: <>
      <Eyes><path d="M-7.6 3.4 C-5 -7 5 -7 7.6 3.4" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" /></Eyes>
      <g fill="#ff7ba3" opacity=".85"><circle cx="40" cy="89.5" r="11.6" /><circle cx="120" cy="89.5" r="11.6" /></g>
      <path d="M64 113 H98 C97 129 90 134 81 134 C72 134 65 129 64 113 Z" fill={DEEP} /><path d="M71 128 C75 122 87 122 91 128 C88 133 85 134 81 134 C77 134 74 133 71 128 Z" fill={TONGUE} />
    </>,
  },
  500: { // it cannot believe its eyes, and its mouth waters
    ears: [16, -14],
    face: <>
      <Eyes><g className="laki"><circle r="14.5" fill="#fff" /><circle cx="2.4" cy="-1.4" r="10" fill={INK} /><circle cx="-1.4" cy="-5.4" r="3.6" fill="#fff" /><circle cx="6.4" cy="3" r="1.8" fill="#fff" /></g></Eyes>
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round"><path d="M44 44 q8 -7 17 -3" /><path d="M99 41 q9 -4 17 3" /></g>
      <path d="M68 113 H94 C96 128 90 136 81 136 C72 136 66 128 68 113 Z" fill={DEEP} />
      <path className="dila" d="M75 120 C82 116 92 118 96 124 C101 131 99 141 93 142 C86 143 86 134 82 130 C78 127 74 124 75 120 Z" fill={TONGUE} />
      <path className="laway" d="M69 124 C73 131 74 135 69 137 C64 135 65 131 69 124 Z" fill="#cdeeff" />
    </>,
  },
  1000: { // it loses its mind: coins for eyes, ears flapping, and the bills fly
    head: 'translate(0 -4)', ears: [-22, 24],
    back: <g className="lipad">{[[196, -6, -24], [232, -34, 14], [170, -30, 30], [300, 6, 20], [214, 30, -8]].map(([x, y, r], i) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><g style={{ animationDelay: `${.25 + i * .12}s` }}><path d="M-17 -11 H17 V11 H-17 Z" fill="#7ccbf3" /><path d="M0 -11 H17 V11 H-3 Z" fill="#54b2e4" /><path d="M-13.5 -7.5 H13.5 V7.5 H-13.5 Z" fill="none" stroke="#ddf4ff" strokeWidth="1.6" /></g></g>
    ))}</g>,
    face: <>
      <Eyes><image className="barya-mata" href={piso()} x="-17" y="-17" width="34" height="34" /></Eyes>
      <path d="M57 109 H105 C107 134 95 143 81 143 C67 143 55 134 57 109 Z" fill={DEEP} /><path d="M60 109 H102 L100 116 H62 Z" fill="#fff" /><path d="M66 133 C71 124 91 124 96 133 C92 141 87 143 81 143 C75 143 70 141 66 133 Z" fill={TONGUE} />
    </>,
  },
}

export function Baboy({ bill }) {
  const { head, ears, back, face } = SAYA[tulad(bill)]
  const ear = (n, x, y) => <g transform={`rotate(${ears[n - 1]} ${x} ${y})`}><image className={`tainga tainga--${n}`} href={BABOY[`tainga-${n}`]} x={n === 1 ? 8 : 92} width="68" height="68" /></g>
  return (
    <>
      <img src={BABOY.likod} alt="" />
      <svg className="baboy" viewBox="0 0 390 150" aria-hidden="true">
        {back}
        <g transform={head}>
          <g className="ulo">
            {ear(1, 44, 54)}{ear(2, 120, 52)}
            <image href={BABOY.ulo} x="4" y="12" width="160" height="150" />
            {face}
            <image className="nguso" href={BABOY.nguso} x="52" y="68" width="56" height="42" />
          </g>
        </g>
      </svg>
    </>
  )
}
