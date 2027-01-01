import { defineConfig } from 'vitest/config'

// Needs a local Supabase running, so it is kept out of `npm test`.
export default defineConfig({
  test: { include: ['supabase/tests/*.e2e.js'], testTimeout: 30000, hookTimeout: 60000 },
})
