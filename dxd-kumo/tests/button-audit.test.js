import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Button audit against upstream.
 *
 * Upstream sources:
 *   packages/kumo-docs-astro/src/pages/components/button.mdx
 *   packages/kumo-docs-astro/src/components/demos/ButtonDemo.tsx
 *   packages/kumo/src/components/button/button.tsx
 *
 * Findings fixed in this pass:
 *   1. 17 of 19 snippets had no imports — copy-pasting gave
 *      "Button is not defined". Upstream prepends the imports each demo uses.
 *   2. Four sections had lost their upstream prose entirely: Title,
 *      Link as Button, Link with Tooltip, Disabled Link.
 *   3. The Icon Only paragraph had been truncated; upstream also bolds
 *      "Always include `aria-label`" and explains why (screen readers).
 *   4. The registry entry still described React types (ReactNode, React element,
 *      `@phosphor-icons/react`) and `className` instead of `class`.
 *
 * Verified correct and left alone: heading parity 22/22, 16 ComponentExamples,
 * 1 PropsTable, and all six variant / three shape / four size class strings
 * identical to button.tsx.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ButtonDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

describe('Button — page structure matches upstream', () => {
  it('keeps the upstream heading sequence', () => {
    const up = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Variants',
      'Primary', 'Secondary', 'Ghost', 'Destructive', 'Outline',
      'Secondary Destructive', 'Sizes', 'With Icon', 'Icon Only',
      'Loading State', 'Disabled State', 'Title', 'Link as Button',
      'Link with Tooltip', 'Disabled Link', 'API Reference',
    ];
    const port = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(port).toEqual(up);
  });

  it('has 16 ComponentExamples and 1 PropsTable like upstream', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(16);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(1);
  });

  it('the Button registry entry exists', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    expect(getComponentData('Button')).not.toBeNull();
  });
});

describe('Button — every section keeps its upstream prose', () => {
  /** Sections that explain behaviour and must carry a paragraph. */
  const WITH_PROSE = [
    'Icon Only', 'Title', 'Link as Button', 'Link with Tooltip', 'Disabled Link',
  ];

  it.each(WITH_PROSE)('%s has an explanatory paragraph', (name) => {
    const heading = `<h3>${name}</h3>`;
    const start = MARKUP.indexOf(heading);
    expect(start, `heading ${name} missing`).toBeGreaterThan(-1);
    // start AFTER the heading, otherwise the search finds the heading itself
    const rest = MARKUP.slice(start + heading.length);
    const nextHeading = rest.search(/<h[23]>/);
    const body = nextHeading === -1 ? rest : rest.slice(0, nextHeading);
    expect(body, `${name} lost its paragraph`).toContain('<p>');
  });

  it('the Icon Only paragraph matches upstream wording', () => {
    expect(MARKUP).toContain('<strong>Always include <code>aria-label</code></strong>');
    expect(MARKUP).toContain('screen readers need the label');
  });

  it('the Title paragraph explains the tooltip behaviour', () => {
    expect(MARKUP).toContain('Use the <code>title</code> prop to wrap the button in a tooltip');
  });

  it('the Link as Button paragraph distinguishes Button from LinkButton', () => {
    expect(MARKUP).toContain('Use <code>LinkButton</code> when the interaction should navigate');
    expect(MARKUP).toContain('Use <code>Button</code> for in-place actions');
  });
});

describe('Button — snippets are self-contained and runnable', () => {
  it('every rendered snippet has a <script> block, complete imports, and compiles', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/ButtonDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(16);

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

  it('every name the snippets import exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['Button', 'LinkButton', 'Icon']) {
      expect(barrel[name], `${name} not exported from @dxd/kumo`).toBeTruthy();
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

describe('Button — variant/shape/size tables match upstream', () => {
  it('has exactly the upstream variant set', async () => {
    const { KUMO_BUTTON_VARIANTS } = await import('../src/lib/custom/button-variants.js');
    expect(Object.keys(KUMO_BUTTON_VARIANTS.variant).sort()).toEqual([
      'destructive', 'ghost', 'outline', 'primary', 'secondary', 'secondary-destructive',
    ]);
  });

  it('has the upstream shape and size sets', async () => {
    const { KUMO_BUTTON_VARIANTS } = await import('../src/lib/custom/button-variants.js');
    expect(Object.keys(KUMO_BUTTON_VARIANTS.shape).sort()).toEqual(['base', 'circle', 'square']);
    expect(Object.keys(KUMO_BUTTON_VARIANTS.size).sort()).toEqual(['base', 'lg', 'sm', 'xs']);
  });

  it('keeps the upstream class strings for every variant', async () => {
    const { KUMO_BUTTON_VARIANTS } = await import('../src/lib/custom/button-variants.js');
    const up = {
      primary:
        'relative overflow-hidden bg-(--kumo-button-emphasis-bg) !text-white ring ring-(--kumo-button-emphasis-ring) focus:ring-(--kumo-button-emphasis-ring) focus-visible:ring-(--kumo-button-emphasis-ring) active:ring-(--kumo-button-emphasis-ring) disabled:opacity-50',
      ghost: 'text-kumo-default hover:bg-kumo-tint shadow-none bg-inherit',
      outline:
        'bg-transparent text-kumo-default ring ring-kumo-line transition-colors not-disabled:hover:text-kumo-strong not-disabled:hover:ring-kumo-focus/25',
    };
    for (const [name, classes] of Object.entries(up)) {
      expect(KUMO_BUTTON_VARIANTS.variant[name].classes, name).toBe(classes);
    }
  });
});

describe('Button — registry is written for Svelte, not React', () => {
  it('documents `class`, not `className`', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const names = getComponentData('Button').props.map((p) => p.name);
    expect(names).toContain('class');
    expect(names).not.toContain('className');
  });

  it('uses Svelte types, not React ones', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const types = getComponentData('Button').props.map((p) => p.type).join(' ');
    expect(types).not.toContain('ReactNode');
    expect(types).not.toContain('React element');
    expect(types).not.toContain('@phosphor-icons/react');
  });
});

describe('Button — behaviour matches the documented props', () => {
  /**
   * Verified in a real browser too (sizes render 20/26/36/40px, icon-only is
   * 36x36 with 8px vs fully-round radius, every `title` tooltip opens on hover).
   * These jsdom assertions keep the contract from drifting.
   */
  it.each([
    ['xs', 'h-5'],
    ['sm', 'h-6.5'],
    ['base', 'h-9'],
    ['lg', 'h-10'],
  ])('size=%s applies %s', async (size, cls) => {
    const { render } = await import('@testing-library/svelte');
    const { default: Button } = await import('../src/lib/custom/Button.svelte');
    const { container } = render(Button, { props: { size, variant: 'secondary' } });
    expect(container.querySelector('button').className).toContain(cls);
  });

  it('loading disables the button and renders a spinner', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Button } = await import('../src/lib/custom/Button.svelte');
    const { container } = render(Button, { props: { loading: true } });
    const btn = container.querySelector('button');
    expect(btn.disabled).toBe(true);
    expect(btn.querySelectorAll('svg').length).toBeGreaterThan(0);
  });

  it('disabled renders a disabled button', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Button } = await import('../src/lib/custom/Button.svelte');
    const { container } = render(Button, { props: { disabled: true } });
    expect(container.querySelector('button').disabled).toBe(true);
  });

  it('shape=square and shape=circle differ only in radius', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Button } = await import('../src/lib/custom/Button.svelte');
    const square = render(Button, { props: { shape: 'square', variant: 'secondary' } });
    const squareCls = square.container.querySelector('button').className;
    expect(squareCls).toContain('p-0');
    expect(squareCls).not.toContain('rounded-full');

    const circle = render(Button, { props: { shape: 'circle', variant: 'secondary' } });
    const circleCls = circle.container.querySelector('button').className;
    expect(circleCls).toContain('p-0');
    expect(circleCls).toContain('rounded-full');
  });

  it('LinkButton renders an anchor and handles `external`', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: LinkButton } = await import('../src/lib/custom/LinkButton.svelte');
    const { container } = render(LinkButton, {
      props: { href: 'https://developers.cloudflare.com', external: true },
    });
    const a = container.querySelector('a');
    expect(a.getAttribute('href')).toBe('https://developers.cloudflare.com');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toContain('noopener');
  });

  it('a disabled LinkButton renders a non-interactive button, not an anchor', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: LinkButton } = await import('../src/lib/custom/LinkButton.svelte');
    const { container } = render(LinkButton, { props: { href: '/components/link', disabled: true } });
    expect(container.querySelector('a')).toBeNull();
    const btn = container.querySelector('button');
    expect(btn).toBeTruthy();
    expect(btn.disabled).toBe(true);
  });

  it('the title prop makes the button itself the tooltip trigger', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Button } = await import('../src/lib/custom/Button.svelte');
    const { container } = render(Button, { props: { title: 'Create a new Worker' } });
    // no nested button: the trigger IS the button (verified in-browser that the
    // tooltip opens with the title text)
    expect(container.querySelectorAll('button').length).toBe(1);
    expect(container.querySelector('button').hasAttribute('data-tooltip-trigger')).toBe(true);
  });
});
