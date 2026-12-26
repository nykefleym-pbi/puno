// A web app can't ring by itself, so the reminder is a repeating event in the phone's own calendar.
import { dueOf, missed, openCount, target } from './money.js'

export function schedule(c, today) {
  const next = target(c, today)
  if (!next || next.slot === null) {
    const days = c.kind === 'board' && c.freq === 'daily'
    return { first: today, rule: `FREQ=${days ? 'DAILY' : 'WEEKLY'};COUNT=${c.kind === 'board' ? openCount(c) : 52}` }
  }
  if (missed(c, today).includes(next) || dueOf(c, next) < today) return null
  const count = Math.max(...c.circles.map((x) => x.slot)) - next.slot + 1
  const day = Number(c.start.slice(8))
  const rule = {
    daily: 'FREQ=DAILY',
    weekly: 'FREQ=WEEKLY',
    biweekly: 'FREQ=WEEKLY;INTERVAL=2',
    semi: 'FREQ=MONTHLY;BYMONTHDAY=15,-1',
    monthly: day <= 28 ? `FREQ=MONTHLY;BYMONTHDAY=${day}` : day === 31 ? 'FREQ=MONTHLY;BYMONTHDAY=-1'
      : `FREQ=MONTHLY;BYMONTHDAY=${[28, 29, 30].filter((d) => d <= day)};BYSETPOS=-1`,
  }[c.freq]
  return { first: dueOf(c, next), rule: `${rule};COUNT=${count}` }
}

const stamp = (date, time) => date.replaceAll('-', '') + 'T' + time.replace(':', '') + '00'
const later = (time) => { // 15 minutes on, held before midnight so the event stays on its day
  const [h, m] = time.split(':').map(Number)
  const t = Math.min(h * 60 + m + 15, 1439)
  return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')
}
const words = (c, url) => ({
  title: `Ipon for ${c.name}`,
  details: `Put it in your alkansya, bank or e-wallet, then tap Mark as saved in Puno: ${url}`,
})

export function googleLink(c, today, time, url) {
  const { first, rule } = schedule(c, today)
  const { title, details } = words(c, url)
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: title, details, dates: `${stamp(first, time)}/${stamp(first, later(time))}`,
    ctz: Intl.DateTimeFormat().resolvedOptions().timeZone, recur: `RRULE:${rule}`,
  })
}

export function icsFile(c, today, time, url) {
  const { first, rule } = schedule(c, today)
  const { title, details } = words(c, url)
  const esc = (s) => s.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')
  const fold = (line) => [...line].reduce((rows, ch) => {
    if (new TextEncoder().encode(rows.at(-1) + ch).length > 73) rows.push(' ')
    rows[rows.length - 1] += ch
    return rows
  }, ['']).join('\r\n')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Puno//Ipon reminder//EN', 'BEGIN:VEVENT',
    `UID:puno-${c.id}-${first}`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${stamp(first, time)}`, `DTEND:${stamp(first, later(time))}`, `RRULE:${rule}`,
    `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(details)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(fold).join('\r\n')
}
