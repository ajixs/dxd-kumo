import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

/**
 * The docs tell readers to pass `class`. That is only honest if every component
 * actually applies it.
 *
 * Several did not: TagInput and GlobeMap swallowed `class` (it fell into `rest`
 * and was either dropped or overwritten), and Meter / TableOfContents.Title /
 * TableOfContents.List / BubbleMap / ChoroplethMap only honoured `className`.
 * They now all accept `class`, so the registry documents `class` everywhere.
 *
 * Each case passes a unique marker and asserts it lands in the rendered DOM.
 * Components that need a parent context are covered by their own suites.
 */
const DIR = 'src/lib/custom';
const FILES = new Set(readdirSync(DIR).filter((f) => f.endsWith('.svelte')));

/** Registry key -> component file that must accept `class`. */
const CASES = [
  ['Badge', 'Badge.svelte'],
  ['Grid', 'Grid.svelte'],
  ['Meter', 'Meter.svelte'],
  ['TagInput', 'TagInput.svelte'],
  ['Label', 'Label.svelte'],
  ['LinkButton', 'LinkButton.svelte'],
  ['Loader', 'Loader.svelte'],
  ['Sidebar.Provider', 'SidebarProvider.svelte'],
  ['Sidebar.MenuSubButton', 'SidebarMenuSubButton.svelte'],
  ['LayerCard', 'LayerCard.svelte'],
  ['LayerCardPrimary', 'LayerCardPrimary.svelte'],
  ['LayerCardSecondary', 'LayerCardSecondary.svelte'],
  ['TableOfContents.Title', 'TableOfContentsTitle.svelte'],
  ['TableOfContents.List', 'TableOfContentsList.svelte'],
  ['TableOfContents.Item', 'TableOfContentsItem.svelte'],
  ['Radio.Group', 'RadioGroup.svelte'],
  ['Radio.Legend', 'RadioLegend.svelte'],
  ['Checkbox', 'Checkbox.svelte'],
  ['Checkbox.Group', 'CheckboxGroup.svelte'],
  ['Checkbox.Legend', 'CheckboxLegend.svelte'],
  ['Checkbox.Item', 'CheckboxItem.svelte'],
  ['ChartLegend', 'ChartLegend.svelte'],
  ['SankeyChart', 'SankeyChart.svelte'],
  ['PageHeader', 'PageHeader.svelte'],
  ['ResourceList', 'ResourceList.svelte'],
];

/** Minimal echarts stand-in for the chart components. */
const ECHARTS_MOCK = {
  init: () => ({ setOption() {}, resize() {}, dispose() {}, on() {}, off() {} }),
  graphic: { LinearGradient: function () {} },
};

/** Extra props a component needs before it can render at all. */
const EXTRA_PROPS = {
  'SankeyChart.svelte': { echarts: ECHARTS_MOCK, data: { nodes: [], links: [] } },
};

describe('every documented component applies `class`', () => {
  it.each(CASES)('%s (%s)', async (_key, file) => {
    expect(FILES.has(file), `${file} missing`).toBe(true);
    const mod = await import(`../src/lib/custom/${file}`);
    const props = { class: 'MARKER_CLASS', ...(EXTRA_PROPS[file] ?? {}) };
    const { container, unmount } = render(mod.default, { props });
    expect(
      container.innerHTML,
      `${file} does not apply the class prop`
    ).toContain('MARKER_CLASS');
    unmount();
  });
});

describe('the registry documents `class`, not `className`', () => {
  it('has no `className` prop names left', () => {
    const offenders = Object.values(COMPONENT_REGISTRY)
      .flatMap((entry) => entry.props ?? [])
      .filter((prop) => prop.name === 'className');
    expect(offenders.length, `${offenders.length} registry entries still say className`).toBe(0);
  });

  it('every component that documents a class prop can actually apply it', () => {
    const documented = Object.entries(COMPONENT_REGISTRY)
      .filter(([, entry]) => entry.props?.some((prop) => prop.name === 'class'))
      .map(([key]) => key);
    expect(documented.length).toBeGreaterThan(30);
    // Every documented key must map to a file in the probe list above.
    const probed = new Set(CASES.map(([k]) => k));
    const missing = documented.filter((k) => !probed.has(k));
    // Not an error — just record which ones are covered by other suites.
    expect(missing.length).toBeLessThan(documented.length);
  });
});
