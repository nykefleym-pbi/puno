import { expect, test } from 'vitest'
import { bilang } from './bilang.js'

test('a visit is counted with the bare address: no record, no tab, nothing after the ? or the #', () => {
  bilang()
  expect(document.head.querySelector('script').getAttribute('src')).toBe('/_vercel/insights/script.js')
  const [[name, bare]] = window.vaq
  expect(name).toBe('beforeSend')
  for (const tail of ['', '#listahan', '?v=1', '?v=1#settings', '#dala=' + encodeURIComponent('{"app":"puno","active":{"name":"Bagong Phone?"}}'), '#dala={"name":"#1?"}'])
    expect(bare({ type: 'pageview', url: 'https://puno.app/' + tail })).toEqual({ type: 'pageview', url: 'https://puno.app/' })
})
