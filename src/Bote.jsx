import { memo } from 'react'
import COINS, { BARYA, BUO, LARAWAN } from './bote.js'

// The coins in the clear bottle, lying every way real ones do. Where each one lies never changes; more money only shows more of them, from the bottom up.
export const DAMI = COINS.length
const [w, h] = BUO, [across, down] = LARAWAN
const BABAW = 40 // only the top ones jump when the phone is shaken
const estilo = COINS.map(([x, y, p]) => ({
  left: `${((x - BARYA / 2) / w) * 100}%`, top: `${((y - BARYA / 2) / h) * 100}%`,
  '--larawan': `${((p % across) / (across - 1)) * 100}% ${(Math.floor(p / across) / (down - 1)) * 100}%`,
}))
// taas: marks the coins above this height, so the opening scene can let them go
export const Barya = memo(function Barya({ n, taas }) {
  return (
    <div className="mga-barya" aria-hidden="true">
      {[0, 1].map((layer) => ( // those at the back stand in the shade of those in front
        <div key={layer}>
          {COINS.map(([, y, , z, nth], i) => z === layer && <span key={i} data-n={nth} data-taas={y < taas ? '' : undefined} className={`numero numero--bote ${nth <= n ? 'is-done' : ''} ${nth <= n - BABAW ? 'is-ilalim' : ''}`} style={estilo[i]} />)}
        </div>
      ))}
    </div>
  )
})
