import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Breadcrumbs audit against upstream.
 *
 * Upstream sources:
 *   packages/kumo-docs-astro/src/pages/components/breadcrumbs.mdx
 *   packages/kumo-docs-astro/src/components/demos/BreadcrumbsDemo.tsx
 *   packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx
 *
 * Findings fixed in this pass:
 *   1. The Usage section rendered only a code Snippet. Upstream renders a LIVE
 *      `<ComponentExample demo="BreadcrumbsDemo">` there, so the port had 5
 *      ComponentExamples instead of upstream's 6.
 *   2. All 5 snippets had no imports — copy-pasting one gave
 *      "Breadcrumbs is not defined". Upstream prepends the used imports.
 *   3. The `withIcons` / `loading` / `root` snippets omitted the `{#snippet
 *      icon()}` block that the live demos actually render, so the displayed code
 *      was not the code that ran.
 *
 * Verified correct and left alone: heading parity 13/13, all 5 API sections have
 * registry entries, `Installation` is a single barrel import (upstream has no
 * Barrel/Granular split for this page), and the responsive duplication in the
 * markup (`contents sm:hidden` + `hidden sm:contents`) is upstream behaviour.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/BreadcrumbsDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

describe('Breadcrumbs — page structure matches upstream', () => {
  it('keeps the upstream heading sequence', () => {
    const up = [
      'Installation', 'Usage', 'Examples', 'Basic', 'Loading', 'Root',
      'Clipboard', 'API Reference', 'Breadcrumbs', 'Breadcrumbs.Link',
      'Breadcrumbs.Current', 'Breadcrumbs.Separator', 'Breadcrumbs.Clipboard',
    ];
    const port = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(port).toEqual(up);
  });

  it('has 6 ComponentExamples like upstream', () => {
    // hero + Usage + Basic + Loading + Root + Clipboard
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
  });

  it('Usage renders a live demo, not just code', () => {
    // Upstream: <ComponentExample demo="BreadcrumbsDemo">. The port used a bare
    // Snippet here, which cost one example and showed no rendered result.
    const usage = MARKUP.slice(MARKUP.indexOf('<h2>Usage</h2>'), MARKUP.indexOf('<h2>Examples</h2>'));
    expect(usage).toContain('<ComponentExample');
    expect(usage).toContain('<Breadcrumbs>');
  });

  it('Installation is a single barrel import, like upstream', () => {
    // Upstream has no Barrel/Granular split on this page.
    const inst = MARKUP.slice(MARKUP.indexOf('<h2>Installation</h2>'), MARKUP.indexOf('<h2>Usage</h2>'));
    expect((inst.match(/<Snippet/g) ?? []).length).toBe(1);
  });

  it('all five API sections have registry entries', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const targets = [...MARKUP.matchAll(/<PropsTable component="([^"]+)" \/>/g)].map((m) => m[1]);
    expect(targets).toEqual([
      'Breadcrumbs', 'Breadcrumbs.Link', 'Breadcrumbs.Current',
      'Breadcrumbs.Separator', 'Breadcrumbs.Clipboard',
    ]);
    const missing = targets.filter((t) => getComponentData(t) === null);
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });
});

describe('Breadcrumbs — snippets are self-contained and runnable', () => {
  /**
   * Assertions read the RENDERED page, not the source file: the snippets are
   * template literals interpolating shared import constants, so a source regex
   * would only see `${IMPORT_BC}`.
   */
  it('every snippet has a <script> block with the imports it uses, and compiles', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BreadcrumbsDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(6);

    const problems = [];
    for (const [i, block] of blocks.entries()) {
      const code = (block.textContent ?? '').trim();
      if (!code) continue;
      if (!/<script>/.test(code)) problems.push(`#${i}: no <script> block`);

      const used = [...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]);
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = [...new Set(used)].filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);

      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: does not compile — ${e.message.split('\n')[0]}`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('the displayed code matches the live markup for the icon demos', async () => {
    // withIcons, loading and root all render an icon snippet; the code must show
    // it too, otherwise the snippet is a different program from the preview.
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BreadcrumbsDoc.svelte');
    const { container } = render(Doc);
    const examples = [...container.querySelectorAll('.component-example')];
    expect(examples.length).toBe(6);

    // hero, Loading, Root carry the icon snippet
    for (const i of [0, 3, 4]) {
      const code = examples[i].querySelector('.component-example-code pre')?.textContent ?? '';
      expect(code, `example #${i} should show {#snippet icon()}`).toContain('{#snippet icon()}');
    }
    // Usage and Basic have no icon upstream
    for (const i of [1, 2]) {
      const code = examples[i].querySelector('.component-example-code pre')?.textContent ?? '';
      expect(code, `example #${i} should not show an icon snippet`).not.toContain('{#snippet icon()}');
    }
  });

  it('every name the snippets import exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['Breadcrumbs', 'Icon']) {
      expect(barrel[name], `${name} not exported from @dxd/kumo`).toBeTruthy();
    }
    for (const part of ['Link', 'Current', 'Separator', 'Clipboard']) {
      expect(barrel.Breadcrumbs[part], `Breadcrumbs.${part} missing`).toBeTruthy();
    }
  });

  it('every specifier used resolves through package exports', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    const specs = [...DOC.matchAll(/from '(@dxd\/kumo[^']*)'/g)].map((m) => m[1]);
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
    const unresolved = [...new Set(specs)].filter((s) => !resolves(s));
    expect(unresolved, `not exported: ${unresolved.join(', ')}`).toEqual([]);
  });
});

describe('Breadcrumbs — clipboard demo is wired', () => {
  it('Clipboard receives the text it copies', () => {
    // <Breadcrumbs.Clipboard text="#" /> — the component copies `text`.
    const live = MARKUP.slice(MARKUP.indexOf('<h3>Clipboard</h3>'));
    expect(live).toContain('<Breadcrumbs.Clipboard text="#" />');
  });

  it('Clipboard declares a text prop', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/BreadcrumbsClipboard.svelte'), 'utf8');
    expect(src).toMatch(/let \{[^}]*text\s*=/);
  });

  it('the responsive duplicate markup is upstream behaviour, not a bug', () => {
    // Upstream renders the trail twice: `contents sm:hidden` for mobile and
    // `hidden sm:contents` for desktop. A "duplicate button" here is expected.
    const src = readFileSync(join(ROOT, 'src/lib/custom/Breadcrumbs.svelte'), 'utf8');
    expect(src).toContain('sm:hidden');
    expect(src).toContain('hidden sm:contents');
  });
});
