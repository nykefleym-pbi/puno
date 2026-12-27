import { createHash } from 'node:crypto'
import { readdirSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Writes sw.js, which keeps every file of the app on the phone so it opens with no signal.
// A new build has a new cache name: the phone fetches it in the background and uses it the next time the app opens.
const offline = () => ({
  name: 'offline',
  enforce: 'post',
  generateBundle(_, bundle) {
    const files = ['/', ...Object.keys(bundle).filter((f) => f !== 'index.html').map((f) => '/' + f), ...readdirSync('public').map((f) => '/' + f)]
    const page = Object.values(bundle).find((f) => f.fileName === 'index.html')?.source ?? ''
    const cache = 'puno-' + createHash('sha1').update(files.join() + page).digest('hex').slice(0, 10)
    this.emitFile({
      type: 'asset', fileName: 'sw.js', source: `const CACHE = ${JSON.stringify(cache)}
const FILES = ${JSON.stringify(files)}
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  const key = url.pathname === '/' ? '/' : e.request
  e.respondWith(caches.match(key).then((hit) => hit || fetch(e.request)))
})
`,
    })
  },
})

export default defineConfig({
  plugins: [react(), offline()],
  build: { rollupOptions: { input: ['index.html', 'check/index.html', 'check/frame.html'] } }, // the check page is for the branch only
  test: { environment: 'jsdom', setupFiles: './src/test-setup.js' },
})
