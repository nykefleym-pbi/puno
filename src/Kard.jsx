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
