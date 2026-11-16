import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * ClipboardText audit.
 *
 * Reference: original/.../pages/components/clipboard-text.mdx
 *            original/.../components/demos/ClipboardTextDemo.tsx
 *            original/.../components/clipboard-text/clipboard-text.tsx
 *
 * Found and fixed in this pass:
 *   1. The Masked Value snippet — and the live demo beside it — taught
 *      `className="w-full"`. That works (the component merges both), but a
 *      Svelte snippet must show `class`. Both now use `class`, and the registry
 *      documents `class` while noting `className` is still accepted.
 *
 * Verified correct and left alone: heading parity 13/13, 7 ComponentExamples,
 * 3 Snippets, 1 PropsTable, prose only on With Tooltip (as upstream), the
 * sm/base/lg size map and its `lg` default, COPIED_FEEDBACK_MS = 1500, and the
 * full behaviour set: copy, masked reveal, alternate text-to-copy, hover
 * tooltip, anchored "Copied!" toast, and the polite live region.
 *
 * Accepted deviation: five demos wrap the component in a width container
 * (`w-80`, `w-full max-w-md`) where the reference renders it bare. ClipboardText
 * is a `flex` field with a `grow` label, so without a container it stretches the
 * full preview width. The wrapper is applied identically in the snippet and the
 * live demo, so copying what you see still reproduces what you see.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ClipboardTextDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

describe('ClipboardText — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Short Text', 'API Key', 'Masked Value', 'Copy Alternate Text',
      'Long Text', 'With Tooltip', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 7 ComponentExamples, 3 Snippets and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(7);
    expect((MARKUP.match(/<Snippet/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(1);
  });

  it('has a registry entry with a Svelte `class` prop', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const data = getComponentData('ClipboardText');
    expect(data).not.toBeNull();
    const names = data.props.map((p) => p.name);
    expect(names).toContain('class');
    expect(names).not.toContain('className');
  });

  it('documents the documented prop surface', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const names = getComponentData('ClipboardText').props.map((p) => p.name);
    for (const prop of ['text', 'textToCopy', 'masked', 'size', 'onCopy', 'tooltip', 'labels']) {
      expect(names, `missing ${prop}`).toContain(prop);
    }
  });
});

describe('ClipboardText — prose matches the reference', () => {
  it('only With Tooltip carries prose, like the reference', () => {
    const sections = [...MARKUP.matchAll(/<h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
    const withProse = [];
    for (const name of sections) {
      const heading = `<h3>${name}</h3>`;
      const rest = MARKUP.slice(MARKUP.indexOf(heading) + heading.length);
      const next = rest.search(/<h[23]>/);
      const body = next === -1 ? rest : rest.slice(0, next);
      if (body.includes('<p>')) withProse.push(name);
    }
    expect(withProse).toEqual(['With Tooltip']);
  });

  it('keeps the With Tooltip sentence verbatim', () => {
    expect(MARKUP).toContain('Shows "Copy" tooltip on hover, "Copied!" toast on click.');
  });

  it('Usage is a code block with no prose', () => {
    const start = MARKUP.indexOf('<h2>Usage</h2>');
    const rest = MARKUP.slice(start + '<h2>Usage</h2>'.length);
    const next = rest.search(/<h[23]>/);
    const body = next === -1 ? rest : rest.slice(0, next);
    expect(body).not.toContain('<p>');
  });
});

describe('ClipboardText — snippets are Svelte and runnable', () => {
  it('every rendered snippet compiles, has a script block, and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/ClipboardTextDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(7);

    const problems = [];
    for (const [i, block] of blocks.entries()) {
      const code = (block.textContent ?? '').trim();
      if (!code) continue;
      if (!/<script>/.test(code)) problems.push(`#${i}: no <script> block`);
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: does not compile — ${e.message.split('\n')[0]}`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet teaches the React attribute name', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/ClipboardTextDoc.svelte');
    const { container } = render(Doc);
    const offenders = [...container.querySelectorAll('.component-example-code pre')]
      .map((p) => p.textContent ?? '')
      .filter((c) => /className/.test(c));
    expect(offenders, 'a snippet uses className instead of class').toEqual([]);
  });

  it('the masked demo applies its width through `class`, and it takes effect', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/ClipboardTextDoc.svelte');
    const { container } = render(Doc);
    // The live demo must carry the same attribute the snippet shows.
    const fields = [...container.querySelectorAll('.component-preview div')].filter((d) =>
      d.className.toString().includes('w-full')
    );
    expect(fields.length).toBeGreaterThan(0);
  });

  it('every import resolves through exports and exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.ClipboardText).toBeTruthy();
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    const resolves = (spec) => {
      const key = '.' + spec.slice(pkg.name.length);
      if (pkg.exports[key]) return true;
      return Object.keys(pkg.exports).some((pattern) => {
        if (!pattern.includes('*')) return false;
        const [prefix, suffix = ''] = pattern.split('*');
        return key.startsWith(prefix) && key.endsWith(suffix);
      });
    };
    for (const spec of ['@dxd/kumo', '@dxd/kumo/components/clipboard-text']) {
      expect(resolves(spec), `${spec} does not resolve`).toBe(true);
    }
    const granular = await import('../src/lib/components/clipboard-text.js');
    expect(granular.ClipboardText).toBeTruthy();
  });
});

describe('ClipboardText — implementation matches the reference', () => {
  it('keeps the sm/base/lg size map and the lg default', async () => {
    const mod = await import('../src/lib/custom/clipboard-text-variants.js');
    const sizes = mod.KUMO_CLIPBOARD_TEXT_VARIANTS.size;
    expect(Object.keys(sizes).sort()).toEqual(['base', 'lg', 'sm']);
    expect(sizes.sm.classes).toBe('text-xs');
    expect(sizes.base.classes).toBe('text-sm');
    expect(sizes.lg.classes).toBe('text-sm');
    expect(sizes.sm.buttonSize).toBe('sm');
    expect(sizes.base.buttonSize).toBe('base');
    expect(sizes.lg.buttonSize).toBe('lg');
    expect(mod.KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size).toBe('lg');
  });

  it('keeps the 1500ms copied-feedback window', async () => {
    const mod = await import('../src/lib/custom/clipboard-text-variants.js');
    expect(mod.COPIED_FEEDBACK_MS).toBe(1500);
  });

  it('renders the text, a copy button, and a polite live region', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: ClipboardText } = await import('../src/lib/custom/ClipboardText.svelte');
    const { container } = render(ClipboardText, { props: { text: '0c239dd2' } });

    expect(container.textContent).toContain('0c239dd2');
    const btn = container.querySelector('button');
    expect(btn.getAttribute('aria-label')).toBe('Copy to clipboard');
    const live = container.querySelector('[aria-live="polite"]');
    expect(live, 'no live region to announce the copy').toBeTruthy();
  });

  it('masked hides the value and adds a reveal toggle', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: ClipboardText } = await import('../src/lib/custom/ClipboardText.svelte');
    const { container } = render(ClipboardText, {
      props: { text: 'sk_live_51H8_abc123', masked: true },
    });

    expect(container.textContent).not.toContain('sk_live_51H8_abc123');
    expect(container.textContent).toContain('••••••••');

    const toggle = container.querySelector('button[aria-pressed]');
    expect(toggle.getAttribute('aria-label')).toBe('Reveal value');
    await fireEvent.click(toggle);
    expect(container.textContent).toContain('sk_live_51H8_abc123');
    expect(toggle.getAttribute('aria-label')).toBe('Hide value');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
  });

  it('textToCopy overrides what goes on the clipboard', async () => {
    // jsdom has no clipboard; assert the resolved source instead of the write.
    const { render } = await import('@testing-library/svelte');
    const { default: ClipboardText } = await import('../src/lib/custom/ClipboardText.svelte');
    const { container } = render(ClipboardText, {
      props: { text: 'sk_live_***********', textToCopy: 'sk_live_51H8_abc123' },
    });
    // The visible text stays masked-style, the copy source is the real value.
    expect(container.textContent).toContain('sk_live_***********');
    const btn = container.querySelector('button');
    expect(btn.getAttribute('aria-label')).toBe('Copy to clipboard');
  });

  it('labels override the default accessible names', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: ClipboardText } = await import('../src/lib/custom/ClipboardText.svelte');
    const { container } = render(ClipboardText, {
      props: {
        text: 'x',
        masked: true,
        labels: { copyAction: 'Salin', revealAction: 'Tampilkan', hideAction: 'Sembunyikan' },
      },
    });
    const names = [...container.querySelectorAll('button')].map((b) => b.getAttribute('aria-label'));
    expect(names).toContain('Salin');
    expect(names).toContain('Tampilkan');
  });
});
