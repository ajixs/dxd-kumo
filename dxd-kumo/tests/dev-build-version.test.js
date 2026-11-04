import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const viteConfigSource = readFileSync(`${process.cwd()}/vite.config.js`, 'utf8');

describe('development build badge', () => {
  it('keeps HMR enabled so generated build-version changes reach the top nav', () => {
    expect(viteConfigSource).not.toMatch(/\bhmr\s*:\s*false\b/);
  });
});
