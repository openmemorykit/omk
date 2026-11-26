import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: ['packages/core', 'packages/ui', 'resources/ui'],
    coverage: {
      provider: 'v8',
      include: [
        'packages/ui/src/validation/**',
        'packages/ui/src/sdk/core/**',
        'resources/ui/src/*/domain/**',
        'resources/ui/src/*/application/**',
      ],
      thresholds: { lines: 95, branches: 95 },
    },
  },
})
