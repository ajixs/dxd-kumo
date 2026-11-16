import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The Installation page is the first thing a consumer reads, so every import
 * path it prints must actually resolve. A wrong path there costs a user more
 * than a wrong prop table — their build fails immediately.
 *
 * These tests parse the documented specifiers out of `InstallationDoc.svelte`
 * and check them against the real `package.json` `exports` map plus the
 * filesystem. Adding a snippet with a new specifier automatically gets checked.
 */
const ROOT = process.cwd();
const DOC = join(ROOT, 'src/lib/docs/InstallationDoc.svelte');

function pkg() {
  return JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
}

/** Resolve a documented specifier through the exports map, like Node would. */
function resolveExport(specifier) {
  const { exports } = pkg();
  const name = pkg().name;
  if (!specifier.startsWith(name)) return { local: true };
  const sub = specifier.slice(name.length).replace(/^\//, '');
  const key = sub ? `./${sub}` : '.';
  if (exports[key]) return { target: exports[key] };
  // wildcard: ./components/*  or  ./styles/*
  const [head, ...restParts] = sub.split('/');
  const rest = restParts.join('/');
  const pattern = `./${head}/*`;
  if (exports[pattern]) return { target: exports[pattern].replace('*', rest) };
  return { missing: true };
}

/** Every `@dxd/kumo…` specifier that appears inside a code const. */
function documentedSpecifiers() {
  const src = readFileSync(DOC, 'utf8');
  const found = new Set();
  for (const m of src.matchAll(/['"](@dxd\/kumo[^'"]*)['"]/g)) {
    found.add(m[1]);
  }
  return [...found].sort();
}

/** CSS `@source` / `@import` targets printed in the doc. */
function documentedCssTargets() {
  const src = readFileSync(DOC, 'utf8');
  const out = new Set();
  for (const m of src.matchAll(/@import\s+["'](@dxd\/kumo[^"']*)["']/g)) out.add(m[1]);
  return [...out].sort();
}

describe('Installation doc — documented imports resolve', () => {
  it('finds specifiers to check (guards against a vacuous pass)', () => {
    expect(documentedSpecifiers().length).toBeGreaterThan(5);
  });

  it('every @dxd/kumo specifier maps to a real file', () => {
    const broken = [];
    for (const spec of documentedSpecifiers()) {
      const res = resolveExport(spec);
      if (res.local) continue;
      if (res.missing) {
        broken.push(`${spec} → no "exports" entry`);
        continue;
      }
      if (!existsSync(join(ROOT, res.target))) {
        broken.push(`${spec} → ${res.target} (file missing)`);
      }
    }
    expect(broken, broken.join('\n')).toEqual([]);
  });

  it('every documented CSS @import maps to a real file', () => {
    const broken = [];
    for (const spec of documentedCssTargets()) {
      const res = resolveExport(spec);
      if (res.local) continue;
      if (res.missing || !existsSync(join(ROOT, res.target))) {
        broken.push(`${spec} → ${res.missing ? 'no exports entry' : res.target}`);
      }
    }
    expect(broken, broken.join('\n')).toEqual([]);
  });

  it('does not tell consumers to @source the app build', () => {
    const src = readFileSync(DOC, 'utf8');
    // `dist/` holds the docs app build (index.html + hashed assets). The only
    // published dist path is the compiled stylesheet; component sources live in
    // src/, which is what @source must point at.
    expect(src).not.toMatch(/@source[^\n]*@dxd\/kumo\/dist/);
  });

  it('documents cn and safeRandomId, which the barrel exports', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(typeof barrel.cn).toBe('function');
    expect(typeof barrel.safeRandomId).toBe('function');
    const src = readFileSync(DOC, 'utf8');
    expect(src).toContain('safeRandomId');
    expect(src).toMatch(/\bcn\b/);
  });
});
