import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  resolve: {
    conditions: ['browser'],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    include: ['tests/**/*.test.js'],
    clearMocks: true,
    pool: 'vmThreads',
    globalSetup: ['./tests/global-setup.js'],
    // Importing the full component barrel takes well over the 5s default on
    // Windows, so import-heavy audit tests time out before they assert.
    testTimeout: 30000,
  },
});
