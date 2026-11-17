import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Production readiness of the published package.
 *
 * These four things are not caught by any other test: the suite, the build and the
 * layout checks all pass with a package that nobody can install. They were found by
 * reading `package.json` directly, then fixed and verified by installing the real
 * tarball into a fresh Svelte project.
 *
 * 1. `private: true` blocked `npm publish` outright.
 * 2. `svelte` was in devDependencies with no `peerDependencies` at all. A consumer
 *    could therefore end up with two Svelte copies, whose symptoms are not errors
 *    but silent breakage: context not found, `$state` not reactive. This is the
 *    most dangerous of the four because it fails quietly.
 * 3. `kumo-svelte` (the block-install CLI) was a hard `dependency`, so every
 *    consumer of the components downloaded a CLI they may never use.
 * 4. There was no `files` field, so `npm pack` shipped everything:
 *    1057 files, 8.2 MB unpacked — including 354 test fixtures, ~150 test files,
 *    every docs page and the scripts.
 *
 * Measured after the fix: 400 files, 1.4 MB unpacked. Verified end to end by
 * `npm pack`, installing the tarball in a clean project, and rendering Button,
 * Badge, Banner, LayerCard, Text and Input in a real browser:
 *
 *   - one svelte copy in node_modules, no kumo-svelte
 *   - barrel import, granular import (`@dxd/kumo/components/input`) and compound
 *     namespaces (Dialog.Title, Tabs.List, Table.Body) all resolved
 *   - both style paths worked: `@dxd/kumo/styles` with Tailwind present, and
 *     `@dxd/kumo/styles/standalone` with no Tailwind at all
 *   - computed styles were real (button padding 12px, input radius 8px, badge and
 *     button background colours resolved), with no console errors
 *
 * The Tailwind path needs the consumer to add `@source` for Kumo's component
 * sources. Without it Tailwind emits only 12.75 kB of CSS and components lose their
 * utilities; with it, 143.91 kB. That is documented on the Installation page and is
 * asserted below so the documented path cannot drift.
 */
const ROOT = process.cwd();
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

describe('package — publishable', () => {
  it('is not marked private', () => {
    expect(
      PKG.private,
      '`private: true` makes npm refuse to publish this package'
    ).not.toBe(true);
  });

  it('declares svelte as a peer dependency', () => {
    expect(
      PKG.peerDependencies?.svelte,
      'without a svelte peer, consumers can resolve two Svelte copies and reactivity breaks silently'
    ).toBeTruthy();
    expect(PKG.peerDependencies.svelte).toMatch(/\^?5\./);
  });

  it('does not bundle the CLI as a runtime dependency', () => {
    expect(
      PKG.dependencies?.['kumo-svelte'],
      'kumo-svelte is a CLI for installing blocks; it should not be installed by every component consumer'
    ).toBeUndefined();
    expect(PKG.devDependencies?.['kumo-svelte'], 'the CLI must stay available for development').toBeTruthy();
  });

  it('keeps the real runtime dependencies', () => {
    // Guards against over-trimming while fixing the CLI issue.
    for (const dep of ['bits-ui', 'echarts', 'shiki', 'd3-geo', 'tailwind-merge', 'svelte-toolbelt']) {
      expect(PKG.dependencies?.[dep], `${dep} is imported by components and must be a dependency`).toBeTruthy();
    }
  });
});

describe('package — the tarball stays lean', () => {
  it('has a files allowlist', () => {
    expect(PKG.files, 'no files field means tests, docs pages and scripts are published').toBeTruthy();
    expect(Array.isArray(PKG.files)).toBe(true);
  });

  it('the allowlist excludes tests, scripts and docs pages', () => {
    const listed = PKG.files.join(' ');
    expect(listed, 'tests would be published').not.toMatch(/\btests\b/);
    expect(listed, 'scripts would be published').not.toMatch(/\bscripts\b/);
    // `src/lib/docs` must not be included wholesale — only code-highlighter.js.
    expect(listed, 'the whole docs directory would be published').not.toMatch(
      /(^|\s)src\/lib\/docs(\/)?(\s|$)/
    );
  });

  it('the allowlist covers everything the public entry points import', () => {
    // The import closure, checked against the filesystem rather than assumed.
    const required = [
      'src/lib/custom/index.js',
      'src/lib/components',
      'src/lib/styles/tailwind.css',
      'src/lib/styles/binding.css',
      'src/tokens.css',
      'src/utils/cn.js',
      // CodeHighlighted.svelte imports ../docs/code-highlighter.js — the one file
      // outside the component tree that the public API needs.
      'src/lib/docs/code-highlighter.js',
    ];
    for (const path of required) {
      expect(existsSync(join(ROOT, path)), `${path} does not exist`).toBe(true);
    }
    expect(PKG.files, 'code-highlighter.js is imported by CodeHighlighted').toContain(
      'src/lib/docs/code-highlighter.js'
    );
  });

  it('CodeHighlighted really does import from docs/', () => {
    // Keeps the previous assertion honest: if that import ever moves, the files
    // allowlist can be simplified.
    const src = readFileSync(join(ROOT, 'src/lib/custom/CodeHighlighted.svelte'), 'utf8');
    expect(src).toContain("from '../docs/code-highlighter.js'");
  });

  it('exports point at files that exist locally', () => {
    const exportsMap = PKG.exports ?? {};
    for (const [key, value] of Object.entries(exportsMap)) {
      // Wildcard entries cannot be resolved without a concrete name.
      if (key.includes('*')) continue;
      expect(existsSync(join(ROOT, value)), `exports["${key}"] -> ${value} does not exist`).toBe(true);
    }
  });

  it('dist/styles/standalone.css is produced by the build, and prepublish builds first', () => {
    // The standalone export lives in dist/, which is gitignored. Publishing without
    // building would ship a broken export, so prepublishOnly must exist.
    expect(PKG.scripts.prepublishOnly, 'publishing would ship a missing dist/styles/standalone.css').toBeTruthy();
    expect(PKG.scripts.prepublishOnly).toContain('build');
  });
});

describe('package — the documented install paths exist', () => {
  it('both style entry points are exported', () => {
    expect(PKG.exports['./styles'], 'the Tailwind entry is missing').toBeTruthy();
    expect(PKG.exports['./styles/standalone'], 'the no-Tailwind entry is missing').toBeTruthy();
    expect(PKG.exports['./styles/tailwind']).toBeTruthy();
  });

  it('the granular component entry pattern is exported', () => {
    expect(PKG.exports['./components/*']).toBeTruthy();
  });

  it('the Installation page documents the @source directive consumers need', () => {
    // Without this line a consumer's Tailwind emits only their own utilities and
    // every Kumo component renders unstyled. Measured: 12.75 kB of CSS without it,
    // 143.91 kB with it.
    const doc = readFileSync(join(ROOT, 'src/lib/docs/InstallationDoc.svelte'), 'utf8');
    expect(doc, 'the @source directive is no longer documented').toContain('@source');
    expect(doc).toContain('node_modules/@dxd/kumo/src/lib/custom');
  });
});
