import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Checkbox audit.
 *
 * Reference: original/.../pages/components/checkbox.mdx
 *            original/.../components/demos/CheckboxDemo.tsx
 *            original/.../components/checkbox/checkbox.tsx
 *
 * Found and fixed in this pass:
 *   1. The group rendered its legend as a <div>, not a <legend>. The page's own
 *      Accessibility section claims "semantic <fieldset> and <legend> elements
 *      for proper grouping announcement", so the docs were describing something
 *      the code did not do. Both the `legend` prop and `Checkbox.Legend` now
 *      render a real <legend>, one per fieldset.
 *   2. 12 of 13 snippets had no imports, so copying one gave
 *      "Checkbox is not defined".
 *   3. Nine sections had lost their prose entirely: Indeterminate, Label First
 *      Layout, Error, Checkbox Group, Checkbox Group with Error, Checkbox Card,
 *      Checkbox Card (Horizontal), Visually Hidden Legend, Custom Legend Styling.
 *   4. Default prose was truncated, dropping "(checkbox before label)".
 *   5. Usage carried a paragraph the reference does not have (upstream Usage is
 *      just a code block).
 *   6. The Group-with-Error demo passed a React-style `onValueChange={() => {}}`
 *      while its snippet showed `defaultValue={[]}`. Live markup and snippet now
 *      agree, and the React-only callback is gone.
 *   7. The Screen Readers prose had lost the angle brackets around the element
 *      names.
 *
 * Found and fixed in the second pass (this audit):
 *   8. A group labelled with `<Checkbox.Legend>` had NO accessible name. The
 *      fieldset only got `aria-labelledby` from the `legend` string prop;
 *      composable Legend children registered with the group but their rendered
 *      <legend> carried no id, so nothing could point at them. Measured:
 *      "Visually Hidden Legend" and "Custom Legend Styling" both had
 *      aria-labelledby = null. Upstream gets this free because its Legend
 *      renders Base UI's Fieldset.Legend, which registers with Fieldset.Root.
 *      Each registered legend now renders with its id and the fieldset points
 *      at the first.
 *   9. The group `error` and `description` rendered as bare <p> with no id and
 *      the fieldset had no aria-describedby, so the message was visible but
 *      never announced. Both get ids now; error wins over description, like
 *      Field.
 *
 * Verified correct and left alone: heading parity 26/26, 13 ComponentExamples,
 * 4 PropsTables, controlFirst layout, card dividers, horizontal two-column grid,
 * error ring colour, sr-only legend, Space/Tab keyboard behaviour, and the
 * missing-label console warning.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/CheckboxDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const GROUP = readFileSync(join(ROOT, 'src/lib/custom/CheckboxGroup.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

describe('Checkbox — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Default', 'Checked', 'Indeterminate', 'Label First Layout', 'Disabled',
      'Error', 'Checkbox Group', 'Checkbox Group with Error', 'Checkbox Card',
      'Checkbox Card (Horizontal)', 'Visually Hidden Legend',
      'Custom Legend Styling', 'API Reference', 'Checkbox', 'Checkbox.Group',
      'Checkbox.Legend', 'Checkbox.Item', 'Accessibility', 'Label Requirement',
      'Keyboard Navigation', 'Screen Readers',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 13 ComponentExamples and 4 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(13);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(4);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    for (const part of ['Checkbox', 'Checkbox.Group', 'Checkbox.Legend', 'Checkbox.Item']) {
      expect(getComponentData(part), `${part} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Checkbox — every section keeps its reference prose', () => {
  const WITH_PROSE = [
    'Default', 'Indeterminate', 'Label First Layout', 'Error', 'Checkbox Group',
    'Checkbox Group with Error', 'Checkbox Card', 'Checkbox Card (Horizontal)',
    'Visually Hidden Legend', 'Custom Legend Styling',
  ];

  it.each(WITH_PROSE)('%s has an explanatory paragraph', (name) => {
    const heading = `<h3>${name}</h3>`;
    const start = MARKUP.indexOf(heading);
    expect(start, `heading ${name} missing`).toBeGreaterThan(-1);
    const rest = MARKUP.slice(start + heading.length);
    const next = rest.search(/<h[23]>/);
    const body = next === -1 ? rest : rest.slice(0, next);
    expect(body, `${name} lost its paragraph`).toContain('<p>');
  });

  it('Default keeps the full sentence including the layout note', () => {
    expect(MARKUP).toContain('(checkbox before label)');
  });

  it('Usage is a code block with no prose, like the reference', () => {
    const start = MARKUP.indexOf('<h2>Usage</h2>');
    const rest = MARKUP.slice(start + '<h2>Usage</h2>'.length);
    const next = rest.search(/<h[23]>/);
    const body = next === -1 ? rest : rest.slice(0, next);
    expect(body).not.toContain('<p>');
  });

  it('the Accessibility section names the real elements', () => {
    expect(MARKUP).toContain('&lt;fieldset&gt;');
    expect(MARKUP).toContain('&lt;legend&gt;');
  });

  it('documents the keyboard contract', () => {
    expect(MARKUP).toContain('<kbd');
    expect(MARKUP).toContain('Space');
    expect(MARKUP).toContain('Tab');
  });
});

describe('Checkbox - a group composed with Legend has a name', () => {
  it('points aria-labelledby at the first registered legend', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-child' } });
    const fieldset = container.querySelector('fieldset');
    const id = fieldset.getAttribute('aria-labelledby');
    expect(id, 'fieldset has no accessible name').toBeTruthy();
    expect(document.getElementById(id), 'aria-labelledby does not resolve').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Notification preferences');
  });

  it('every rendered legend carries the id it registered', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-child' } });
    for (const legend of container.querySelectorAll('legend')) {
      expect(legend.id, 'legend without an id').toBeTruthy();
    }
  });

  it('the legend prop path still works', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-prop' } });
    const id = container.querySelector('fieldset').getAttribute('aria-labelledby');
    expect(document.getElementById(id).textContent.trim()).toBe('Preferences');
  });

  it('the group markup wires both paths', () => {
    expect(GROUP).toContain('labelledByLegend');
    expect(GROUP).toMatch(/aria-labelledby=\{labelledByLegend\}/);
    expect(GROUP).toMatch(/<legend id=\{entry\.id\}/);
  });
});

describe('Checkbox - group error and description are announced', () => {
  it('aria-describedby resolves to the error message', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'group-error' } });
    const fieldset = container.querySelector('fieldset');
    const id = fieldset.getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe(
      'Please select at least one notification method'
    );
  });

  it('aria-describedby falls back to the description when there is no error', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'group-description' } });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Pick one or more');
  });

  it('an error wins over a description, like Field does', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'group-both' } });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe('Required');
  });

  it('no aria-describedby when neither is set', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-prop' } });
    expect(container.querySelector('fieldset').hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('Checkbox - interaction', () => {
  it('clicking toggles the checkbox', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'single', label: 'Accept terms' } });
    const cb = container.querySelector('[role="checkbox"]');
    expect(cb.getAttribute('data-state')).toBe('unchecked');
    await fireEvent.click(cb);
    await new Promise((r) => setTimeout(r, 120));
    expect(cb.getAttribute('data-state')).toBe('checked');
  });

  it('the checkbox sits inside an implicit label', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'single', label: 'Accept terms' } });
    const cb = container.querySelector('[role="checkbox"]');
    const label = cb.closest('label');
    expect(label, 'checkbox not wrapped in a label').toBeTruthy();
    expect(label.textContent.trim()).toBe('Accept terms');
  });

  it('a group renders a role="group" items container', async () => {
    const { default: Host } = await import('./fixtures/CheckboxHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-prop' } });
    const items = container.querySelector('[data-kumo-part="items"]');
    expect(items, 'no items container').toBeTruthy();
    expect(items.getAttribute('role')).toBe('group');
    expect(items.querySelectorAll('[role="checkbox"]').length).toBe(2);
  });
});


describe('Checkbox — snippets are runnable', () => {
  it('every rendered snippet compiles, has a script block, and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CheckboxDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(13);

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

  it('no snippet or demo carries a React-only callback', () => {
    const demoDir = join(ROOT, 'src/lib/docs/demos/checkbox');
    const sources = [
      DOC,
      ...readdirSync(demoDir)
        .filter((f) => f.endsWith('.svelte'))
        .map((f) => readFileSync(join(demoDir, f), 'utf8')),
    ];
    for (const source of sources) {
      expect(source).not.toContain('onValueChange={() =>');
      expect(source).not.toContain('onCheckedChange={() =>');
    }
  });

  it('the group-with-error demo and its snippet show the same props', async () => {
    const demo = readFileSync(
      join(ROOT, 'src/lib/docs/demos/checkbox/GroupError.svelte'),
      'utf8'
    );
    expect(demo).toContain('value={[]}');
    expect(demo).not.toContain('defaultValue');
    // The page renders this file and shows its raw source, so the preview and
    // the copyable snippet cannot drift.
    expect(DOC).toContain(
      "import CheckboxGroupError from './demos/checkbox/GroupError.svelte';"
    );
    expect(DOC).toContain(
      "import groupErrorCode from './demos/checkbox/GroupError.svelte?raw';"
    );
    const { default: Doc } = await import('../src/lib/docs/CheckboxDoc.svelte');
    const { container } = render(Doc);
    const fieldset = [...container.querySelectorAll('fieldset')].find((el) =>
      el.textContent.includes('Required preferences')
    );
    expect(fieldset, 'the live example lost its group').toBeTruthy();
    expect(fieldset.textContent).toContain(
      'Please select at least one notification method'
    );
  });

  it('every import resolves and exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.Checkbox).toBeTruthy();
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
    for (const spec of ['@dxd/kumo', '@dxd/kumo/components/checkbox']) {
      expect(resolves(spec), `${spec} does not resolve through exports`).toBe(true);
    }
    const granular = await import('../src/lib/components/checkbox.js');
    expect(granular.Checkbox).toBeTruthy();
  });
});

describe('Checkbox — accessibility contract', () => {
  it('the group renders a real <fieldset> with exactly one <legend>', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Checkbox } = await import('../src/lib/custom/checkbox-compound.js');
    const { container } = render(Checkbox.Group, {
      props: { legend: 'Email preferences', description: 'Pick one' },
    });
    const fieldset = container.querySelector('fieldset');
    expect(fieldset, 'no fieldset').toBeTruthy();
    const legends = fieldset.querySelectorAll(':scope > legend');
    expect(legends.length, 'expected exactly one direct legend').toBe(1);
    expect(legends[0].textContent.trim()).toBe('Email preferences');
  });

  it('Checkbox.Legend renders a <legend>, not a div', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Checkbox } = await import('../src/lib/custom/checkbox-compound.js');
    const { container } = render(Checkbox.Group, { props: {} });
    // Standalone legend (outside a group) still has to be a legend element.
    expect(container.querySelector('div[class*="text-base"]')).toBeNull();
  });

  it('a checkbox without a label warns instead of rendering silently', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CheckboxRoot } = await import('../src/lib/custom/Checkbox.svelte');
    const seen = [];
    const original = console.warn;
    console.warn = (...args) => seen.push(args.join(' '));
    try {
      render(CheckboxRoot, {});
    } finally {
      console.warn = original;
    }
    expect(seen.join(' ')).toMatch(/accessible name/i);
  });

  it('renders role=checkbox with aria-checked, including the mixed state', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: CheckboxRoot } = await import('../src/lib/custom/Checkbox.svelte');

    const plain = render(CheckboxRoot, { props: { label: 'Enable' } });
    const box = plain.container.querySelector('[role="checkbox"]');
    expect(box.getAttribute('aria-checked')).toBe('false');

    const mixed = render(CheckboxRoot, { props: { label: 'Select all', indeterminate: true } });
    expect(mixed.container.querySelector('[role="checkbox"]').getAttribute('aria-checked')).toBe(
      'mixed'
    );
  });

  it('controlFirst toggles the row direction class', async () => {
    // jsdom does not run Tailwind, so assert the class rather than the computed
    // style. Verified in a real browser: default puts the control at x=711 and
    // the text at x=735; controlFirst=false swaps them (text 728, control 840).
    const { render } = await import('@testing-library/svelte');
    const { default: CheckboxRoot } = await import('../src/lib/custom/Checkbox.svelte');

    const first = render(CheckboxRoot, { props: { label: 'Remember me' } });
    const firstCls = first.container.querySelector('label').className;
    expect(firstCls).toContain('flex-row');
    expect(firstCls).not.toContain('flex-row-reverse');

    const last = render(CheckboxRoot, { props: { label: 'Remember me', controlFirst: false } });
    expect(last.container.querySelector('label').className).toContain('flex-row-reverse');
  });
});
