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
    const own = readdirSync('public', { withFileTypes: true }).filter((f) => f.isFile()) // not .well-known, which is for Android
    const files = ['/', ...Object.keys(bundle).filter((f) => f !== 'index.html').map((f) => '/' + f), ...own.map((f) => '/' + f.name)]
    const pages = Object.values(bundle).filter((f) => f.fileName.endsWith('.html')).map((f) => f.source).join()
    const cache = 'puno-' + createHash('sha1').update(files.join() + pages).digest('hex').slice(0, 10)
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
  build: { rollupOptions: { input: ['index.html', 'privacy.html'] } },
  test: {
    environment: 'jsdom', setupFiles: './src/test-setup.js',
    // The tests also run when Vercel builds, where the real ones are set. They must never reach a real server.
    env: { VITE_SUPABASE_URL: '', VITE_SUPABASE_PUBLISHABLE_KEY: '', VITE_ANDROID_SALE: '' },
  },
})
