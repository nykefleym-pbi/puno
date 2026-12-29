// Uses the Android app the way a person would, on the phone that subok.sh started, and keeps a picture of every step.
import { execFileSync } from 'node:child_process'
import { appendFileSync, writeFileSync } from 'node:fs'

const APP = 'com.nykefleym.puno', SITE = 'https://puno-iponchallenge.vercel.app', CHROME = 'com.android.chrome'
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1e8, timeout: 90000 })
const sh = (c) => adb('shell', c).toString().trim()
const wait = (s) => new Promise((ok) => setTimeout(ok, s * 1000))
const say = (...x) => { const t = x.map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join(' '); console.log(t); appendFileSync('labas/subok/tala.txt', t + '\n') }
let n = 0
const pic = (name) => writeFileSync(`labas/subok/${String(++n).padStart(2, '0')}-${name}.png`, adb('exec-out', 'screencap', '-p'))
const top = () => sh('dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity"')
const flags = (s) => { sh(`echo "_ --disable-fre --no-first-run --no-default-browser-check ${s}" > /data/local/tmp/chrome-command-line; chmod 644 /data/local/tmp/chrome-command-line`); sh(`am force-stop ${CHROME}; am force-stop ${APP}`) }
const open = () => sh(`am start -W -n ${APP}/com.google.androidbrowserhelper.trusted.LauncherActivity`)

let ws, id = 0
const calls = new Map()
async function attach() { // to the page inside the app
  adb('forward', 'tcp:9222', 'localabstract:chrome_devtools_remote')
  const pages = await (await fetch('http://127.0.0.1:9222/json')).json()
  const page = pages.find((p) => p.url.startsWith(SITE))
  if (!page) throw new Error('no page: ' + pages.map((p) => p.url))
  ws?.close()
  ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('no socket')) })
  ws.onmessage = (m) => { const d = JSON.parse(m.data); calls.get(d.id)?.(d); calls.delete(d.id) }
}
const js = (expression) => new Promise((ok, no) => {
  calls.set(++id, (d) => (d.result?.exceptionDetails ? no(new Error(d.result.exceptionDetails.exception?.description ?? 'page error')) : ok(d.result?.result?.value)))
  ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, userGesture: true, awaitPromise: true, returnByValue: true } }))
  setTimeout(() => no(new Error('page did not answer')), 15000)
})
// until the page shows these words: the phone in the cloud is slow, and a set wait is either too short or wasted
async function shows(words, limit = 90) {
  for (const t0 = Date.now(); ; await wait(1)) {
    try { await attach(); if (await js(`document.fonts.status === 'loaded' && document.body.innerText.includes(${JSON.stringify(words)})`)) return wait(2) } catch { /* not yet */ }
    if (Date.now() - t0 > limit * 1000) throw new Error('never showed: ' + words)
  }
}
// taps with a finger, where the button with these words is
async function tap(words) {
  const at = await js(`(() => { const all = [...document.querySelectorAll('button, a, label, .ip-tab')].filter((e) => e.offsetParent !== null || e.closest('dialog')), e = all.findLast((x) => (x.getAttribute('aria-label') ?? x.textContent).includes(${JSON.stringify(words)}) || x.textContent.includes(${JSON.stringify(words)}))
    if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, devicePixelRatio, innerHeight, screen.height] })()`)
  if (!at) throw new Error('not on the page: ' + words)
  const [x, y, d] = at, bar = Number(sh('dumpsys window | grep -m1 -oE "statusBars frame=\\[0,0\\]\\[[0-9]+,[0-9]+" | grep -oE "[0-9]+$" || echo 0')) || 0
  sh(`input tap ${Math.round(x * d)} ${Math.round(y * d + bar)}`)
}
const step = async (name, run) => { try { say('##', name); await run() } catch (e) { say('   !!', e.message.slice(0, 400)); try { pic('mali-' + name.replace(/\W+/g, '-').slice(0, 30)) } catch { /* no picture */ } } }
const back = () => sh('input keyevent 4')

say('phone', sh('getprop ro.build.version.release'), 'chrome', sh(`dumpsys package ${CHROME} | grep -m1 versionName`))
say('links', sh(`pm get-app-links ${APP}`).replace(/\s+/g, ' '))

await step('before the website knows the app', async () => { flags(''); open(); await shows('Simulang'); pic('bago-i-link'); say(top()) })
const crash = sh('logcat -d -b crash')
if (crash.includes(APP)) { say('it crashed', crash); process.exit(1) }

await step('open', async () => {
  flags(`--disable-digital-asset-link-verification-for-url=${SITE}`)
  open(); await wait(1); pic('bukas'); await wait(1); pic('bukas-2'); await shows('Simulang'); await wait(6); pic('simula'); say(top())
  say(await js(`({ standalone: matchMedia('(display-mode: standalone)').matches, h: innerHeight, screen: screen.height, dpr: devicePixelRatio, sw: !!navigator.serviceWorker?.controller, picker: !!window.showSaveFilePicker, share: !!navigator.canShare, ua: navigator.userAgent })`))
})
await step('new alkansya', async () => {
  await tap('Simulang mag'); await wait(3); pic('pumili')
  await js(`location.hash = 'same'`); await wait(2); pic('lata')
  await tap('Simulan na!'); await wait(3); pic('kard')
})
await step('sound', async () => say(sh('dumpsys audio | grep -iE "state:started" | head -5') || 'nothing plays'))
await step('save the card', async () => { await tap('I-save sa phone'); await wait(5); pic('kard-saved'); say(sh('ls -la /sdcard/Download')) })
await step('share the card', async () => { await tap('I-share'); await wait(5); pic('share'); say(top()); back(); await wait(2) })
await step('reminder, Google Calendar', async () => {
  await tap('Isara'); await wait(3); pic('paalala'); await tap('Idagdag sa Google Calendar'); await wait(10); pic('calendar'); say(top())
  back(); await wait(3); pic('balik'); say(top()); await attach(); await tap('Oo, naka-set na'); await wait(2)
})
await step('hulog', async () => { await tap('Ihulog ang'); await wait(4); pic('hulog') })
await step('settings', async () => { await tap('Settings'); await wait(3); pic('settings'); say('home screen row:', await js(`document.body.textContent.includes('Ilagay sa home screen')`)) })
await step('reminder, other calendar', async () => { await tap('Paalala'); await wait(2); await tap('Ibang calendar app'); await wait(5); pic('ics'); say(sh('ls -la /sdcard/Download')); say(top()); await attach(); await tap('Oo, naka-set na'); await wait(2) })
await step('backup', async () => { await tap('Mag-backup'); await wait(5); pic('backup'); say(top()); say(sh('uiautomator dump /sdcard/u.xml >/dev/null; grep -oE \'text="[^"]+"\' /sdcard/u.xml | head -30').replace(/\n/g, ' ')) })
await step('backup, saved', async () => {
  const at = sh(`grep -oE 'text="SAVE"[^>]*bounds="[^"]+"|text="Save"[^>]*bounds="[^"]+"' /sdcard/u.xml | grep -oE '[0-9]+,[0-9]+' | head -2 || true`).split('\n').map((p) => p.split(',').map(Number))
  if (at.length === 2 && at[1]?.length === 2) { sh(`input tap ${(at[0][0] + at[1][0]) / 2 | 0} ${(at[0][1] + at[1][1]) / 2 | 0}`); await wait(4) }
  pic('backup-2'); say(top()); say(sh('ls -la /sdcard/Download /sdcard/Documents'))
})
await step('long press', async () => { await attach(); await js(`location.replace('#')`); await wait(3); sh('input swipe 540 900 540 900 1500'); await wait(1); pic('pindot-nang-matagal') })
await step('open it', async () => {
  await tap('Settings'); await wait(2); await tap('Buksan agad'); await wait(2); await tap('Buksan na'); await wait(4); pic('xray'); await wait(14); pic('heto-na')
  await tap('Gumawa ng share card'); await wait(4); pic('kard-2')
})
await step('selfie', async () => { await tap('Mag-selfie'); await wait(6); pic('selfie'); say(top()); say(sh('uiautomator dump /sdcard/u.xml >/dev/null; grep -oE \'text="[^"]+"\' /sdcard/u.xml | head -20').replace(/\n/g, ' ')); back(); await wait(2) })
await step('no signal', async () => { sh('svc wifi disable; svc data disable'); await wait(3); sh(`am force-stop ${CHROME}; am force-stop ${APP}`); open(); await shows('lkansya'); pic('walang-signal'); say(top()); sh('svc wifi enable; svc data enable'); await wait(8) })
await step('a link to the website', async () => { sh(`pm set-app-links --package ${APP} 1 all`); sh(`am force-stop ${CHROME}; am force-stop ${APP}`); sh(`am start -a android.intent.action.VIEW -d ${SITE}/`); await shows('lkansya'); pic('link'); say(top()) })
await step('manage space', async () => { sh(`am start -n ${APP}/com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity`); await wait(6); pic('manage-space'); say(top()) })
await step('home screen', async () => { sh('input keyevent 3'); await wait(1); sh('input swipe 540 1900 540 500 300'); await wait(3); pic('icon') })
await step('the app is removed', async () => { sh(`am force-stop ${CHROME}`); adb('uninstall', APP); await wait(6); pic('inalis'); say(top()); sh(`am start -a android.intent.action.VIEW -d ${SITE}/ ${CHROME}`); await shows('lkansya'); pic('record-sa-chrome'); say('record in Chrome:', await js(`(localStorage.getItem('puno') ?? 'none').slice(0, 60)`)) })
say('crashes', sh('logcat -d -b crash | tail -30') || 'none')
process.exit(0)
