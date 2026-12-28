import { beforeAll, expect, test } from 'vitest'

beforeAll(() => import('./bantay.js'))
const goesOn = (html, event) => { document.body.innerHTML = html; return document.body.firstChild.dispatchEvent(event) }
const on = (type, more) => Object.assign(new Event(type, { bubbles: true, cancelable: true }), more)

test('the words and pictures of the app cannot be copied, dragged out or saved', () => {
  for (const type of ['copy', 'cut', 'dragstart', 'contextmenu']) for (const html of ['<img>', '<p>Ipon</p>', '<canvas></canvas>', 'Ipon', '<a href="#home">Ipon</a>']) expect(goesOn(html, on(type))).toBe(false)
  for (const key of ['s', 'S', 'p']) expect(goesOn('<p>Ipon</p>', on('keydown', { key, ctrlKey: true }))).toBe(false)
})

test('what someone types can still be copied and pasted, and every other key works', () => {
  for (const type of ['copy', 'cut', 'paste', 'contextmenu']) expect(goesOn('<input>', on(type))).toBe(true)
  expect(goesOn('<input>', on('keydown', { key: 's' }))).toBe(true)
  expect(goesOn('<input>', on('keydown', { key: 'v', ctrlKey: true }))).toBe(true)
  expect(goesOn('<a download="puno.jpg" href="blob:x">I-save</a>', on('click'))).toBe(true)
})
