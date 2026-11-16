import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TabsDefaultFixture from './fixtures/TabsDefaultFixture.svelte';
import TabsControlledFixture from './fixtures/TabsControlledFixture.svelte';
import TabsControlledStaticFixture from './fixtures/TabsControlledStaticFixture.svelte';
import TabsManyFixture from './fixtures/TabsManyFixture.svelte';
import TabsCompoundFixture from './fixtures/TabsCompoundFixture.svelte';
import TabsDoc from '../src/lib/docs/TabsDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import {
  tabsVariants,
  KUMO_TABS_VARIANTS,
  KUMO_TABS_DEFAULT_VARIANTS,
} from '../src/lib/custom/tabs-variants.js';
import barrelTabs from '../src/lib/custom/tabs-compound.js';
import { Tabs as granularTabs, tabsVariants as granularVariants } from '../src/lib/components/tabs.js';

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
afterEach(cleanup);

describe('tabs contract (upstream parity)', () => {
  it('exposes the variant maps and the defaults', () => {
    expect(KUMO_TABS_VARIANTS.variant).toEqual(['segmented', 'underline']);
    expect(KUMO_TABS_VARIANTS.size).toEqual(['base', 'sm']);
    expect(KUMO_TABS_DEFAULT_VARIANTS).toEqual({ variant: 'segmented', size: 'base' });
    expect(tabsVariants).toBeInstanceOf(Function);
    expect(granularVariants).toBeInstanceOf(Function);
  });

  it('tabsVariants() returns 1:1 upstream classes for segmented/base', () => {
    const c = tabsVariants();
    // root classes
    expect(c.root).toContain('relative isolate min-w-0 font-medium');
    expect(c.root).toContain('rounded-lg ring ring-kumo-hairline/70');
    // background pill behind the track
    expect(c.bg).toContain('absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 rounded-lg bg-kumo-recessed');
    expect(c.bg).toContain('h-9');
    // list
    expect(c.list).toContain('kumo-tabs-list relative flex min-w-0 shrink scroll-px-(--scroll-fade-width) items-stretch overflow-x-auto overflow-y-hidden [--scroll-fade-width:3rem]');
    expect(c.list).toContain('rounded-lg bg-kumo-recessed px-0.5');
    expect(c.list).toContain('h-9');
    // trigger
    expect(c.tab).toContain('relative z-2 flex items-center rounded bg-transparent whitespace-nowrap');
    expect(c.tab).toContain('text-base');
    expect(c.tab).toContain('my-0.5 text-kumo-subtle hover:text-kumo-default focus-visible:ring-inset aria-selected:text-kumo-default');
    expect(c.tab).toContain('rounded-md px-2.5');
    // indicator
    expect(c.indicator).toContain('absolute left-0 z-1');
    expect(c.indicator).toContain('transition-all duration-200');
    expect(c.indicator).toContain('bg-kumo-base shadow-sm ring ring-kumo-line');
    expect(c.indicator).toContain('rounded-md');
  });

  it('tabsVariants() underline drops the segmented-only classes', () => {
    const c = tabsVariants({ variant: 'underline' });
    expect(c.root).not.toContain('ring-kumo-hairline/70');
    expect(c.bg).toBe('');
    expect(c.list).toContain('gap-4 border-b border-kumo-hairline pb-2');
    expect(c.list).toContain('h-7.5');
    expect(c.tab).toContain('text-kumo-subtle hover:bg-kumo-tint hover:text-kumo-default');
    expect(c.tab).toContain('aria-selected:font-medium aria-selected:text-kumo-default aria-selected:hover:bg-kumo-tint');
    expect(c.tab).toContain('px-2 py-3');
    expect(c.indicator).toContain('bottom-0 h-0.5 bg-kumo-brand');
    expect(c.indicator).not.toContain('bg-kumo-base');
  });

  it('tabsVariants() size=sm swaps heights, radii and type scale', () => {
    const segSm = tabsVariants({ size: 'sm' });
    expect(segSm.root).toContain('rounded-md ring ring-kumo-hairline/70');
    expect(segSm.bg).toContain('h-6.5');
    expect(segSm.list).toContain('h-6.5 rounded-md');
    expect(segSm.tab).toContain('text-xs');
    expect(segSm.tab).toContain('rounded-sm px-2');
    expect(segSm.indicator).toContain('rounded');
    expect(segSm.indicator).not.toContain('rounded-md');

    const undSm = tabsVariants({ variant: 'underline', size: 'sm' });
    expect(undSm.tab).toContain('text-xs');
    expect(undSm.tab).toContain('px-1.5 py-2.5');
    expect(undSm.list).toContain('h-6.5');
  });

  it('falls back to defaults for unknown variant/size values', () => {
    const c = tabsVariants({ variant: 'nonsense', size: 'nonsense' });
    expect(c.list).toContain('h-9');
    expect(c.tab).toContain('text-base');
  });

  it('renders all tabs from the items array with correct roles and state', async () => {
    const { getAllByRole } = render(TabsDefaultFixture);
    const tabs = getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('data-state', 'active');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
    expect(tabs[1]).toHaveAttribute('data-state', 'inactive');
    expect(tabs[0]).toHaveAttribute('data-kumo-component', 'Tabs');
    expect(tabs[0]).toHaveAttribute('data-kumo-part', 'tab');
    // Upstream's `tabs`-prop API renders triggers only — no content panels.
    // Rendering one per item leaked the label as panel text, which showed up
    // as stray duplicate text under the tab bar (and, inside PageHeader, pushed
    // the actions row out of alignment).
    const controlled = render(TabsControlledFixture);
    expect(controlled.queryAllByRole('tabpanel', { hidden: true })).toHaveLength(0);
    for (const label of ['Tab 1', 'Tab 2', 'Tab 3']) {
      expect(controlled.container.textContent.split(label).length - 1).toBe(1);
    }
  });

  it('clicking a tab activates it and fires onValueChange with a string', async () => {
    const onValueChange = vi.fn();
    const { getAllByRole, container } = render(TabsControlledFixture, {
      props: { onValueChange },
    });
    const tabs = getAllByRole('tab');
    fireEvent.click(tabs[1]);
    await settle();
    expect(onValueChange).toHaveBeenCalledWith('tab2');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
    // indicator follows the active tab
    const indicator = container.querySelector('[data-kumo-part="indicator"]');
    expect(indicator).not.toBeNull();
    expect(indicator.getAttribute('style')).toContain('width');
  });

  it('controlled value prop wins: parent refusing change keeps the tab closed', async () => {
    const onValueChange = vi.fn();
    const { getAllByRole } = render(TabsControlledStaticFixture, {
      props: { value: 'tab1', onValueChange },
    });
    const tabs = getAllByRole('tab');
    fireEvent.click(tabs[1]);
    await settle();
    // callback fired with the request
    expect(onValueChange).toHaveBeenCalledWith('tab2');
    // but the controlled value stayed tab1
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('external value update moves the selection (bind:value)', async () => {
    const { getAllByRole } = render(TabsControlledFixture, {
      props: { value: 'tab1' },
    });
    const tabs = getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    // external parent update — rerender through the fixture's bind via store-like action
    const ev = new CustomEvent('tabs:external-update', { detail: 'tab3' });
    window.dispatchEvent(ev);
    await settle();
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
  });

  it('overflow list carries the kumo-tabs-list class and overflow data attributes when narrow', async () => {
    const { container } = render(TabsManyFixture);
    await settle();
    const list = container.querySelector('[data-kumo-part="list"]');
    expect(list).not.toBeNull();
    expect(list.className).toContain('kumo-tabs-list');
    expect(list.className).toContain('overflow-x-auto overflow-y-hidden');
    // 8 tabs rendered
    expect(container.querySelectorAll('[data-kumo-part="tab"]').length).toBe(8);
  });

  it('renders every doc section with a live preview and matching headings', async () => {
    const { container } = render(TabsDoc);
    await settle();
    const headings = Array.from(container.querySelectorAll('h2, h3, h4')).map(
      (h) => h.textContent.trim(),
    );
    for (const h of [
      'Installation',
      'Usage',
      'Examples',
      'Variants',
      'Segmented (Default)',
      'Underline',
      'Small Size',
      'Controlled',
      'Many Tabs',
      'Horizontal Overflow',
      'Dynamic Tab Count',
      'API Reference',
      'TabsItem',
    ]) {
      expect(headings, `missing heading: ${h}`).toContain(h);
    }
    // live widgets: segmented + underline + sm x2 + controlled + many + overflow + dynamic
    const liveTabs = Array.from(container.querySelectorAll('[data-kumo-part="list"]'));
    expect(liveTabs).toHaveLength(10);
    // Every live preview must actually receive `tabs`; an empty list still
    // renders the wrapper and indicator, so count rendered tab triggers too.
    expect(liveTabs.every((list) => list.querySelectorAll('[role="tab"]').length > 0)).toBe(true);
    expect(container.querySelectorAll('[role="tab"]')).toHaveLength(47);
  });

  it('registry exposes upstream props in Svelte terms', () => {
    const entry = COMPONENT_REGISTRY.Tabs;
    expect(entry).toBeDefined();
    const names = entry.props.map((p) => p.name);
    for (const p of ['tabs', 'value', 'selectedValue', 'onValueChange', 'activateOnFocus', 'variant', 'size', 'className', 'listClassName', 'indicatorClassName', 'labels']) {
      expect(names, `missing prop: ${p}`).toContain(p);
    }
    // tabs items are plain objects with a Snippet label — no ReactNode
    expect(JSON.stringify(entry.props)).not.toContain('ReactNode');
  });

  it('advertises the tabs slug in nav data', () => {
    expect(AVAILABLE_SLUGS).toContain('tabs');
  });

  it('resolves the documented granular import', () => {
    expect(granularTabs).toBeDefined();
    expect(granularTabs.Root).toBeDefined();
    expect(barrelTabs).toBeDefined();
    expect(barrelTabs.Root).toBeDefined();
  });

  it('compound Tabs.Content still renders a tabpanel (port-only surface)', () => {
    // The `tabs`-prop API draws triggers only (upstream parity). Explicit
    // <Tabs.Content> children are the supported way to render panel bodies.
    const { getAllByRole, container } = render(TabsCompoundFixture);
    expect(getAllByRole('tab')).toHaveLength(2);
    expect(getAllByRole('tabpanel', { hidden: true }).length).toBeGreaterThanOrEqual(1);
    expect(container.textContent).toContain('Panel one body');
  });

  it('uncontrolled tabs keep switching back and forth without reverting to a previous tab', async () => {
    // Shares the same controlled-flag contract as RadioGroup; a derived check
    // that flips to "controlled" on the first selection would revert neighbors
    // of a click. Verify with an uncontrolled fixture that has more than two tabs.
    const { getAllByRole } = render(TabsDefaultFixture);
    const tabs = getAllByRole('tab');
    for (const [to, from] of [
      [2, 0],
      [0, 2],
      [2, 0],
      [0, 2],
    ]) {
      fireEvent.click(tabs[to]);
      await settle();
      expect(tabs[to]).toHaveAttribute('aria-selected', 'true');
      expect(tabs[from]).toHaveAttribute('aria-selected', 'false');
      fireEvent.click(tabs[from]);
      await settle();
      expect(tabs[from]).toHaveAttribute('aria-selected', 'true');
      expect(tabs[to]).toHaveAttribute('aria-selected', 'false');
    }
  });
});
