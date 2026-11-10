import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SwitchBasicFixture from './fixtures/SwitchBasicFixture.svelte';
import SwitchGroupFixture from './fixtures/SwitchGroupFixture.svelte';
import SwitchVariantsFixture from './fixtures/SwitchVariantsFixture.svelte';
import SwitchDoc from '../src/lib/docs/SwitchDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import {
  switchVariants,
  KUMO_SWITCH_VARIANTS,
  KUMO_SWITCH_DEFAULT_VARIANTS,
} from '../src/lib/custom/switch-variants.js';
import compoundSwitch from '../src/lib/custom/switch-compound.js';
import { Switch as granularSwitch } from '../src/lib/components/switch.js';
import { Switch as barrelSwitch } from '../src/lib/custom/index.js';

const settle = () => new Promise((resolve) => setTimeout(resolve, 60));
afterEach(cleanup);

describe('switch contract (upstream parity)', () => {
  it('exposes the variant maps and the defaults', () => {
    expect(KUMO_SWITCH_VARIANTS.size.sm).toBeDefined();
    expect(KUMO_SWITCH_VARIANTS.size.base).toBeDefined();
    expect(KUMO_SWITCH_VARIANTS.size.lg).toBeDefined();
    expect(KUMO_SWITCH_VARIANTS.variant.default).toBeDefined();
    expect(KUMO_SWITCH_VARIANTS.variant.neutral).toBeDefined();
    expect(KUMO_SWITCH_DEFAULT_VARIANTS).toEqual({ size: 'base', variant: 'default' });
    expect(switchVariants).toBeInstanceOf(Function);
  });

  it('switchVariants() returns 1:1 upstream size classes', () => {
    expect(switchVariants({ size: 'sm', variant: 'default' })).toBe('h-5.5 w-8.5');
    expect(switchVariants({ size: 'base', variant: 'default' })).toBe('h-6.5 w-10.5');
    expect(switchVariants({ size: 'lg', variant: 'default' })).toBe('h-7.5 w-12.5');
    // variant classes are empty — colors follow the checked state
    expect(switchVariants({ size: 'base', variant: 'neutral' })).toBe('h-6.5 w-10.5');
    expect(switchVariants()).toBe('h-6.5 w-10.5');
  });

  it('exposes the compound parts through every entry point', () => {
    for (const sw of [compoundSwitch, granularSwitch, barrelSwitch]) {
      expect(sw).toBeDefined();
      expect(sw.Item).toBeDefined();
      expect(sw.Group).toBeDefined();
      expect(sw.Legend).toBeDefined();
    }
  });

  it('renders a labelled switch with the role switch and aria-checked', async () => {
    const { container } = render(SwitchBasicFixture);
    await settle();
    const control = container.querySelector('[role="switch"]');
    expect(control).not.toBeNull();
    expect(control.getAttribute('aria-checked')).toBe('false');
    expect(control.getAttribute('aria-label')).toBe('Enable notifications');
    expect(control.getAttribute('data-state')).toBe('unchecked');
  });

  it('toggles on click and reports the new state', async () => {
    const onCheckedChange = vi.fn();
    const { container } = render(SwitchBasicFixture, { props: { onCheckedChange } });
    const control = () => container.querySelector('[role="switch"]');
    fireEvent.click(control());
    await settle();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(control().getAttribute('aria-checked')).toBe('true');
    expect(control().getAttribute('data-state')).toBe('checked');
    // toggle back
    fireEvent.click(control());
    await settle();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
    expect(control().getAttribute('aria-checked')).toBe('false');
  });

  it('group renders a fieldset with legend, error and labelled items', async () => {
    const { container } = render(SwitchGroupFixture);
    await settle();
    const fieldset = container.querySelector('fieldset');
    expect(fieldset).not.toBeNull();
    const legend = fieldset.querySelector('legend');
    expect(legend?.textContent.trim()).toBe('Notification settings');
    const error = fieldset.querySelector('p');
    expect(error?.textContent.trim()).toBe('Enable at least one channel');
    const items = container.querySelectorAll('[data-kumo-part="item-label"]');
    expect(items).toHaveLength(3);
    const controls = container.querySelectorAll('[role="switch"]');
    expect(controls).toHaveLength(3);
    // Items get their accessible name from the wrapping <label> (upstream
    // Switch.Item sets no aria-label) — assert the label wraps its control.
    expect(controls[0].closest('label').textContent.trim()).toBe('Email notifications');
  });

  it('group items keep their own checked state when toggled repeatedly', async () => {
    const { container } = render(SwitchGroupFixture);
    const controls = () => container.querySelectorAll('[role="switch"]');
    fireEvent.click(controls()[0]);
    await settle();
    expect(controls()[0].getAttribute('aria-checked')).toBe('true');
    fireEvent.click(controls()[0]);
    await settle();
    expect(controls()[0].getAttribute('aria-checked')).toBe('false');
  });

  it('renders variant/size/disabled/required fixtures with upstream classes', async () => {
    const { container } = render(SwitchVariantsFixture);
    await settle();
    const controls = container.querySelectorAll('[role="switch"]');
    expect(controls.length).toBeGreaterThanOrEqual(6);
    // neutral variant track colour (unchecked)
    const neutral = [...container.querySelectorAll('[role="switch"]')][1];
    expect(neutral.className).toContain('bg-neutral-150');
    // disabled switch is aria-disabled
    const disabled = [...container.querySelectorAll('[role="switch"]')].find((c) =>
      c.hasAttribute('disabled'),
    );
    expect(disabled).toBeTruthy();
    // disabled group items stay inert
    fireEvent.click(disabled);
    await settle();
    expect(disabled.getAttribute('aria-checked')).toBe('false');
  });

  it('keyboard space toggles the switch', async () => {
    const { container } = render(SwitchBasicFixture);
    const control = container.querySelector('[role="switch"]');
    control.focus();
    const ev = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    control.dispatchEvent(ev);
    await settle();
    expect(control.getAttribute('aria-checked')).toBe('true');
  });

  it('renders every doc section with a live preview and matching headings', async () => {
    const { container } = render(SwitchDoc);
    await settle();
    const headings = Array.from(container.querySelectorAll('h2, h3, h4')).map((h) =>
      h.textContent.trim(),
    );
    for (const h of [
      'Installation',
      'Usage',
      'Examples',
      'Off State',
      'On State',
      'Disabled',
      'Variants',
      'Neutral Variant',
      'Neutral States',
      'Sizes',
      'Custom ID',
      'Switch Group',
      'Visually Hidden Legend',
      'Custom Legend Styling',
      'API Reference',
      'Switch',
      'Switch.Group',
      'Switch.Legend',
      'Switch.Item',
    ]) {
      expect(headings, `missing heading: ${h}`).toContain(h);
    }
    const liveControls = container.querySelectorAll('[role="switch"]');
    expect(liveControls.length).toBeGreaterThan(15);
  });

  it('registry exposes upstream props in Svelte terms', () => {
    for (const key of ['Switch', 'Switch.Group', 'Switch.Legend', 'Switch.Item']) {
      const entry = COMPONENT_REGISTRY[key];
      expect(entry, `missing registry entry: ${key}`).toBeDefined();
      expect(entry.props.length).toBeGreaterThan(0);
      expect(JSON.stringify(entry.props)).not.toContain('ReactNode');
    }
    const names = COMPONENT_REGISTRY.Switch.props.map((p) => p.name);
    for (const p of ['label', 'checked', 'onCheckedChange', 'variant', 'size', 'disabled']) {
      expect(names, `missing prop: ${p}`).toContain(p);
    }
  });

  it('advertises the switch slug in nav data', () => {
    expect(AVAILABLE_SLUGS).toContain('switch');
  });
});
