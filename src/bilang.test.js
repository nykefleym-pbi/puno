import { afterAll, expect, test, vi } from 'vitest'
import { bilang } from './bilang.js'

vi.useFakeTimers({ now: new Date(2027, 0, 1, 20) })
afterAll(() => vi.useRealTimers())
bilang()
const [name, bare] = window.vaq.shift()

test('a visit is counted with the bare address: no record, no tab, nothing after the ? or the #', () => {
  expect(document.head.querySelector('script').getAttribute('src')).toBe('/_vercel/insights/script.js')
  expect(name).toBe('beforeSend')
  for (const tail of ['', '#listahan', '?v=1', '?v=1#settings', '#dala=' + encodeURIComponent('{"app":"puno","active":{"name":"Bagong Phone?"}}'), '#dala={"name":"#1?"}'])
    expect(bare({ type: 'pageview', url: 'https://puno.app/' + tail })).toEqual({ type: 'pageview', url: 'https://puno.app/' })
})

test('an app that stays open is counted once on each new day, when it is looked at again', () => {
  const look = () => document.dispatchEvent(new Event('visibilitychange'))
  look()
  expect(window.vaq).toEqual([])
  vi.setSystemTime(new Date(2027, 0, 2, 7))
  look(); look()
  expect(window.vaq).toEqual([['pageview', {}]])
})
