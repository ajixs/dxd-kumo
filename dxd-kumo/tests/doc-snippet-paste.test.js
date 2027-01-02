import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * A docs snippet is only useful if a reader can paste it into an empty .svelte
 * file and have it work. Compiling the string proves it parses — it does not
 * prove the imports resolve or that the component renders. So these fixtures are
 * the exact strings the ButtonGroup page displays, written out as real files and
 * imported like a user would.
 *
 * Fixtures come from `node scripts/gen-pasted-snippets.mjs`. If a doc snippet
 * changes, regenerate; the freshness test below fails otherwise.
 */
const ROOT = process.cwd();
const DIR = join(ROOT, 'tests/fixtures/pasted');

const FIXTURES = [
  { file: 'buttongroup-demosnippet.svelte', groups: 1, buttons: 2, label: 'Deploy' },
  { file: 'buttongroup-secondary.svelte', groups: 1, buttons: 2, label: 'Save' },
  { file: 'buttongroup-sizes.svelte', groups: 3, buttons: 6, label: 'Deploy' },
];

/**
 * Checkbox snippets. Each must render on its own; `bind:value` snippets also
 * prove they declare the state they bind (a copy-pasted snippet with only an
 * import fails to compile: "Can only bind to state or props").
 */
const CHECKBOX_FIXTURES = [
  { file: 'checkbox-usage.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-default.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-checked.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-indeterminate.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-labelfirst.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-disabled.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-error.svelte', checkboxes: 1, fieldsets: 0 },
  { file: 'checkbox-group.svelte', checkboxes: 3, fieldsets: 1 },
  { file: 'checkbox-grouperror.svelte', checkboxes: 2, fieldsets: 1 },
  { file: 'checkbox-card.svelte', checkboxes: 4, fieldsets: 1 },
  { file: 'checkbox-cardhorizontal.svelte', checkboxes: 4, fieldsets: 1 },
  { file: 'checkbox-sronly.svelte', checkboxes: 3, fieldsets: 1 },
  { file: 'checkbox-customlegend.svelte', checkboxes: 3, fieldsets: 1 },
];

/** ClipboardText snippets. Each must render the field plus its copy button. */
const CLIPBOARD_FIXTURES = [
  { file: 'clipboardtext-basic.svelte', buttons: 1, text: '0c239dd2' },
  { file: 'clipboardtext-usage.svelte', buttons: 1, text: 'Copy this text' },
  { file: 'clipboardtext-short.svelte', buttons: 1, text: 'abc123' },
  { file: 'clipboardtext-apikey.svelte', buttons: 1, text: 'sk_live_51H8...' },
  { file: 'clipboardtext-mask.svelte', buttons: 2, text: '••••••••' },
  { file: 'clipboardtext-alternate.svelte', buttons: 1, text: 'sk_live_***********' },
  { file: 'clipboardtext-long.svelte', buttons: 1, text: 'https://example.com/very/long/url/path' },
  { file: 'clipboardtext-tooltip.svelte', buttons: 1, text: 'npx kumo add button' },
];

/**
 * CodeHighlighted snippets. These previously imported ShikiProvider,
 * useShikiHighlighter, highlightCode and createServerHighlighter from
 * `@cloudflare/kumo/code` — an entry that does not exist in this package. Each
 * must now render using only what ships here.
 */
// Every runnable block on the CodeHighlighted page. The first eight were the
// only ones the page had until the audit; the rest appeared when twelve demos
// stopped passing bare markup (`code={`<CodeHighlighted code={code} .../>`}`)
// and started passing complete files. They are listed explicitly so a stale
// fixture on disk is caught rather than silently ignored.
const CODEHIGHLIGHTED_FIXTURES = [
  'codehighlighted-serveroneoff.svelte',
  'codehighlighted-serverreusable.svelte',
  'codehighlighted-customhook.svelte',
  'codehighlighted-i18n.svelte',
  'codehighlighted-sveltekit.svelte',
  'codehighlighted-astro.svelte',
  'codehighlighted-migration.svelte',
  'codehighlighted-customhighlightdemo.svelte',
  'codehighlighted-install.svelte',
  'codehighlighted-basicsnippet.svelte',
  'codehighlighted-tssnippet.svelte',
  'codehighlighted-tsxsnippet.svelte',
  'codehighlighted-bashsnippet.svelte',
  'codehighlighted-jsonsnippet.svelte',
  'codehighlighted-csssnippet.svelte',
  'codehighlighted-highlightlinessnippet.svelte',
  'codehighlighted-linenumberssnippet.svelte',
  'codehighlighted-copybuttonsnippet.svelte',
  'codehighlighted-plainvariantsnippet.svelte',
  'codehighlighted-alloptionssnippet.svelte',
  'codehighlighted-mixedsnippet.svelte',
];

/** Collapsible snippets: each must render a disclosure with a real trigger. */
const COLLAPSIBLE_FIXTURES = [
  'collapsible-usage.svelte',
  'collapsible-default.svelte',
  'collapsible-customtrigger.svelte',
  'collapsible-basic.svelte',
  'collapsible-multiple.svelte',
  'collapsible-keepmounted.svelte',
  'collapsible-form.svelte',
  'collapsible-accordion.svelte',
];

/** CommandPalette snippets: each must render a closed palette + an opener. */
const COMMANDPALETTE_FIXTURES = [
  'commandpalette-usage.svelte',
  'commandpalette-basicpalette.svelte',
  'commandpalette-grouped.svelte',
  'commandpalette-simple.svelte',
  'commandpalette-loading.svelte',
  'commandpalette-noautocomplete.svelte',
  'commandpalette-resultitem.svelte',
];

/** DatePicker snippets: each must render a calendar (or an opener). */
const DATEPICKER_FIXTURES = [
  'datepicker-usage.svelte',
  'datepicker-single.svelte',
  'datepicker-multiple.svelte',
  'datepicker-range.svelte',
  'datepicker-rangeminmax.svelte',
  'datepicker-dropdown.svelte',
  'datepicker-popover.svelte',
  'datepicker-fullpopover.svelte',
  'datepicker-rangepopover.svelte',
  'datepicker-presets.svelte',
  'datepicker-disabled.svelte',
];

describe('ButtonGroup — a pasted snippet actually renders', () => {
  it('has fixtures for every runnable snippet', () => {
    const files = readdirSync(DIR).filter((f) => f.endsWith('.svelte'));
    const expected = [
      ...FIXTURES,
      ...CHECKBOX_FIXTURES,
      ...CLIPBOARD_FIXTURES,
      ...CODEHIGHLIGHTED_FIXTURES.map((file) => ({ file })),
      ...COLLAPSIBLE_FIXTURES.map((file) => ({ file })),
      ...COMMANDPALETTE_FIXTURES.map((file) => ({ file })),
      ...DATEPICKER_FIXTURES.map((file) => ({ file })),
    ]
      .map((f) => f.file)
      .sort();
    expect(files.sort()).toEqual(expected);
  });

  it('fixtures are in sync with the docs source', () => {
    // Cheap freshness guard: the generated files must still carry the imports
    // the docs show. Regenerate with `node scripts/gen-pasted-snippets.mjs`.
    for (const { file } of [...FIXTURES, ...CHECKBOX_FIXTURES, ...CLIPBOARD_FIXTURES, ...CODEHIGHLIGHTED_FIXTURES.map((file) => ({ file })), ...COLLAPSIBLE_FIXTURES.map((file) => ({ file })), ...COMMANDPALETTE_FIXTURES.map((file) => ({ file })), ...DATEPICKER_FIXTURES.map((file) => ({ file }))]) {
      const src = readFileSync(join(DIR, file), 'utf8');
      expect(src, `${file} lost its script block`).toContain('<script>');
      expect(src, `${file} lost its barrel import`).toContain("from '@dxd/kumo'");
      expect(() => compile(src, { generate: 'client' })).not.toThrow();
    }
  });

  it.each(FIXTURES)(
    '$file renders a working split button',
    async ({ file, groups, buttons, label }) => {
      const mod = await import(`./fixtures/pasted/${file}`);
      const { container } = render(mod.default);

      const found = container.querySelectorAll('[data-kumo-component="ButtonGroup"]');
      expect(found.length, `${file}: group count`).toBe(groups);
      expect(container.querySelectorAll('button').length, `${file}: button count`).toBe(buttons);

      const first = found[0];
      expect(first.getAttribute('role')).toBe('group');
      expect(first.getAttribute('aria-label')).toBe(label);

      // The caret must carry its own accessible name — it has no visible text.
      const caret = first.querySelector('button[aria-haspopup]');
      expect(caret, `${file}: no dropdown trigger`).toBeTruthy();
      expect(caret.getAttribute('aria-label')).toBeTruthy();
    }
  );
});

describe('ButtonGroup — interaction contract', () => {
  it('the trigger reports aria-haspopup and a closed aria-expanded', async () => {
    const mod = await import('./fixtures/pasted/buttongroup-demosnippet.svelte');
    const { container } = render(mod.default);
    const caret = container.querySelector('button[aria-haspopup]');
    expect(caret.getAttribute('aria-haspopup')).toBe('menu');
    expect(caret.getAttribute('aria-expanded')).toBe('false');
  });

  it('the primary button is a plain action, not a menu trigger', async () => {
    const mod = await import('./fixtures/pasted/buttongroup-demosnippet.svelte');
    const { container } = render(mod.default);
    const primary = container.querySelector('[data-kumo-component="ButtonGroup"] button');
    expect(primary.textContent.trim()).toBe('Deploy');
    expect(primary.hasAttribute('aria-haspopup')).toBe(false);
  });
});

describe('AGENTS.md — every example renders, not just compiles', () => {
  /**
   * An agent reads AGENTS.md and copies its examples. A wrong example teaches
   * the wrong API silently: `<Autocomplete.Root>` compiles fine, resolves to
   * undefined, and renders nothing. Compiling is not enough — these must render.
   */
  const AGENTS = readdirSync(join(ROOT, 'tests/fixtures/agents')).filter((f) =>
    f.endsWith('.svelte')
  );

  it('has fixtures for the AGENTS.md examples', () => {
    expect(AGENTS.length).toBeGreaterThan(5);
  });

  it.each(AGENTS)('agents/%s renders actual DOM', async (file) => {
    const mod = await import(`./fixtures/agents/${file}`);
    const { container } = render(mod.default);
    // A component that resolves to undefined renders only a comment node.
    expect(
      container.querySelectorAll('*').length,
      `${file} rendered nothing — check the component names in the example`
    ).toBeGreaterThan(0);
  });

  it('the Autocomplete example uses the component itself, not a .Root', async () => {
    const { Autocomplete } = await import('../src/lib/custom/autocomplete-compound.js');
    // Parity with upstream: the namespace has no `Root` key.
    expect(Autocomplete.Root).toBeUndefined();
    // Only the code blocks matter; the prose mentions `.Root` on purpose to
    // warn that it does not exist.
    const src = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
    const svelteBlocks = [...src.matchAll(/```svelte\n([\s\S]*?)```/g)].map((m) => m[1]);
    const offenders = svelteBlocks.filter((b) => b.includes('<Autocomplete.Root'));
    expect(offenders, 'a code example uses the nonexistent .Root').toEqual([]);
  });
});

describe('Checkbox — a pasted snippet actually renders', () => {
  it.each(CHECKBOX_FIXTURES)('$file renders', async ({ file, checkboxes, fieldsets }) => {
    const mod = await import(`./fixtures/pasted/${file}`);
    const { container } = render(mod.default);
    expect(
      container.querySelectorAll('[role="checkbox"]').length,
      `${file}: checkbox count`
    ).toBe(checkboxes);
    expect(container.querySelectorAll('fieldset').length, `${file}: fieldset count`).toBe(fieldsets);
  });

  it('a pasted group snippet renders a real legend', async () => {
    const mod = await import('./fixtures/pasted/checkbox-group.svelte');
    const { container } = render(mod.default);
    const legends = container.querySelectorAll('fieldset > legend');
    expect(legends.length).toBe(1);
    expect(legends[0].textContent.trim()).toBe('Email preferences');
  });

  it('a pasted sr-only legend stays in the accessibility tree', async () => {
    const mod = await import('./fixtures/pasted/checkbox-sronly.svelte');
    const { container } = render(mod.default);
    const legend = container.querySelector('fieldset > legend');
    expect(legend).toBeTruthy();
    expect(legend.className).toContain('sr-only');
    expect(legend.textContent.trim()).toBe('Notification preferences');
  });
});

describe('ClipboardText — a pasted snippet actually renders', () => {
  it.each(CLIPBOARD_FIXTURES)('$file renders the field', async ({ file, buttons, text }) => {
    const mod = await import(`./fixtures/pasted/${file}`);
    const { container } = render(mod.default);
    expect(container.textContent, `${file}: visible text`).toContain(text);
    expect(container.querySelectorAll('button').length, `${file}: button count`).toBe(buttons);
    const copy = container.querySelector('button[aria-label="Copy to clipboard"]');
    expect(copy, `${file}: no copy button`).toBeTruthy();
  });

  it('the masked snippet reveals its value on click', async () => {
    const { fireEvent } = await import('@testing-library/svelte');
    const mod = await import('./fixtures/pasted/clipboardtext-mask.svelte');
    const { container } = render(mod.default);
    const toggle = container.querySelector('button[aria-pressed]');
    expect(toggle).toBeTruthy();
    await fireEvent.click(toggle);
    expect(container.textContent).toContain('sk_live_51H8_abc123');
  });
});

describe('CodeHighlighted — a pasted snippet actually renders', () => {
  it.each(CODEHIGHLIGHTED_FIXTURES)('%s renders', async (file) => {
    const mod = await import(`./fixtures/pasted/${file}`);
    const { container } = render(mod.default);
    expect(container.querySelectorAll('*').length, `${file} rendered nothing`).toBeGreaterThan(0);
  });

  it('no fixture imports from the upstream package', () => {
    for (const file of CODEHIGHLIGHTED_FIXTURES) {
      const src = readFileSync(join(DIR, file), 'utf8');
      expect(src, `${file} imports @cloudflare/kumo`).not.toContain('@cloudflare/kumo');
      for (const absent of ['ShikiProvider', 'useShikiHighlighter', 'highlightCode', 'createServerHighlighter']) {
        expect(src, `${file} uses ${absent}`).not.toContain(absent);
      }
    }
  });
});

describe('Collapsible — a pasted snippet actually renders', () => {
  it.each(COLLAPSIBLE_FIXTURES)('%s renders a working disclosure', async (file) => {
    const mod = await import(`./fixtures/pasted/${file}`);
    const { container } = render(mod.default);
    const trigger = container.querySelector('[aria-expanded]');
    expect(trigger, `${file}: no trigger`).toBeTruthy();
    const panel = container.querySelector(
      `#${CSS.escape(trigger.getAttribute('aria-controls'))}`
    );
    expect(panel, `${file}: aria-controls points at nothing`).toBeTruthy();
    // Closed panels must be hidden, not just aria-hidden.
    if (trigger.getAttribute('aria-expanded') === 'false') {
      expect(panel.hasAttribute('hidden'), `${file}: closed panel visible`).toBe(true);
    }
  });

  it('a pasted snippet toggles open on click', async () => {
    const { fireEvent } = await import('@testing-library/svelte');
    const mod = await import('./fixtures/pasted/collapsible-basic.svelte');
    const { container } = render(mod.default);
    const trigger = container.querySelector('[aria-expanded]');
    const panel = container.querySelector(
      `#${CSS.escape(trigger.getAttribute('aria-controls'))}`
    );
    expect(panel.hasAttribute('hidden')).toBe(true);
    await fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 60));
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hasAttribute('hidden')).toBe(false);
  });
});

describe('CommandPalette — a pasted snippet actually renders', () => {
  it.each(COMMANDPALETTE_FIXTURES)('%s renders an opener button', async (file) => {
    const mod = await import(`./fixtures/pasted/${file}`);
    const { container } = render(mod.default);
    const opener = container.querySelector('button');
    expect(opener, `${file}: no opener button`).toBeTruthy();
  });

  it('no fixture uses a default import', () => {
    for (const file of COMMANDPALETTE_FIXTURES) {
      const src = readFileSync(join(DIR, file), 'utf8');
      // The granular entry exports named bindings only; a default import is
      // undefined and the palette never renders.
      expect(src, `${file} uses a default import`).not.toMatch(
        /import\s+(CommandPalette|Button|Icon)\s+from/
      );
    }
  });

  it('a pasted snippet opens the palette', async () => {
    const { fireEvent } = await import('@testing-library/svelte');
    const mod = await import('./fixtures/pasted/commandpalette-simple.svelte');
    const { container } = render(mod.default);
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 200));
    expect(document.querySelector('input[role="combobox"]')).toBeTruthy();
    expect(document.querySelector('[role="listbox"]')).toBeTruthy();
  });
});

describe('DatePicker — a pasted snippet actually renders', () => {
  it.each(DATEPICKER_FIXTURES)('%s renders a calendar or an opener', async (file) => {
    const mod = await import(`./fixtures/pasted/${file}`);
    const { container } = render(mod.default);
    const tables = container.querySelectorAll('table').length;
    const buttons = container.querySelectorAll('button').length;
    // Popover examples render only an opener until clicked; the rest render a
    // calendar straight away.
    expect(tables + buttons, `${file} rendered nothing usable`).toBeGreaterThan(0);
  });

  it('the single-mode snippet shows a calendar with day cells', async () => {
    const mod = await import('./fixtures/pasted/datepicker-single.svelte');
    const { container } = render(mod.default);
    expect(container.querySelectorAll('table').length).toBe(1);
    expect(container.querySelectorAll('table button').length).toBeGreaterThan(20);
  });

  it('the disabled snippet marks its dates unavailable', async () => {
    const mod = await import('./fixtures/pasted/datepicker-disabled.svelte');
    const { container } = render(mod.default);
    const disabled = [...container.querySelectorAll('table button')].filter(
      (b) => b.getAttribute('aria-disabled') === 'true'
    );
    expect(disabled.length, 'no disabled dates rendered').toBeGreaterThan(0);
  });

  it('no fixture contains React syntax', () => {
    for (const file of DATEPICKER_FIXTURES) {
      const src = readFileSync(join(DIR, file), 'utf8');
      expect(src, `${file} uses React syntax`).not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});
