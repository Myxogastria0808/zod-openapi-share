import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // @vitest/coverage-v8
    coverage: {
      provider: 'v8',
      enabled: true,
      reporter: ['html'],
      include: ['src/**/*'],
    },
    // @vitest/ui
    // docs.yaml publishes package/html (Vitest 5 writes to .vitest by default)
    reporters: ['default', ['html', { outputDir: 'html' }]],
  },
});
