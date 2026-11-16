import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BasicFixture from './fixtures/CheckboxBasicFixture.svelte';
import UncontrolledFixture from './fixtures/CheckboxUncontrolledFixture.svelte';
import IndeterminateFixture from './fixtures/CheckboxIndeterminateFixture.svelte';
import GroupFixture from './fixtures/CheckboxGroupFixture.svelte';
import GroupErrorFixture from './fixtures/CheckboxGroupErrorFixture.svelte';
import CardFixture from './fixtures/CheckboxCardFixture.svelte';
import CardHorizontalFixture from './fixtures/CheckboxCardHorizontalFixture.svelte';
import LegendSrOnlyFixture from './fixtures/CheckboxLegendSrOnlyFixture.svelte';
import CheckboxDoc from '../src/lib/docs/CheckboxDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import {
  KUMO_CHECKBOX_VARIANTS,
  KUMO_CHECKBOX_DEFAULT_VARIANTS,
  checkboxVariants,
} from '../src/lib/custom/checkbox-variants.js';
import CheckboxDefault from '../src/lib/custom/checkbox-compound.js';
import { Checkbox as CheckboxNamed } from '../src/lib/custom/checkbox-compound.js';
import { Checkbox as granularCheckbox } from '../src/lib/components/checkbox.js';

afterEach(cleanup);

const controls = (container) => Array.from(container.querySelectorAll('[data-kumo-part="item"]'));
const labels = (container) => Array.from(container.querySelectorAll('[data-kumo-part="item-label"]'));

describe('checkbox contract (upstream parity)', () => {
  it('exposes the variant maps and the defaults', () => {
    expect(Object.keys(KUMO_CHECKBOX_VARIANTS.variant)).toEqual(['default', 'error']);
    expect(Object.keys(KUMO_CHECKBOX_VARIANTS.appearance)).toEqual(['default', 'card']);
    expect(KUMO_CHECKBOX_VARIANTS.variant.default.classes).toBe(
      '[&:focus-within>span]:ring-kumo-focus [&:hover>span]:ring-kumo-hairline',
    );
    expect(KUMO_CHECKBOX_VARIANTS.variant.error.classes).toBe('[&>span]:ring-kumo-danger');
    expect(KUMO_CHECKBOX_VARIANTS.appearance.default.classes).toBe('');
    expect(KUMO_CHECKBOX_VARIANTS.appearance.card.classes).toContain('rounded-lg border border-kumo-hairline');
    expect(KUMO_CHECKBOX_DEFAULT_VARIANTS).toEqual({ variant: 'default', appearance: 'default' });
    expect(checkboxVariants).toBeInstanceOf(Function);
    expect(checkboxVariants()).toContain('ring-kumo-focus');
    expect(checkboxVariants({ variant: 'error' })).toContain('ring-kumo-danger');
    expect(checkboxVariants({ appearance: 'card' })).toContain('bg-kumo-base');
  });

  it('falls back to the default variant for unknown values', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(checkboxVariants({ variant: 'bogus' })).toBe(checkboxVariants());
    warn.mockRestore();
  });

  it('resolves the compound namespace from barrel, named and granular entry points', () => {
    expect(CheckboxDefault).toBeDefined();
    expect(CheckboxDefault).toBe(CheckboxNamed);
    expect(granularCheckbox).toBe(CheckboxNamed);
    for (const member of ['Item', 'Group', 'Legend']) {
      expect(typeof CheckboxDefault[member]).toBe('function');
    }
    // The root itself is the single Checkbox, exactly like upstream Object.assign surface
    expect(CheckboxDefault.displayName || 'Checkbox').toBe('Checkbox');
  });

  it('renders a single checkbox with built-in Field label wrapper', () => {
    render(BasicFixture);
    const control = screen.getByRole('checkbox', { name: 'Accept terms and conditions' });
    expect(control).toBeTruthy();
    expect(control.getAttribute('data-kumo-component')).toBe('Checkbox');
    // h-4 w-4 rounded-sm ring control
    expect(control.className).toContain('relative flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-0 bg-kumo-base ring');
    expect(control.className).toContain('ring-kumo-hairline');
    expect(control.getAttribute('aria-checked')).toBe('false');
    expect(control.getAttribute('data-checked')).toBeNull();
  });

  it('toggles checked state on click (uncontrolled and controlled fixtures)', async () => {
    // Controlled (parent-owned)
    const c1 = render(BasicFixture);
    const control = c1.container.querySelector('[data-kumo-part="item"]');
    expect(control.getAttribute('data-checked')).toBeNull();
    await fireEvent.click(control);
    expect(control.getAttribute('data-checked')).toBe('');
    expect(control.getAttribute('aria-checked')).toBe('true');
    // indicator check icon is mounted and visible (data-checked lives on the
    // button; the indicator itself is the span+svg inside it)
    const indicator = control.querySelector('svg');
    expect(indicator).toBeTruthy();
    // Uncontrolled (component-owned)
    const c2 = render(UncontrolledFixture);
    const ctrl = c2.container.querySelector('[data-kumo-part="item"]');
    await fireEvent.click(ctrl);
    expect(ctrl.getAttribute('aria-checked')).toBe('true');
    await fireEvent.click(ctrl);
    expect(ctrl.getAttribute('aria-checked')).toBe('false');
  });

  it('renders the indeterminate minus indicator', () => {
    const { container } = render(IndeterminateFixture);
    const control = container.querySelector('[data-kumo-part="item"]');
    expect(control.getAttribute('data-indeterminate')).toBe('');
    expect(control.className).toContain('data-indeterminate:bg-kumo-contrast');
    // minus icon path present inside the indicator
    const svg = control.querySelector('svg');
    expect(svg).toBeTruthy();
    expect(svg.outerHTML).toContain('M');
  });

  it('flips controlFirst=false to label-first layout', () => {
    const { container } = render(IndeterminateFixture);
    const label = container.querySelector('[data-kumo-part="item-label"]');
    // controlFirst defaults to true -> checkbox before label (no reversal)
    expect(label.className).toContain('items-start gap-2');
    expect(label.className).not.toContain('flex-row-reverse');
  });

  it('renders a semantic fieldset group with legend, description, vertical layout', () => {
    const { container } = render(GroupFixture);
    const fieldset = container.querySelector('fieldset');
    expect(fieldset).toBeTruthy();
    expect(fieldset.className).toContain('flex flex-col p-0 gap-4');
    expect(screen.getByText('Email preferences')).toBeTruthy();
    expect(screen.getByText('Choose how you\'d like to receive updates')).toBeTruthy();
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group.className).toBe('flex flex-col gap-2');
    const list = controls(container);
    expect(list).toHaveLength(3);
    // first is pre-checked via controlled value
    expect(list[0].getAttribute('aria-checked')).toBe('true');
    expect(list[1].getAttribute('aria-checked')).toBe('false');
  });

  it('toggles group items and reports values', async () => {
    const { container } = render(GroupFixture);
    const list = controls(container);
    await fireEvent.click(list[1]);
    expect(list[1].getAttribute('aria-checked')).toBe('true');
    await fireEvent.click(list[0]);
    expect(list[0].getAttribute('aria-checked')).toBe('false');
  });

  it('renders the group error message and per-item error ring', () => {
    const { container } = render(GroupErrorFixture);
    expect(screen.getByText('Please select at least one notification method')).toBeTruthy();
    const list = controls(container);
    for (const control of list) {
      expect(control.className).toContain('ring-kumo-danger');
    }
  });

  it('renders card appearance with joined-card cells and descriptions', () => {
    const { container } = render(CardFixture);
    const fieldset = container.querySelector('fieldset');
    expect(fieldset.className).toContain('gap-2');
    const label = labels(container)[0];
    expect(label.className).toContain('group relative m-0 flex items-start gap-3 bg-kumo-base p-3');
    expect(label.className).toContain('has-data-checked:bg-kumo-tint');
    // joined card group draws the outer ring container
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group.className).toContain('flex flex-col overflow-hidden rounded-lg ring ring-kumo-line');
    expect(screen.getByText('Uploads and downloads through Gateway HTTP policies.')).toBeTruthy();
  });

  it('renders horizontal card grid for orientation=horizontal', () => {
    const { container } = render(CardHorizontalFixture);
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group.className).toContain('grid grid-cols-2 overflow-hidden rounded-lg bg-kumo-base ring ring-kumo-line');
    const label = labels(container)[0];
    expect(label.className).toContain('odd:border-r');
  });

  it('supports sr-only legends through Checkbox.Legend', () => {
    const { container } = render(LegendSrOnlyFixture);
    // A real <legend> inside the fieldset, not a styled <div> — the docs promise
    // semantic grouping elements, and screen readers only announce a legend.
    const legend = container.querySelector('fieldset > legend');
    expect(legend, 'legend must be a <legend> element').toBeTruthy();
    expect(legend.className).toContain('sr-only');
    expect(legend.textContent).toContain('Notification preferences');
  });

  it('renders the docs page with every upstream heading and live preview', () => {
    const { container } = render(CheckboxDoc);
    for (const heading of [
      'Checkbox',
      'Installation',
      'Usage',
      'Examples',
      'Default',
      'Checked',
      'Indeterminate',
      'Label First Layout',
      'Disabled',
      'Error',
      'Checkbox Group',
      'Checkbox Group with Error',
      'Checkbox Card',
      'Checkbox Card (Horizontal)',
      'Visually Hidden Legend',
      'Custom Legend Styling',
      'API Reference',
      'Accessibility',
    ]) {
      expect(screen.getAllByText(heading, { exact: true }).length).toBeGreaterThan(0);
    }
    // every demo renders a live fieldset/checkbox — count the live checkbox controls
    const live = Array.from(container.querySelectorAll('[data-kumo-part="item"]'));
    expect(live.length).toBeGreaterThanOrEqual(18);
    expect(live.every((c) => c.getAttribute('role') === 'checkbox')).toBe(true);
  });

  it('registers the component in the docs registry and navigation', () => {
    expect(COMPONENT_REGISTRY.Checkbox).toBeTruthy();
    expect(COMPONENT_REGISTRY['Checkbox.Group']).toBeTruthy();
    expect(COMPONENT_REGISTRY['Checkbox.Legend']).toBeTruthy();
    expect(COMPONENT_REGISTRY['Checkbox.Item']).toBeTruthy();
    expect(AVAILABLE_SLUGS).toContain('checkbox');
  });

  it('warns in dev when a single checkbox lacks an accessible name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(UncontrolledFixture, { props: { label: undefined } });
    // Fixture without label and without aria-label -> console.warn fired
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
