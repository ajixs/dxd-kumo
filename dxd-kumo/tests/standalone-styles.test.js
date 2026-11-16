import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

/**
 * `@dxd/kumo/styles/standalone` must be a REAL pre-compiled stylesheet.
 *
 * Upstream ships `dist/styles/kumo-standalone.css`: a complete stylesheet that
 * needs no Tailwind toolchain. This port ships source, so a build step
 * (`npm run build:styles`) compiles `src/lib/styles/standalone.css` into
 * `dist/styles/standalone.css`.
 *
 * Without these tests the docs could claim "pre-compiled" while shipping a
 * source file, or the @source globs could silently stop matching and emit a
 * bundle with tokens but no utilities.
 */
const ROOT = process.cwd();
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const DIST = join(ROOT, 'dist/styles/standalone.css');

// `dist/` is gitignored, so a fresh clone has no built stylesheet. Build it on
// demand instead of failing: the test's job is to verify the artifact is
// correct, not to require a prior manual step.
beforeAll(() => {
  if (!existsSync(DIST)) {
    execFileSync(process.execPath, [join(ROOT, 'scripts/build-styles.mjs')], {
      cwd: ROOT,
      stdio: 'pipe',
    });
  }
}, 120_000);

describe('standalone stylesheet is genuinely pre-compiled', () => {
  it('exports map points ./styles/standalone at the built dist file', () => {
    expect(pkg.exports['./styles/standalone']).toBe('./dist/styles/standalone.css');
  });

  it('the built file exists', () => {
    expect(existsSync(DIST), 'run: npm run build:styles').toBe(true);
  });

  it('has no unresolved @import / @source / @tailwind directives', () => {
    const css = readFileSync(DIST, 'utf8');
    // A compiled bundle must be self-contained. Any of these left in means the
    // consumer would need a Tailwind pipeline, defeating "standalone".
    expect(css).not.toMatch(/^\s*@import\b/m);
    expect(css).not.toMatch(/^\s*@source\b/m);
    expect(css).not.toMatch(/^\s*@tailwind\b/m);
    expect(css).not.toMatch(/^\s*@plugin\b/m);
  });

  it('contains the component keyframes (binding layer)', () => {
    const css = readFileSync(DIST, 'utf8');
    for (const name of ['skeleton', 'shimmer', 'refresh', 'bounce-in']) {
      expect(css, `@keyframes ${name} missing`).toContain(`@keyframes ${name}`);
    }
  });

  it('contains component-only classes that are not utilities', () => {
    const css = readFileSync(DIST, 'utf8');
    for (const cls of ['.no-scrollbar', '.animate-refresh', '.skeleton-line', '.kumo-popover-arrow']) {
      expect(css, `${cls} missing`).toContain(cls);
    }
  });

  it('contains real generated utilities, not just tokens', () => {
    const css = readFileSync(DIST, 'utf8');
    // `.bg-kumo-base{` (or with a space) proves the scanner found component
    // sources; a bundle with only `:root` tokens would be useless.
    expect(css).toMatch(/\.bg-kumo-base\s*\{/);
    expect(css).toMatch(/\.text-kumo-default\s*\{/);
    const kumoUtilities = new Set(css.match(/\.(?:bg|text|ring|border|outline|fill)-kumo-[a-z-]+/g) ?? []);
    expect(kumoUtilities.size).toBeGreaterThan(20);
  });

  it('is a meaningful size (a stripped bundle would be tiny)', () => {
    const bytes = Buffer.byteLength(readFileSync(DIST, 'utf8'), 'utf8');
    expect(bytes).toBeGreaterThan(40_000);
  });
});
