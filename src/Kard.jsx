import { useEffect, useRef, useState } from 'react'
import { LAPAD, TAAS, larawan, pintahan } from './kard.js'
import { download } from './store.js'
import { papel } from './art.js'
import { KARD } from './words.js'
import { Button, Sheet } from './ui.jsx'

// A card to share: of the first day (start), or of the day it was opened, with a selfie if they want one.
export function Kard({ c, start, early, onClose }) {
  const canvas = useRef(null), [selfie, setSelfie] = useState(null), [saved, setSaved] = useState(false)
  useEffect(() => { pintahan(canvas.current, { c, start, early, selfie }).catch(() => {}) }, [selfie])
  const take = async (e) => {
    const [file] = e.target.files
    e.target.value = ''
    if (file) try { setSelfie(await createImageBitmap(file)) } catch { /* not a picture */ }
  }
  useEffect(() => { const f = (e) => { if (e.key !== 's') return // only for looking at it: a stand-in for a selfie
    const t = Object.assign(document.createElement('canvas'), { width: 720, height: 960 }), x = t.getContext('2d')
    x.fillStyle = '#9fc3d6'; x.fillRect(0, 0, 720, 960); x.fillStyle = '#7a4a2e'; x.beginPath(); x.ellipse(360, 420, 170, 220, 0, 0, 7); x.fill(); x.fillStyle = '#333'; x.fillRect(160, 660, 400, 300)
    createImageBitmap(t).then(setSelfie) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  const save = (blob) => { download(KARD.file, 'image/jpeg', blob); setSaved(true) }
  const share = async () => {
    const blob = await larawan(canvas.current), files = [new File([blob], KARD.file, { type: 'image/jpeg' })]
    if (!navigator.canShare?.({ files })) return save(blob)
    try { await navigator.share({ files, text: KARD.text }) } catch (e) { if (e.name !== 'AbortError') save(blob) }
  }
  return (
    <Sheet title={start ? KARD.titleStart : KARD.titleFull} onClose={onClose}>
      <p>{start ? KARD.lineStart : KARD.lineFull}</p>
      <canvas ref={canvas} width={LAPAD} height={TAAS} className={`kard kulay--${c.kind} alk--${c.kind} ${papel(c.amount)}`} role="img" aria-label={KARD.alt} />
      <div className="mga-btn">
        {!start && <div className="kard__acts">
          <label className="ip-btn ip-btn--second"><input className="ip-sr" type="file" accept="image/*" capture="user" onChange={take} />{selfie ? KARD.again : KARD.selfie}</label>
          {selfie && <Button look="quiet" onClick={() => setSelfie(null)}>{KARD.remove}</Button>}
        </div>}
        <Button wide onClick={share}>{KARD.share}</Button>
        <Button look="quiet" wide onClick={async () => save(await larawan(canvas.current))}>{saved ? KARD.saved : KARD.save}</Button>
      </div>
      <p className="ip-note">{KARD.note}</p>
    </Sheet>
  )
}
