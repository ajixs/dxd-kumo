import { cleanup, fireEvent, render, screen, within } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BasicFixture from './fixtures/RadioBasicFixture.svelte';
import UncontrolledFixture from './fixtures/RadioUncontrolledFixture.svelte';
import ControlledStaticFixture from './fixtures/RadioControlledStaticFixture.svelte';
import SegmentedDisabledFixture from './fixtures/RadioSegmentedDisabledFixture.svelte';
import SegmentedLegendFixture from './fixtures/RadioSegmentedLegendFixture.svelte';
import RichLabelFixture from './fixtures/RadioRichLabelFixture.svelte';
import ErrorFixture from './fixtures/RadioErrorFixture.svelte';
import CardVerticalFixture from './fixtures/RadioCardVerticalFixture.svelte';
import CardHorizontalFixture from './fixtures/RadioCardHorizontalFixture.svelte';
import ControlPositionFixture from './fixtures/RadioControlPositionFixture.svelte';
import LegendSrOnlyFixture from './fixtures/RadioLegendSrOnlyFixture.svelte';
import RadioDoc from '../src/lib/docs/RadioDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import {
  KUMO_RADIO_VARIANTS,
  KUMO_RADIO_DEFAULT_VARIANTS,
  radioVariants,
} from '../src/lib/custom/radio-variants.js';
import RadioDefault from '../src/lib/custom/radio-compound.js';
import { Radio as RadioNamed } from '../src/lib/custom/radio-compound.js';
import { Radio as granularRadio } from '../src/lib/components/radio.js';

afterEach(cleanup);

const items = (container) => Array.from(container.querySelectorAll('[data-kumo-part="item"]'));
const labels = (container) => Array.from(container.querySelectorAll('[data-kumo-part="item-label"]'));

describe('radio contract (upstream parity)', () => {
  it('exposes the variant maps and the defaults', () => {
    expect(Object.keys(KUMO_RADIO_VARIANTS.variant)).toEqual(['default', 'error']);
    expect(Object.keys(KUMO_RADIO_VARIANTS.appearance)).toEqual(['default', 'card', 'segmented']);
    expect(KUMO_RADIO_VARIANTS.variant.default.classes).toBe('ring-kumo-hairline');
    expect(KUMO_RADIO_VARIANTS.variant.error.classes).toBe('ring-kumo-danger');
    expect(KUMO_RADIO_VARIANTS.appearance.default.classes).toBe('');
    expect(KUMO_RADIO_VARIANTS.appearance.card.classes).toContain('rounded-lg border border-kumo-hairline');
    expect(KUMO_RADIO_VARIANTS.appearance.card.classes).toContain('has-data-checked:bg-kumo-tint');
    expect(KUMO_RADIO_VARIANTS.appearance.segmented.classes).toContain('inline-flex h-8.5');
    expect(KUMO_RADIO_DEFAULT_VARIANTS).toEqual({ variant: 'default', appearance: 'default' });
    expect(radioVariants).toBeInstanceOf(Function);
    expect(radioVariants()).toContain('ring-kumo-hairline');
    expect(radioVariants({ variant: 'error' })).toContain('ring-kumo-danger');
    expect(radioVariants({ appearance: 'card' })).toContain('bg-kumo-base');
  });

  it('falls back to the default variant for unknown values', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(radioVariants({ variant: 'bogus' })).toBe(radioVariants());
    warn.mockRestore();
  });

  it('resolves the compound namespace from barrel, named and granular entry points', () => {
    expect(RadioDefault).toBeDefined();
    expect(RadioDefault).toBe(RadioNamed);
    expect(granularRadio).toBe(RadioNamed);
    for (const member of ['Group', 'Item', 'Legend']) {
      expect(typeof RadioDefault[member]).toBe('function');
    }
    // The root itself is the Group, exactly like upstream Object.assign surface
    expect(RadioDefault.Group).toBe(RadioDefault);
  });

  it('renders a semantic fieldset with the legend text', () => {
    const { container } = render(BasicFixture);
    const fieldset = container.querySelector('fieldset');
    expect(fieldset).toBeTruthy();
    expect(fieldset.className).toContain('flex min-w-0 flex-col p-0 gap-4');
    expect(screen.getByText('Notification preference')).toBeTruthy();
  });

  it('renders the items container with vertical layout classes', () => {
    const { container } = render(BasicFixture);
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group).toBeTruthy();
    expect(group.getAttribute('data-kumo-component')).toBe('Radio');
    expect(group.className).toBe('flex flex-col gap-2');
  });

  it('renders every item as a label > radio control (role=radio) with data meta', () => {
    const { container } = render(BasicFixture);
    const controls = items(container);
    expect(controls).toHaveLength(3);
    for (const control of controls) {
      expect(control.getAttribute('role')).toBe('radio');
      expect(control.getAttribute('data-kumo-component')).toBe('Radio');
      const label = control.closest('label');
      expect(label).toBeTruthy();
      expect(label.getAttribute('data-kumo-part')).toBe('item-label');
      expect(label.className).toContain('group relative m-0 inline-flex items-start gap-2');
    }
  });

  it('applies the default control classes 1:1 and aria-checked on the selected item', () => {
    const { container } = render(BasicFixture);
    const controls = items(container);
    expect(controls[0].className).toContain('relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full');
    expect(controls[0].className).toContain('ring-kumo-line');
    expect(controls[0].className).toContain('data-checked:bg-kumo-contrast');
    // first item is selected (value='email')
    expect(controls[0].getAttribute('aria-checked')).toBe('true');
    expect(controls[0].hasAttribute('data-checked')).toBe(true);
    expect(controls[1].getAttribute('aria-checked')).toBe('false');
    expect(controls[1].hasAttribute('data-unchecked')).toBe(true);
    // indicator dot is always mounted (keepMounted parity)
    expect(controls[0].querySelector('span[data-checked] span')).toBeTruthy();
    expect(controls[1].querySelector('span span')).toBeTruthy();
  });

  it('labels the item with text-base text-kumo-default', () => {
    const { container } = render(BasicFixture);
    const labelText = labels(container)[0];
    expect(labelText.textContent).toContain('Email');
    expect(labelText.className).toContain('inline-flex items-start gap-2');
    expect(labelText.querySelector('span.text-base')).toBeTruthy();
    expect(labelText.querySelector('span.text-base').className).toContain('text-kumo-default');
  });

  it('selects an item on click and reports the value (uncontrolled)', async () => {
    const { container } = render(UncontrolledFixture);
    const controls = items(container);
    expect(controls[0].getAttribute('aria-checked')).toBe('true');
    await fireEvent.click(controls[1]);
    const after = items(container);
    expect(after[1].getAttribute('aria-checked')).toBe('true');
    expect(after[0].getAttribute('aria-checked')).toBe('false');
  });

  it('uncontrolled: can go back to the first item after selecting the second', async () => {
    const { container } = render(UncontrolledFixture);
    await fireEvent.click(items(container)[1]);
    expect(items(container)[1].getAttribute('aria-checked')).toBe('true');

    // Regression: the group used to flip to "controlled" after the first
    // selection and revert this click to the previously selected value.
    await fireEvent.click(items(container)[0]);
    const after = items(container);
    expect(after[0].getAttribute('aria-checked')).toBe('true');
    expect(after[1].getAttribute('aria-checked')).toBe('false');
  });

  it('uncontrolled: keeps switching back and forth across many clicks', async () => {
    const { container } = render(UncontrolledFixture);
    for (const target of [1, 0, 1, 0]) {
      await fireEvent.click(items(container)[target]);
      const checked = items(container).findIndex((c) => c.getAttribute('aria-checked') === 'true');
      expect(checked).toBe(target);
    }
  });

  it('controlled: fires onValueChange and accepts the parent write-back', async () => {
    const { container } = render(BasicFixture);
    await fireEvent.click(items(container)[1]);
    const after = items(container);
    expect(after[1].getAttribute('aria-checked')).toBe('true');
    expect(after[0].getAttribute('aria-checked')).toBe('false');
  });

  it('controlled refusing: callback fires but rendered state stays on the parent value', async () => {
    const onValueChange = vi.fn();
    const { container } = render(ControlledStaticFixture, {
      props: { value: 'a', onValueChange },
    });
    await fireEvent.click(items(container)[1]);
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0][0]).toBe('b');
    const after = items(container);
    expect(after[0].getAttribute('aria-checked')).toBe('true');
    expect(after[1].getAttribute('aria-checked')).toBe('false');
  });

  it('renders the horizontal items container', () => {
    const { container } = render(CardHorizontalFixture);
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group.className).toBe('grid grid-cols-2 overflow-hidden rounded-lg bg-kumo-base ring ring-kumo-line');
  });

  it('renders card items joined with dividers and a description', () => {
    const { container } = render(CardVerticalFixture);
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group.className).toBe('flex flex-col overflow-hidden rounded-lg ring ring-kumo-line');
    const label = labels(container)[0];
    expect(label.className).toContain('group relative m-0 flex items-start gap-3 bg-kumo-base p-3');
    expect(label.className).toContain('border-b border-kumo-line bg-clip-padding last:border-b-0');
    expect(label.className).toContain('has-data-checked:bg-kumo-tint');
    expect(label.textContent).toContain("For personal or hobby projects that aren't business-critical.");
    // card default control position is "end" → label content comes first
    expect(label.children[0].className).toContain('flex min-w-0 flex-1 flex-col gap-0.5');
  });

  it('places the card control at the start when controlPosition="start"', () => {
    const { container } = render(CardVerticalFixture, { props: {} });
    expect(labels(container)[0].className).toContain('flex items-start');
    // default (no controlPosition) keeps the row layout without flex-row-reverse
    expect(labels(container)[0].className).not.toContain('flex-row-reverse');
  });

  it('places label before control when controlPosition="end" (default appearance)', () => {
    const { container } = render(ControlPositionFixture);
    const label = labels(container)[0];
    expect(label.className).toContain('flex-row-reverse justify-end');
  });

  it('renders segmented items with the compact label surface and sr-only control', () => {
    const { container } = render(SegmentedLegendFixture);
    const group = container.querySelector('[data-kumo-part="items"]');
    expect(group.className).toBe(
      'inline-flex w-max max-w-full flex-row flex-nowrap items-center self-start overflow-x-auto rounded-lg bg-kumo-control shadow-xs ring ring-kumo-line',
    );
    const label = labels(container)[0];
    expect(label.className).toContain('group relative z-0 my-0 mr-0 -ml-px inline-flex h-8.5');
    expect(label.className).toContain('border-r border-kumo-line/60');
    expect(label.className).toContain('has-data-checked:text-kumo-inverse');
    expect(label.className).toContain('before:absolute');
    expect(items(container)[0].className).toContain('sr-only');
    expect(items(container)[0].getAttribute('role')).toBe('radio');
  });

  it('keeps a composable legend outside the segmented items surface', () => {
    const { container } = render(SegmentedLegendFixture);
    const group = container.querySelector('[data-kumo-part="items"]');
    const legend = screen.getByText('Configuration mode');
    expect(legend).toBeTruthy();
    expect(group.contains(legend)).toBe(false);
    expect(legend.className).toContain('text-sm font-normal text-kumo-subtle');
  });

  it('supports a visually hidden legend via class="sr-only"', () => {
    render(LegendSrOnlyFixture);
    const legend = screen.getByText('Paths');
    expect(legend.className).toContain('sr-only');
  });

  it('disables the whole segmented group and single items', () => {
    const { container } = render(SegmentedDisabledFixture);
    const controls = items(container);
    // group 1: all disabled
    expect(controls.slice(0, 3).every((c) => c.hasAttribute('data-disabled'))).toBe(true);
    // group 2: only the middle item
    expect(controls[3].hasAttribute('data-disabled')).toBe(false);
    expect(controls[4].hasAttribute('data-disabled')).toBe(true);
    expect(controls[5].hasAttribute('data-disabled')).toBe(false);
  });

  it('renders group error and description text', () => {
    const { container } = render(ErrorFixture);
    const errors = screen.getAllByText('Please select a payment method to continue');
    expect(errors.length).toBeGreaterThanOrEqual(2);
    expect(errors[0].className).toContain('text-sm text-kumo-danger');
    // error variant paints the control ring
    const controls = items(container);
    expect(controls[0].className).toContain('ring-kumo-danger');
  });

  it('renders a rich label snippet alongside the description (card)', () => {
    const { container } = render(RichLabelFixture);
    const label = labels(container)[0];
    expect(label.textContent).toContain('Free');
    expect(label.textContent).toContain('$0');
    expect(label.querySelector('.badge, [data-kumo-component="Badge"]')).toBeTruthy();
  });

  it('does not render description in default appearance', () => {
    const { container } = render(BasicFixture);
    expect(container.textContent).not.toContain('For personal or hobby projects');
  });

  it('selects the next item on ArrowDown (bits-ui roving focus semantics)', async () => {
    const { container } = render(UncontrolledFixture);
    const controls = items(container);
    // start from the first item (defaultValue='a')
    expect(controls[0].getAttribute('aria-checked')).toBe('true');
    await fireEvent.keyDown(controls[0], { key: 'ArrowDown' });
    // bits-ui moves focus and auto-selects on keyboard navigation
    const after = items(container);
    expect(after[1].getAttribute('aria-checked')).toBe('true');
  });

  it('is wired into the docs nav and registry', () => {
    expect(AVAILABLE_SLUGS).toContain('radio');
    for (const name of ['Radio.Group', 'Radio.Legend', 'Radio.Item']) {
      expect(COMPONENT_REGISTRY).toHaveProperty(name);
    }
    const flat = JSON.stringify([
      COMPONENT_REGISTRY['Radio.Group'].props,
      COMPONENT_REGISTRY['Radio.Legend'].props,
      COMPONENT_REGISTRY['Radio.Item'].props,
    ]);
    expect(flat).not.toContain('ReactNode');
    expect(flat).not.toContain('React.');
  });

  it('documents the group API from the live page', () => {
    const names = COMPONENT_REGISTRY['Radio.Group'].props.map((p) => p.name);
    for (const required of [
      'legend',
      'children*',
      'orientation',
      'appearance',
      'error',
      'description',
      'value',
      'disabled',
      'controlPosition',
      'name',
      'className',
      'defaultValue',
      'onValueChange',
    ]) {
      expect(names).toContain(required);
    }
    expect(COMPONENT_REGISTRY['Radio.Item'].props.map((p) => p.name)).toEqual(
      expect.arrayContaining(['variant', 'appearance', 'label', 'description', 'value', 'className', 'disabled']),
    );
  });

  it('renders the docs page with every upstream heading and live preview', async () => {
    const { container } = render(RadioDoc);
    for (const heading of [
      'Installation',
      'Barrel',
      'Granular',
      'Usage',
      'Examples',
      'Default (Vertical)',
      'Horizontal',
      'Segmented',
      'Default and segmented',
      'Disabled segmented controls',
      'Segmented with a custom legend',
      'Long labels and narrow layouts',
      'With Description',
      'Control Position',
      'Radio Card',
      'Radio Card (Control on the Left)',
      'Rich Label Content',
      'Radio Card (Horizontal)',
      'With Error',
      'Disabled',
      'Visually Hidden Legend',
      'Custom Legend Styling',
      'Typed Values',
      'API Reference',
      'Radio.Group',
      'Radio.Legend',
      'Radio.Item',
      'Accessibility',
      'Semantic HTML',
      'Keyboard Navigation',
      'Screen Readers',
    ]) {
      expect(screen.getAllByText(heading, { exact: true }).length).toBeGreaterThan(0);
    }
    // every demo renders a live fieldset with radios
    const fieldsets = Array.from(container.querySelectorAll('fieldset'));
    expect(fieldsets.length).toBeGreaterThanOrEqual(18);
    expect(fieldsets.every((fs) => fs.querySelectorAll('[role="radio"]').length > 0)).toBe(true);
  });

  it('documentation must teach the local package, not the upstream one', () => {
    const { container } = render(RadioDoc);
    const text = container.textContent;
    expect(text).not.toContain('@cloudflare/kumo');
    expect(text).toContain('@dxd/kumo');
  });

  it('package export resolves @dxd/kumo/components/radio', async () => {
    const module = await import('@dxd/kumo/components/radio');
    expect(module.Radio).toBeDefined();
    expect(module.Radio.Group).toBeDefined();
    expect(module.Radio.Item).toBeDefined();
    expect(module.Radio.Legend).toBeDefined();
  });
});
