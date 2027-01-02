import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { waitFor } from '@testing-library/dom';
import { readFileSync } from 'node:fs';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import ButtonGroup from '../src/lib/custom/ButtonGroup.svelte';
import Button from '../src/lib/custom/Button.svelte';
import ButtonGroupSplitFixture from './fixtures/ButtonGroupSplitFixture.svelte';
import {
  KUMO_BUTTON_GROUP_DEFAULT_VARIANTS,
  KUMO_BUTTON_GROUP_STYLING,
  KUMO_BUTTON_GROUP_VARIANTS,
} from '../src/lib/custom/button-group-variants.js';
import ButtonGroupDoc from '../src/lib/docs/ButtonGroupDoc.svelte';
import { demoSnippet } from '../src/lib/docs/button-group-snippets.js';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';

afterEach(cleanup);

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));

const span = (text) =>
  createRawSnippet(() => ({ render: () => `<span>${text}</span>` }));

const twoChildren = () =>
  createRawSnippet(() => ({
    render: () => '<div class="two-children"><span>One</span><span>Two</span></div>',
  }));

describe('ButtonGroup web parity', () => {
  it('renders its children', () => {
    const { container } = render(ButtonGroup, { children: span('One') });

    expect(container.querySelector('span')).toHaveTextContent('One');
    expect(container.querySelector('[data-kumo-component="ButtonGroup"]')).toHaveAttribute(
      'data-kumo-component',
      'ButtonGroup',
    );
  });

  it('joins several children in a single group', () => {
    const { container } = render(ButtonGroup, { children: twoChildren() });

    expect(container.querySelectorAll('span')).toHaveLength(2);
  });

  it('defaults to role="group"', () => {
    const { container } = render(
      ButtonGroup,
      { children: twoChildren() },
    );

    expect(container.querySelector('[role="group"]')).toBeTruthy();
  });

  it('forwards aria-label to the group', () => {
    const { container } = render(ButtonGroup, {
      'aria-label': 'Deploy',
      children: twoChildren(),
    });

    expect(container.querySelector('[role="group"]')).toHaveAttribute(
      'aria-label',
      'Deploy',
    );
  });

  it('does not allow role="group" to be overridden', () => {
    const { container } = render(ButtonGroup, {
      children: twoChildren(),
      role: 'toolbar',
    });

    expect(container.querySelector('[role="group"]')).toBeTruthy();
    expect(container.querySelector('[role="toolbar"]')).toBeNull();
  });

  it('lays children out horizontally', () => {
    const group = render(
      ButtonGroup,
      { children: twoChildren() },
    ).container.querySelector('[role="group"]');

    expect(group).toHaveClass('flex-row');
    expect(group).toHaveClass('inline-flex');
    expect(group).toHaveClass('w-max');
  });

  it('uses the upstream child-position selectors to join controls', () => {
    const group = render(
      ButtonGroup,
      { children: twoChildren() },
    ).container.querySelector('[role="group"]');
    const className = group.className;

    expect(className).toContain('rounded-s-none');
    expect(className).toContain('rounded-e-none');
    expect(className).toContain('-ms-px');
    expect(className).not.toContain('!ring-kumo-line');
  });

  it('uploads the focus-visible stacking context rules', () => {
    const group = render(
      ButtonGroup,
      { children: twoChildren() },
    ).container.querySelector('[role="group"]');
    const className = group.className;

    expect(className).toContain('[&>*]:relative');
    expect(className).toContain('[&>*:focus-visible]:z-10');
  });

  it('merges caller classes behind the variant classes', () => {
    const group = render(ButtonGroup, {
      class: 'gap-4',
      children: twoChildren(),
    }).container.querySelector('[role="group"]');

    expect(group).toHaveClass('flex-row');
    expect(group).toHaveClass('gap-4');
  });

  it('forwards arbitrary root attributes', () => {
    const group = render(ButtonGroup, {
      'data-component-test': 'true',
      children: twoChildren(),
    }).container.querySelector('[role="group"]');

    expect(group).toHaveAttribute('data-component-test', 'true');
  });

  it('joins a primary button with an icon trigger into a split button', () => {
    const { container } = render(ButtonGroupSplitFixture);

    const group = container.querySelector('[role="group"]');
    expect(group.querySelectorAll('button')).toHaveLength(2);
    // The primary action is the first child, the trigger with the icon last.
    const buttons = Array.from(group.querySelectorAll('button'));
    expect(buttons[0]).toHaveTextContent('Deploy');
    expect(buttons[1]).toHaveAttribute('aria-label', 'More deploy options');
    expect(buttons[1].querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    // The group flattens the inner corners and overlaps the seam by 1px.
    expect(group.className).toContain('rounded-s-none');
    expect(group.className).toContain('rounded-e-none');
    expect(group.className).toContain('-ms-px');
  });
});

describe('ButtonGroup tokens and variants', () => {
  it('have the expected shape for the variant standard', () => {
    expect(Object.keys(KUMO_BUTTON_GROUP_VARIANTS)).toEqual([]);
    expect(KUMO_BUTTON_GROUP_DEFAULT_VARIANTS).toEqual({});
    expect(KUMO_BUTTON_GROUP_STYLING.baseClasses).toContain(
      'relative isolate inline-flex w-max flex-row',
    );
  });

  it('do not emit shadows on every joined button', () => {
    const base = KUMO_BUTTON_GROUP_STYLING.baseClasses;

    expect(base).toContain('[&>*>:is(button,a)]:shadow-none');
    expect(base).toContain('[&>:is(button,a)]:shadow-none');
  });
});

describe('ButtonGroup documentation page', () => {
  it('renders the upstream section order', () => {
    const { container } = render(ButtonGroupDoc);
    const headings = Array.from(
      container.querySelectorAll('h1, h2, h3, h4'),
    ).map((h) => h.textContent.trim());

    const expected = [
      'Installation',
      'Barrel',
      'Granular',
      'Usage',
      'Examples',
      'Split button',
      'Secondary',
      'Sizes',
      'API Reference',
    ];

    let cursor = -1;
    for (const label of expected) {
      const index = headings.indexOf(label, cursor + 1);
      expect(
        index,
        `heading "${label}" missing or out of order (${headings.join(' | ')})`,
      ).toBeGreaterThan(cursor);
      cursor = index;
    }
  });

  it('ships a rendered preview for every example', () => {
    const { container } = render(ButtonGroupDoc);

    const previews = Array.from(container.querySelectorAll('.component-preview'));
    expect(previews).not.toHaveLength(0);
    expect(previews.length).toBeGreaterThanOrEqual(3);

    const filled = previews.filter((preview) => preview.children.length > 0);
    expect(filled.length).toBe(previews.length);
  });

  it('renders a live split button in the Examples', () => {
    const { container } = render(ButtonGroupDoc);
    expect(container.querySelectorAll('[role="group"]')).not.toHaveLength(0);
  });

  it('renders the API Reference table with Svelte-native props', async () => {
    const { container } = render(ButtonGroupDoc);
    await waitFor(() => expect(container.querySelector('table')).not.toBeNull());

    expect(container.querySelector('table')).not.toBeNull();
    expect(container.textContent).not.toContain('ReactNode');
    expect(container.textContent).not.toContain('className');
    expect(container.textContent).toContain('aria-label');
  });

  it('documents both import paths', () => {
    const { container } = render(ButtonGroupDoc);

    expect(container.textContent).toContain('@dxd/kumo');
    expect(container.textContent).toContain('@dxd/kumo/components/');
  });
});

describe('ButtonGroup exported surface', () => {
  it('is documented in the component registry with Svelte names', () => {
    const entry = COMPONENT_REGISTRY.ButtonGroup;
    expect(entry).toBeDefined();

    const names = entry.props.map((prop) => prop.name);
    const types = entry.props.map((prop) => prop.type).join(' ');

    for (const name of ['children', 'class', 'aria-label']) {
      expect(names).toContain(name);
    }
    for (const name of ['className', 'ReactNode', 'child']) {
      expect(names).not.toContain(name);
    }
    expect(types).toContain('Snippet');
    expect(types).not.toContain('ReactNode');
  });

  it('is advertised by nav-data', () => {
    expect(AVAILABLE_SLUGS).toContain('button-group');
  });

  it('resolves the root barrel', async () => {
    const root = await import('@dxd/kumo');
    expect(root.ButtonGroup).toBeDefined();
  });

  it('resolves the granular entry point', async () => {
    const module = await import('@dxd/kumo/components/button-group');

    expect(module.ButtonGroup).toBeDefined();
    expect(module.KUMO_BUTTON_GROUP_VARIANTS).toBeDefined();
    expect(module.KUMO_BUTTON_GROUP_DEFAULT_VARIANTS).toBeDefined();
    expect(module.KUMO_BUTTON_GROUP_STYLING).toBeDefined();
  });

  it('resolves the full ButtonGroup surface from the root barrel', async () => {
    const root = await import('@dxd/kumo');

    expect(root.ButtonGroup).toBeDefined();
    expect(root.KUMO_BUTTON_GROUP_VARIANTS).toBeDefined();
    expect(root.KUMO_BUTTON_GROUP_DEFAULT_VARIANTS).toBeDefined();
    expect(root.KUMO_BUTTON_GROUP_STYLING).toBeDefined();
    // Barrel and granular must export the same binding for each symbol.
    const granular = await import('@dxd/kumo/components/button-group');
    expect(root.KUMO_BUTTON_GROUP_STYLING).toBe(granular.KUMO_BUTTON_GROUP_STYLING);
    expect(root.KUMO_BUTTON_GROUP_VARIANTS).toBe(granular.KUMO_BUTTON_GROUP_VARIANTS);
    expect(root.KUMO_BUTTON_GROUP_DEFAULT_VARIANTS).toBe(granular.KUMO_BUTTON_GROUP_DEFAULT_VARIANTS);
  });
});

describe('ButtonGroup split-button docs parity', () => {
  it('renders a real DropdownMenu split button and opens it from the trigger', async () => {
    const { container } = render(ButtonGroupDoc);
    await settle();

    const hero = container.querySelector('.component-preview [role="group"]');
    expect(hero).toBeTruthy();
    const buttons = Array.from(hero.querySelectorAll('button'));
    expect(buttons[0]).toHaveTextContent('Deploy');

    const trigger = buttons[1];
    expect(trigger).toHaveAttribute('aria-label', 'More deploy options');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await fireEvent.click(trigger);
    await settle();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.querySelector('[role="menu"]')).toBeTruthy();
    const item = Array.from(document.querySelectorAll('[role="menuitem"]'))
      .find((node) => node.textContent.includes('Deploy to staging'));
    expect(item).toBeTruthy();
    await fireEvent.click(item);
    await settle();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the exact split-button snippet that the page renders', () => {
    const { container } = render(ButtonGroupDoc);

    // Every copied snippet (hero, usage, split example) is the canonical demo
    // source, so what a reader copies is what they just saw running.
    const occurrences = container.textContent.split(demoSnippet).length - 1;
    expect(occurrences).toBeGreaterThanOrEqual(3);
    // And the shown snippet is a real DropdownMenu composition, not an inert
    // second Button (the bug this test pins down).
    expect(container.textContent).toContain('<DropdownMenu.Trigger>');
    expect(container.textContent).toContain('{#snippet render(props)}');
  });

  it('opens a real dropdown from the Secondary example', async () => {
    const { container } = render(ButtonGroupDoc);
    await settle();

    const previews = container.querySelectorAll('.component-preview');
    const secondary = previews[2].querySelector('[role="group"]');
    expect(secondary).toBeTruthy();

    const trigger = secondary.querySelectorAll('button')[1];
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    await fireEvent.click(trigger);
    await settle();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const item = Array.from(document.querySelectorAll('[role="menuitem"]')).find((node) =>
      node.textContent.includes('Save as draft'),
    );
    expect(item).toBeTruthy();
  });

  it('opens a real dropdown from every Sizes example and keeps each pair aligned', async () => {
    const { container } = render(ButtonGroupDoc);
    await settle();

    const previews = container.querySelectorAll('.component-preview');
    const groups = Array.from(previews[3].querySelectorAll('[role="group"]'));
    expect(groups).toHaveLength(3);

    // sm / base / lg must each keep the trigger on the same size token as the
    // label. jsdom has no layout engine, so assert the size contract rather
    // than a 0px bounding box (real heights verified in the browser).
    const dimension = (el) => {
      const token = el.className
        .split(/\s+/)
        .find((name) => /^(?:h|size)-\d+(?:\.\d+)?$/.test(name));
      return token ? token.replace(/^(?:h|size)-/, '') : undefined;
    };
    const expectedSizes = ['6.5', '9', '10'];
    const expectedIcons = ['14', '18', '18'];
    groups.forEach((group, index) => {
      const [label, trigger] = group.querySelectorAll('button');
      expect(dimension(label)).toBe(expectedSizes[index]);
      expect(dimension(trigger)).toBe(expectedSizes[index]);
      // The caret scales with the button so a 26px sm control is not crowded
      // by a base-size icon.
      expect(trigger.querySelector('svg')).toHaveAttribute('width', expectedIcons[index]);
    });

    for (const group of groups) {
      const trigger = group.querySelectorAll('button')[1];
      expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
      await fireEvent.click(trigger);
      await settle();
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const item = Array.from(document.querySelectorAll('[role="menuitem"]')).find((node) =>
        node.textContent.includes('Deploy to staging'),
      );
      expect(item).toBeTruthy();
      await fireEvent.keyDown(document, { key: 'Escape' });
      await settle();
    }
  });

  it('documents the Secondary and Sizes examples as real DropdownMenu compositions', () => {
    // Read the demo files: the copied snippet for these two sections must be
    // the same DropdownMenu composition that renders, not an inert Button pair.
    const secondary = readFileSync(
      `${process.cwd()}/src/lib/docs/demos/button-group/Secondary.svelte`,
      'utf8'
    );
    const sizes = readFileSync(
      `${process.cwd()}/src/lib/docs/demos/button-group/Sizes.svelte`,
      'utf8'
    );

    expect(secondary).toContain('<DropdownMenu.Trigger>');
    expect(sizes.split('<DropdownMenu.Trigger>').length - 1).toBe(3);
  });

  it('records the ButtonGroup changelog entry in the package changelog, not the repo root', async () => {
    const { readFileSync } = await import('node:fs');
    const pkgChangelog = readFileSync(`${process.cwd()}/CHANGELOG.md`, 'utf8');
    const rootChangelog = readFileSync(`${process.cwd()}/../CHANGELOG.md`, 'utf8');

    expect(pkgChangelog).toContain('[button-group]');
    expect(rootChangelog).not.toContain('[button-group]');
  });
});
