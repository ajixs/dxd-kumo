import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Icon audit.
 *
 * This page has NO upstream `.mdx` — the parity checker reports "1 tanpa mdx
 * upstream" — so the audit works against `icon-paths.js`, the registry, and the
 * page's own promises.
 *
 * Four documentation defects, one of them factual.
 *
 * 1. THE ICON COUNT WAS WRONG IN TWO PLACES. The page prose said "52 ikon
 *    lokal" and the registry description said "52 icons", while `ICON_PATHS`
 *    holds 95. The heading above the grid already computed 95/95 correctly, so
 *    the page contradicted itself on screen. Both are fixed: the prose now
 *    interpolates `{names.length}` and the registry description no longer states
 *    a number at all, because a hardcoded count drifts every time an icon is
 *    added.
 *
 * 2. THE PAGE WAS HALF TRANSLATED. Headings read "Installation / Barrel /
 *    Granular / Usage" (English) next to "Ukuran / Varian warna / Semua Ikon"
 *    (Indonesian), and the registry prop descriptions were Indonesian too.
 *    Every other page in this port is English, so this was the single outlier —
 *    verified by scanning all 69 `*Doc.svelte` files for Indonesian prose. Now
 *    uniformly English.
 *
 * 3. THE COPY FEEDBACK WAS NOT ANNOUNCED. Clicking an icon copies its name and
 *    shows "Disalin!" inside the button, but there was no live region, so a
 *    screen reader user got no confirmation — and the inline span silently
 *    changed the button's accessible name mid-interaction. The visual span is
 *    now `aria-hidden`, and a separate `sr-only` live region announces
 *    "<name> copied to clipboard".
 *
 * 4. TWO SNIPPETS HAD STRAY INDENTATION. The size and variant examples had two
 *    leading spaces on lines 2 and 3 only, so pasted code came out misaligned.
 *
 * Verified in the browser and correct as documented:
 * - 3 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - Sizes 16/24/32 produce `width`/`height` 16/24/32 on the SVG.
 * - The three variants render three distinct computed colours (success green,
 *   brand orange, danger red) through `currentColor`, and the CSS variables they
 *   reference all exist in `tokens.css` — the "undeclared token" trap from
 *   AGENTS.md does not apply here.
 * - Search filters live: "arrow" narrows the heading to 7/95, a miss shows the
 *   empty state, clearing restores 95/95.
 * - Clicking the first icon really writes the name to the clipboard (read back
 *   through `navigator.clipboard.readText()`).
 * - All 95 icons render a real `<path>` — the grid is not full of empty boxes.
 * - The SVG is `aria-hidden="true"` with no role, so it never competes with the
 *   text next to it for an accessible name.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/IconDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const REGISTRY = readFileSync(join(ROOT, 'src/lib/docs/component-registry.js'), 'utf8');
const SRC = readFileSync(join(ROOT, 'src/lib/custom/Icon.svelte'), 'utf8');

describe('Icon — page structure', () => {
  it('keeps the port page heading sequence, all in English', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Sizes', 'Color variants',
      'All Icons ({filtered.length}/{names.length})', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 3 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Icon']);
    const data = getComponentData('Icon');
    expect(data, 'Icon missing from the registry').not.toBeNull();
    for (const prop of ['name', 'size', 'variant', 'class']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('no page prose is left in Indonesian', () => {
    // This was the only half-translated page in the port.
    const prose = MARKUP.replace(/<[^>]+>/g, ' ');
    for (const word of ['Ukuran', 'Varian', 'Semua Ikon', 'Cari ikon', 'Disalin', 'Tidak ada ikon']) {
      expect(prose, `Indonesian text left: ${word}`).not.toContain(word);
    }
  });

  it('no registry description is left in Indonesian', () => {
    const iconEntry = REGISTRY.slice(REGISTRY.indexOf('  Icon: {'));
    const block = iconEntry.slice(0, iconEntry.indexOf('\n  },'));
    for (const word of ['Nama ikon', 'Ukuran ikon', 'Warna semantik', 'Kelas CSS', 'Lihat grid']) {
      expect(block, `Indonesian text left: ${word}`).not.toContain(word);
    }
  });
});

describe('Icon — the count is real and cannot go stale', () => {
  it('the prose derives the count instead of hardcoding it', () => {
    // The bug: prose said 52 while ICON_PATHS held 95, contradicting the
    // heading right below it.
    expect(MARKUP).toContain('{names.length}');
    expect(MARKUP).not.toMatch(/\b52\b/);
  });

  it('the registry states no number at all', () => {
    const iconEntry = REGISTRY.slice(REGISTRY.indexOf('  Icon: {'));
    const block = iconEntry.slice(0, iconEntry.indexOf('\n  },'));
    expect(block).not.toMatch(/\b\d+ icons?\b/);
  });

  it('ICON_PATHS really holds the number the page shows', async () => {
    const { ICON_PATHS } = await import('../src/lib/custom/icon-paths.js');
    const count = Object.keys(ICON_PATHS).length;
    expect(count).toBeGreaterThan(0);
    // The heading is dynamic, so this asserts the data is non-empty and every
    // entry has a drawable path rather than a placeholder.
    for (const [name, d] of Object.entries(ICON_PATHS)) {
      expect(typeof d, `${name} has no path data`).toBe('string');
      expect(d.length, `${name} has an empty path`).toBeGreaterThan(10);
    }
  });

  it('every icon name referenced in the demos exists', async () => {
    const { ICON_PATHS } = await import('../src/lib/custom/icon-paths.js');
    const used = [...DOC.matchAll(/name="([a-z0-9-]+)"/g)].map((m) => m[1]);
    const missing = [...new Set(used)].filter((n) => !(n in ICON_PATHS));
    expect(missing, `unknown icon names: ${missing.join(', ')}`).toEqual([]);
  });
});

describe('Icon — rendering', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/IconHost.svelte');
    return render(Host, { props: { mode } });
  }

  it('renders an svg sized by the size prop', async () => {
    const { container } = await mount('default');
    const svg = container.querySelector('svg');
    expect(svg.getAttribute('width')).toBe('20');
    expect(svg.getAttribute('height')).toBe('20');
    expect(svg.getAttribute('viewBox')).toBe('0 0 256 256');
  });

  it('is aria-hidden so it never competes for a name', async () => {
    const { container } = await mount('default');
    const svg = container.querySelector('svg');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.hasAttribute('role')).toBe(false);
  });

  it('fills with currentColor', async () => {
    const { container } = await mount('plain');
    expect(container.querySelector('svg').getAttribute('fill')).toBe('currentColor');
  });

  it('each size maps to width and height', async () => {
    const { container } = await mount('sizes');
    const sizes = [...container.querySelectorAll('svg')].map((s) => s.getAttribute('width'));
    expect(sizes).toEqual(['16', '24', '32']);
  });

  it('an unknown name renders an empty svg rather than throwing', async () => {
    const { container } = await mount('unknown');
    const svg = container.querySelector('svg');
    expect(svg, 'unknown icon broke rendering').toBeTruthy();
    expect(svg.querySelector('path')).toBeFalsy();
  });

  it('passes extra attributes through', async () => {
    const { container } = await mount('passthrough');
    const svg = container.querySelector('svg');
    expect(svg.getAttribute('data-testid')).toBe('custom');
    expect(svg.getAttribute('class')).toContain('text-kumo-brand');
  });
});

describe('Icon — semantic variants', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/IconHost.svelte');
    return render(Host, { props: { mode } });
  }

  it('sets an inline colour per variant', async () => {
    const { container } = await mount('variants');
    const styles = [...container.querySelectorAll('svg')].map((s) => s.getAttribute('style'));
    expect(styles[0]).toContain('--text-color-kumo-success');
    expect(styles[1]).toContain('--text-color-kumo-brand');
    expect(styles[2]).toContain('--text-color-kumo-danger');
  });

  it('every variant token is really declared in tokens.css', () => {
    // AGENTS.md warns about referencing undeclared tokens: the var() resolves to
    // nothing and the fallback silently wins.
    const tokens = readFileSync(join(ROOT, 'src/tokens.css'), 'utf8');
    for (const token of [
      '--text-color-kumo-brand',
      '--text-color-kumo-success',
      '--text-color-kumo-danger',
    ]) {
      expect(tokens, `${token} is not declared`).toContain(`${token}:`);
    }
  });

  it('the default variant sets no colour, so it inherits', async () => {
    const { container } = await mount('plain');
    expect(container.querySelector('svg').hasAttribute('style')).toBe(false);
  });

  it('the variant map is in the component', () => {
    for (const variant of ['primary', 'success', 'danger']) {
      expect(SRC).toContain(`${variant}:`);
    }
  });
});

describe('Icon — the copy feedback is announced', () => {
  it('there is a polite live region', () => {
    expect(MARKUP).toContain('aria-live="polite"');
  });

  it('the visible confirmation is hidden from the accessible name', () => {
    // Otherwise the button's name changes from "arrow-down" to
    // "arrow-down Copied!" mid-interaction.
    expect(MARKUP).toContain('class="icon-copied" aria-hidden="true"');
  });

  it('the live region reports what was copied', () => {
    expect(MARKUP).toContain('copied to clipboard');
  });
});

describe('Icon — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/IconDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !/<script>/.test(code)) continue;
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet has stray leading indentation', async () => {
    // The size and variant examples had two leading spaces on lines 2 and 3.
    const { default: Doc } = await import('../src/lib/docs/IconDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')].map(
      (p) => p.textContent ?? ''
    );
    for (const code of blocks) {
      const afterScript = code.slice(code.indexOf('</script>') + 9);
      for (const line of afterScript.split('\n')) {
        if (line.startsWith('<')) continue;
        expect(line, `stray indent: "${line}"`).not.toMatch(/^\s+</);
      }
    }
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/IconDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'default import').not.toMatch(/import\s+[A-Z]\w*\s+from\s+'@dxd\/kumo/);
      expect(code, 'React syntax').not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});
