import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Every code example in the agent docs must actually work.
 *
 * AGENTS.md is the first thing an agent reads, so a wrong example there teaches
 * the wrong API. These tests compile each `svelte` block and check that every
 * imported name really exists on the module it claims to come from.
 *
 * Both AGENTS.md and AGENTS-KOMPONEN.md are covered.
 */
const ROOT = process.cwd();

// The per-component API moved to AGENTS-KOMPONEN.md once AGENTS.md outgrew the
// 64 KB workspace-instruction budget and started being truncated when loaded —
// a truncated file means agents never saw the later sections. Both files are
// checked here so the split cannot hide a broken example.
const SOURCES = ['AGENTS.md', 'AGENTS-KOMPONEN.md'];
const DOC = SOURCES.map((f) => readFileSync(join(ROOT, f), 'utf8')).join('\n');

const blocks = (lang) =>
  [...DOC.matchAll(new RegExp('```' + lang + '\\n(.*?)```', 'gs'))].map((m) => m[1]);

const svelteBlocks = blocks('svelte');

describe('AGENTS.md — Svelte examples compile', () => {
  it('has svelte examples to check', () => {
    expect(svelteBlocks.length).toBeGreaterThan(5);
  });

  it.each(svelteBlocks.map((code, i) => [i, code]))(
    'svelte example #%i compiles',
    (_i, code) => {
      expect(() => compile(code, { generate: 'client' })).not.toThrow();
    }
  );

  it('every example that renders a component imports it', () => {
    const problems = [];
    for (const [i, code] of svelteBlocks.entries()) {
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      // Tags used in the markup (skip the <script> block itself)
      const markup = code.slice(code.indexOf('</script>') + '</script>'.length);
      const used = [...markup.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]);
      const missing = [...new Set(used)].filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: ${missing.join(', ')} not imported`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('every import specifier resolves through package exports', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    const specs = [...DOC.matchAll(/from '(@dxd\/kumo[^']*)'/g)].map((m) => m[1]);
    expect(specs.length).toBeGreaterThan(0);
    const toKey = (spec) => '.' + spec.slice(pkg.name.length);
    const resolves = (spec) => {
      const k = toKey(spec);
      if (pkg.exports[k]) return true;
      return Object.keys(pkg.exports).some((pattern) => {
        if (!pattern.includes('*')) return false;
        const [prefix, suffix = ''] = pattern.split('*');
        return k.startsWith(prefix) && k.endsWith(suffix);
      });
    };
    const bad = [...new Set(specs)].filter((s) => !resolves(s));
    expect(bad, `unresolved: ${bad.join(', ')}`).toEqual([]);
  });

  it('every imported name exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    const names = [...DOC.matchAll(/import\s+\{([^}]*)\}\s+from\s+'@dxd\/kumo'/g)]
      .flatMap((m) => m[1].split(',').map((x) => x.trim()))
      .filter(Boolean);
    expect(names.length).toBeGreaterThan(0);
    const missing = [...new Set(names)].filter((n) => !(n in barrel));
    expect(missing, `not on the barrel: ${missing.join(', ')}`).toEqual([]);
  });
});
