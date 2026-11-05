import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import PopoverCompoundFixture from './fixtures/PopoverCompoundFixture.svelte';
import PopoverGranularFixture from './fixtures/PopoverGranularFixture.svelte';
import PopoverDoc from '../src/lib/docs/PopoverDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import { popoverVariants, KUMO_POPOVER_VARIANTS, KUMO_POPOVER_DEFAULT_VARIANTS } from '../src/lib/custom/popover-variants.js';
import barrelPopover, { popoverVariants as barrelVariants } from '../src/lib/custom/popover-compound.js';
import { Popover as granularPopover, popoverVariants as granularVariants } from '../src/lib/components/popover.js';

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
afterEach(cleanup);

const popoverParts = [
  'Root',
  'Trigger',
  'Portal',
  'Backdrop',
  'Content',
  'Title',
  'Description',
  'Close',
  'Arrow',
];

describe('popover contract (upstream parity)', () => {
  it('exposes every documented namespace member from root and granular paths', async () => {
    for (const [path, ns] of [
      ['@dxd/kumo', barrelPopover],
      ['@dxd/kumo/components/popover', granularPopover],
    ]) {
      for (const part of popoverParts) {
        expect(ns[part], `${path} Popover.${part}`).toBeDefined();
      }
    }
  });

  it('exposes the side variants and the default side', () => {
    expect(Object.keys(KUMO_POPOVER_VARIANTS.side)).toEqual(['top', 'bottom', 'left', 'right']);
    expect(KUMO_POPOVER_DEFAULT_VARIANTS.side).toBe('bottom');
    expect(popoverVariants).toBeInstanceOf(Function);
    expect(barrelVariants).toBeInstanceOf(Function);
    expect(granularVariants).toBeInstanceOf(Function);
  });

  it('popoverVariants() returns the popup base classes + the side variant', () => {
    expect(popoverVariants()).toContain('rounded-lg');
    expect(popoverVariants()).toContain('bg-kumo-base');
    for (const side of ['top', 'bottom', 'left', 'right']) {
      expect(popoverVariants({ side })).toContain('rounded-lg');
    }
  });

  it('unknown side does not throw', () => {
    expect(() => popoverVariants({ side: 'nope' })).not.toThrow();
  });
});

describe('popover rendering', () => {
  it('compiles and renders the compound API from both import paths', async () => {
    const root = render(PopoverCompoundFixture);
    const granular = render(PopoverGranularFixture);
    await settle();

    expect(root.container.querySelector('[data-testid="popover-trigger"]')).toBeInTheDocument();
    expect(granular.container.querySelector('[data-testid="granular-trigger"]')).toBeInTheDocument();
  });

  it('opens from its trigger and exposes the primitive state attributes', async () => {
    const { container } = render(PopoverCompoundFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="popover-trigger"]');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    // Content is not rendered while closed; opening mounts it to body.
    expect(document.querySelector('[data-testid="popover-content"]')).toBeNull();

    await fireEvent.click(trigger);
    await settle();

    const content = document.querySelector('[data-testid="popover-content"]');
    expect(content).toBeInTheDocument();
    expect(content).toHaveAttribute('data-state', 'open');
    expect(content).toHaveClass('caller-content');
  });

  it('opens with Enter and closes with Escape', async () => {
    const { container } = render(PopoverCompoundFixture);
    const trigger = container.querySelector('[data-testid="popover-trigger"]');
    await fireEvent.keyDown(trigger, { key: 'Enter' });
    await settle();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const content = document.querySelector('[data-testid="popover-content"]');
    expect(content).toHaveAttribute('data-state', 'open');

    // Escape dismisses the popover.
    await fireEvent.keyDown(document.documentElement, { key: 'Escape' });
    await settle();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.querySelector('[data-testid="popover-content"]')).toBeNull();
  });

  it('closes on the close button', async () => {
    const { container } = render(PopoverCompoundFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="popover-trigger"]');
    await fireEvent.click(trigger);
    await settle();

    const close = document.querySelector('[data-testid="popover-close"]');
    expect(close).toBeInTheDocument();
    await fireEvent.click(close);
    await settle();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.querySelector('[data-testid="popover-content"]')).toBeNull();
  });

  it('renders the title, description and close parts as semantics', async () => {
    const { container } = render(PopoverCompoundFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="popover-trigger"]');
    await fireEvent.click(trigger);
    await settle();

    const title = document.querySelector('[data-testid="popover-title"]');
    expect(title).toBeInTheDocument();
    expect(title.tagName).toBe('H2');
    const description = document.querySelector('[data-testid="popover-description"]');
    expect(description).toBeInTheDocument();
    expect(description.tagName).toBe('P');
    const close = document.querySelector('[data-testid="popover-close"]');
    expect(close.tagName).toBe('BUTTON');
  });

  it('caller classes are applied on the popup surface', async () => {
    const { container } = render(PopoverGranularFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="granular-trigger"]');
    await fireEvent.click(trigger);
    await settle();
    const content = document.querySelector('[data-testid="granular-content"]');
    expect(content).toHaveClass('caller-content');
    expect(content).toHaveAttribute('data-state', 'open');
  });

  it('controls the open state from the parent', async () => {
    const { container } = render(PopoverCompoundFixture);
    await settle();
    expect(container.querySelector('[data-testid="popover-open"]').textContent).toBe('false');
    const trigger = container.querySelector('[data-testid="popover-trigger"]');
    await fireEvent.click(trigger);
    await settle();
    expect(container.querySelector('[data-testid="popover-open"]').textContent).toBe('true');
  });

  it('renders the popover page from the docs', async () => {
    const { container } = render(PopoverDoc);
    await settle();
    expect(container.querySelector('h1').textContent).toBe('Popover');
  });

  it('has the registry entry for the popover and every keyword is present', () => {
    expect(COMPONENT_REGISTRY.Popover).toBeDefined();
    const entries = COMPONENT_REGISTRY.Popover.props;
    const names = entries.map((p) => p.name);
    for (const k of ['side', 'align', 'sideOffset', 'alignOffset', 'strategy', 'anchor', 'container', 'children', 'class']) {
      expect(names).toContain(k);
    }
  });

  it('is advertised in the nav data', () => {
    expect(AVAILABLE_SLUGS).toContain('popover');
  });
});
