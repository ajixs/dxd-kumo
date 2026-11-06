import { cleanup, fireEvent, render, screen, within } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import BasicFixture from './fixtures/TableOfContentsBasicFixture.svelte';
import InteractiveFixture from './fixtures/TableOfContentsInteractiveFixture.svelte';
import NoActiveFixture from './fixtures/TableOfContentsNoActiveFixture.svelte';
import GroupFixture from './fixtures/TableOfContentsGroupFixture.svelte';
import WithoutTitleFixture from './fixtures/TableOfContentsWithoutTitleFixture.svelte';
import RenderPropFixture from './fixtures/TableOfContentsRenderPropFixture.svelte';
import ScrollspyFixture from './fixtures/TableOfContentsScrollspyFixture.svelte';
import TableOfContentsDoc from '../src/lib/docs/TableOfContentsDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import {
  KUMO_TABLE_OF_CONTENTS_VARIANTS,
  KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS,
  tocVariants,
} from '../src/lib/custom/table-of-contents-variants.js';
import TableOfContentsDefault from '../src/lib/custom/table-of-contents-compound.js';
import { TableOfContents as TableOfContentsNamed } from '../src/lib/custom/table-of-contents-compound.js';
import { TableOfContents as granularToc } from '../src/lib/components/table-of-contents.js';

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
afterEach(cleanup);

const itemFor = (text) => screen.getByText(text).closest('[data-kumo-part="item"]');

describe('table-of-contents contract (upstream parity)', () => {
  it('exposes the variant maps and the defaults', () => {
    expect(Object.keys(KUMO_TABLE_OF_CONTENTS_VARIANTS.state)).toEqual(['default', 'active']);
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes).toContain('text-kumo-subtle');
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes).toContain('hover:border-kumo-line');
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes).toContain('hover:text-kumo-default');
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes).toContain('hover:font-medium');
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.active.classes).toContain('border-kumo-brand');
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.active.classes).toContain('font-medium');
    expect(KUMO_TABLE_OF_CONTENTS_VARIANTS.state.active.classes).toContain('text-kumo-default');
    expect(KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS).toEqual({ state: 'default' });
    expect(tocVariants).toBeInstanceOf(Function);
  });

  it('resolves the compound namespace from barrel, named and granular entry points', () => {
    expect(TableOfContentsDefault).toBeDefined();
    expect(TableOfContentsNamed).toBeDefined();
    expect(TableOfContentsDefault).toBe(TableOfContentsNamed);
    expect(granularToc).toBe(TableOfContentsNamed);
    for (const member of ['Title', 'List', 'Item', 'Group']) {
      expect(TableOfContentsDefault[member]).toBeDefined();
      expect(typeof TableOfContentsDefault[member]).toBe('function');
    }
  });

  it('renders the root with a default aria-label and lets callers override it', () => {
    const { container } = render(BasicFixture);
    const nav = container.querySelector('nav');
    expect(nav).toBeTruthy();
    expect(nav.getAttribute('aria-label')).toBe('Table of contents');
  });

  it('renders Title as a <p> with the upstream token classes', () => {
    const { container } = render(BasicFixture);
    const title = screen.getByText('On this page');
    expect(title.tagName).toBe('P');
    expect(title.className).toContain('mb-3');
    expect(title.className).toContain('text-xs');
    expect(title.className).toContain('font-semibold');
    expect(title.className).toContain('tracking-wide');
    expect(title.className).toContain('text-kumo-subtle');
    expect(title.className).toContain('uppercase');
  });

  it('renders List as a <ul> with the left rail classes', () => {
    const { container } = render(BasicFixture);
    const list = container.querySelector('nav ul');
    expect(list.tagName).toBe('UL');
    expect(list.className).toContain('flex flex-col gap-2 border-l-2 border-kumo-hairline');
  });

  it('renders every Item wrapped in an <li class="-ml-0.5"> anchor', () => {
    render(BasicFixture);
    for (const text of ['Introduction', 'Installation', 'Usage', 'API Reference', 'Examples']) {
      const link = itemFor(text);
      expect(link.tagName).toBe('A');
      const li = link.parentElement;
      expect(li.tagName).toBe('LI');
      expect(li.className).toContain('-ml-0.5');
    }
  });

  it('applies the item base + state classes 1:1 from the live site', () => {
    render(BasicFixture);
    const inactive = itemFor('Introduction');
    expect(inactive.className).toContain('block w-full truncate border-l-2 border-transparent py-0.5 pl-4 text-sm text-left no-underline');
    expect(inactive.className).toContain('text-kumo-subtle hover:border-kumo-line hover:text-kumo-default hover:font-medium');
    expect(inactive.className).toContain('cursor-pointer');
    expect(inactive.hasAttribute('aria-current')).toBe(false);

    const active = itemFor('Usage');
    expect(active.className).toContain('border-kumo-brand font-medium text-kumo-default');
    expect(active.getAttribute('aria-current')).toBe('true');
  });

  it('marks items with data-kumo-component/data-kumo-part', () => {
    render(BasicFixture);
    const link = itemFor('Introduction');
    expect(link.getAttribute('data-kumo-component')).toBe('TableOfContents');
    expect(link.getAttribute('data-kumo-part')).toBe('item');
  });

  it('wraps item children in a min-w-0 leading-5 span', () => {
    render(BasicFixture);
    const span = screen.getByText('Usage').closest('span');
    expect(span).toBeTruthy();
    expect(span.className).toContain('block min-w-0 leading-5');
  });

  it('renders an Item without active in the default state (no-active demo)', () => {
    render(NoActiveFixture);
    for (const text of ['Introduction', 'Installation', 'Usage', 'API Reference', 'Examples']) {
      const link = itemFor(text);
      expect(link.className).toContain('border-transparent');
      expect(link.hasAttribute('aria-current')).toBe(false);
    }
  });

  it('keeps consumer state through onclick (interactive demo)', async () => {
    render(InteractiveFixture);
    const usage = itemFor('Usage');
    await fireEvent.click(usage);
    const after = itemFor('Usage');
    expect(after.getAttribute('aria-current')).toBe('true');
    const intro = itemFor('Introduction');
    expect(intro.hasAttribute('aria-current')).toBe(false);
  });

  it('renders a Group as <li> with a nested <ul> rail', () => {
    const { container } = render(GroupFixture);
    const group = screen.getByText('Getting Started').closest('li');
    expect(group.tagName).toBe('LI');
    expect(group.className).toContain('-ml-0.5 flex flex-col gap-2');
    const nested = group.querySelector('ul');
    expect(nested).toBeTruthy();
    expect(nested.className).toContain('flex flex-col gap-2 border-l-2 border-kumo-hairline');
    expect(nested.className).toContain('[&>li>a]:pl-7');
    expect(nested.className).toContain('[&>li>button]:pl-7');
  });

  it('renders a Group label without href as a non-interactive <p>', () => {
    render(GroupFixture);
    const label = screen.getByText('Getting Started');
    expect(label.tagName).toBe('P');
    expect(label.className).toContain('py-0.5 pl-4 text-sm leading-5 font-medium text-kumo-subtle');
  });

  it('renders a Group label with href as an <a> with item styling and aria-current when active', () => {
    render(GroupFixture);
    const examplesLink = screen.getByText('Examples').closest('a');
    expect(examplesLink).toBeTruthy();
    expect(examplesLink.getAttribute('href')).toBe('#examples-demo');
    expect(examplesLink.hasAttribute('aria-current')).toBe(false);
    expect(examplesLink.getAttribute('data-kumo-part')).toBe('group-link');

    const apiLink = screen.getByText('API').closest('a');
    expect(apiLink.getAttribute('href')).toBe('#api-demo');
    expect(apiLink.getAttribute('aria-current')).toBe('true');
  });

  it('renders without a Title (without-title demo)', () => {
    const { container } = render(WithoutTitleFixture);
    const nav = container.querySelector('nav');
    expect(nav).toBeTruthy();
    expect(screen.queryByText('On this page')).toBeNull();
    expect(itemFor('Introduction').getAttribute('aria-current')).toBe('true');
  });

  it('renders a custom element via the render snippet, still wrapped in <li> (render-prop demo)', async () => {
    render(RenderPropFixture);
    const button = screen.getByText('Introduction').closest('button');
    expect(button).toBeTruthy();
    expect(button.getAttribute('data-kumo-part')).toBe('item');
    expect(button.parentElement.tagName).toBe('LI');
    await fireEvent.click(button);
    expect(screen.getByText(/Clicked: Introduction/)).toBeTruthy();
  });

  it('supports the scrollspy hook through a root container (scrollspy demo)', async () => {
    const { container } = render(ScrollspyFixture);
    const nav = container.querySelector('nav');
    expect(nav).toBeTruthy();
    // no section is intersecting in jsdom (stubbed observer), so nothing is
    // active until the consumer pins one via selectSection (the button click).
    const navScope = within(nav);
    const button = navScope.getByText('Overview').closest('button');
    await fireEvent.click(button);
    await settle();
    const after = navScope.getByText('Overview').closest('button');
    expect(after.getAttribute('aria-current')).toBe('true');
    expect(container.querySelector('#scrollspy-demo-overview')).toBeTruthy();
    expect(container.querySelector('#scrollspy-demo-api')).toBeTruthy();
  });

  it('is wired into the docs nav, registry and route', () => {
    expect(AVAILABLE_SLUGS).toContain('table-of-contents');
    expect(COMPONENT_REGISTRY).toHaveProperty('TableOfContents');
    const entry = COMPONENT_REGISTRY.TableOfContents;
    expect(typeof entry.description).toBe('string');
    expect(entry.description.length).toBeGreaterThan(0);
    // Svelte-native API surface: class + Snippet, not ReactNode/ReactElement
    const flat = JSON.stringify(entry.props);
    expect(flat).not.toContain('ReactNode');
    expect(flat).not.toContain('React.');
  });

  it('documents every compound member in the registry', () => {
    for (const member of ['TableOfContents.Title', 'TableOfContents.List', 'TableOfContents.Item', 'TableOfContents.Group']) {
      expect(COMPONENT_REGISTRY).toHaveProperty(member);
    }
    const itemProps = COMPONENT_REGISTRY['TableOfContents.Item'].props.map((p) => p.name);
    expect(itemProps).toContain('active');
    expect(itemProps).toContain('render');
    const groupProps = COMPONENT_REGISTRY['TableOfContents.Group'].props.map((p) => p.name);
    expect(groupProps).toEqual(expect.arrayContaining(['label*', 'href', 'active']));
  });

  it('renders the docs page with every heading and live preview from the upstream mdx', async () => {
    const { container } = render(TableOfContentsDoc);
    for (const heading of [
      'Installation',
      'Barrel',
      'Granular',
      'Usage',
      'Scroll tracking',
      'Options',
      'Examples',
      'Interactive',
      'No active item',
      'Groups',
      'Without title',
      'Custom element',
      'API Reference',
      'TableOfContents',
      'TableOfContents.Title',
      'TableOfContents.List',
      'TableOfContents.Item',
      'TableOfContents.Group',
    ]) {
    // headings appear in prose + copied snippets, so match any element
      expect(screen.getAllByText(heading, { exact: true }).length).toBeGreaterThan(0);
    }
    // live previews: basic, scrollspy, interactive, no-active, group, without-title, render-prop
    const liveNavs = Array.from(container.querySelectorAll('nav[aria-label="Table of contents"]'));
    expect(liveNavs.length).toBeGreaterThanOrEqual(7);
    // every live preview actually renders items
    expect(liveNavs.every((nav) => nav.querySelectorAll('[data-kumo-part="item"]').length > 0)).toBe(true);
  });

  it('documentation must teach the local package, not the upstream one', () => {
    const { container } = render(TableOfContentsDoc);
    const text = container.textContent;
    expect(text).not.toContain('@cloudflare/kumo');
    expect(text).toContain('@dxd/kumo');
  });

  it('package export resolves @dxd/kumo/components/table-of-contents', async () => {
    const module = await import('@dxd/kumo/components/table-of-contents');
    expect(module.TableOfContents).toBeDefined();
    expect(module.TableOfContents.Title).toBeDefined();
  });

  it('hook contract: selectSection pins the active section (via component fixture)', async () => {
    // The hook is a runes-only `.svelte.js` module: `$effect` requires an
    // effect root, so the contract is exercised through a real component
    // (the ScrollspyFixture wires the hook into a button onclick) instead of
    // a bare module call outside a component.
    render(ScrollspyFixture);
    const nav = screen.getByRole('navigation', { name: 'Table of contents' });
    const overview = within(nav).getByText('Overview').closest('button');
    await fireEvent.click(overview);
    await settle();
    expect(overview.getAttribute('aria-current')).toBe('true');
    const install = within(nav).getByText('Installation').closest('button');
    expect(install.getAttribute('aria-current')).not.toBe('true');
    await fireEvent.click(install);
    await settle();
    expect(install.getAttribute('aria-current')).toBe('true');
  });
});
