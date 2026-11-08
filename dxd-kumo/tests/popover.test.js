import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import PopoverCompoundFixture from './fixtures/PopoverCompoundFixture.svelte';
import PopoverGranularFixture from './fixtures/PopoverGranularFixture.svelte';
import PopoverPartsFixture from './fixtures/PopoverPartsFixture.svelte';
import PopoverDoc from '../src/lib/docs/PopoverDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';
import { popoverVariants, popoverContentVariants, KUMO_POPOVER_VARIANTS, KUMO_POPOVER_DEFAULT_VARIANTS } from '../src/lib/custom/popover-variants.js';
import barrelPopover, { popoverVariants as barrelVariants } from '../src/lib/custom/popover-compound.js';
import { Popover as granularPopover, popoverVariants as granularVariants } from '../src/lib/components/popover.js';

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
afterEach(cleanup);

const popoverParts = [
  'Root',
  'Trigger',
  'Portal',
  'Backdrop',
  'Positioner',
  'Popup',
  'Viewport',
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

  it('popup classes are 1:1 with the upstream popupBaseClassName', () => {
    const c = popoverVariants();
    expect(c).toContain('relative flex flex-col rounded-lg bg-kumo-base px-4 py-3 text-sm text-kumo-default');
    expect(c).toContain('shadow-md outline outline-kumo-line kumo-popover-popup');
    expect(c).toContain('origin-[var(--bits-floating-transform-origin)]');
    expect(c).toContain('transition-[transform,scale,opacity] duration-150');
    expect(c).toContain('data-starting-style:scale-90 data-starting-style:opacity-0');
    expect(c).toContain('data-ending-style:scale-90 data-ending-style:opacity-0');
    expect(c).toContain('data-instant:duration-0');
    // don't add classes that don't exist upstream
    expect(c).not.toContain('min-w-');
    expect(c).not.toContain('shadow-lg');
    expect(c).not.toContain('ring');
    expect(c).not.toContain('outline-hidden');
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
    expect(title.tagName).toBe('H3');
    const description = document.querySelector('[data-testid="popover-description"]');
    expect(description).toBeInTheDocument();
    expect(description.tagName).toBe('P');
    const close = document.querySelector('[data-testid="popover-close"]');
    expect(close.tagName).toBe('BUTTON');
  });

  it('renders the 1:1 arrow with the 3-path SVG, centred on the facing edge', async () => {
    const { container } = render(PopoverCompoundFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="popover-trigger"]');
    await fireEvent.click(trigger);
    await settle();

    const popup = document.querySelector('[data-testid="popover-content"]');
    const arrow = document.querySelector('[data-kumo-part="arrow"]');
    expect(arrow).not.toBeNull();
    // anak langsung popup, supaya CSS `[data-side=…] > .kumo-popover-arrow` kena
    expect(arrow.parentElement).toBe(popup);
    expect(arrow).toHaveClass('kumo-popover-arrow');
    // popup must be `relative` so the arrow can stick to the edge
    expect(popup).toHaveClass('relative');
    // the arrow must not carry inline styles from the bits-ui middleware
    // (which hides it on the left/right sides)
    expect(arrow.getAttribute('style')).toBeNull();

    const svg = arrow.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg.querySelectorAll('path').length).toBe(3);
    expect(svg.querySelector('.fill-kumo-base')).not.toBeNull();
    expect(svg.querySelector('.fill-kumo-arrow-edge')).not.toBeNull();
    expect(svg.querySelector('.fill-kumo-arrow-stroke')).not.toBeNull();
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

  it('Trigger tanpa class tidak menambah class default (button polos 1:1 upstream)', () => {
    const { container } = render(PopoverCompoundFixture);
    const trigger = container.querySelector('[data-testid="popover-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger).not.toHaveClass('inline-flex');
    expect(trigger).not.toHaveClass('items-center');
    // only the consumer's classes
    expect(trigger.getAttribute('class').trim()).toBe('caller-trigger');
  });

  it('Popover.Positioner / Popup / Viewport ter-render tanpa error saat komposisi', async () => {
    const { container } = render(PopoverPartsFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="parts-trigger"]');
    expect(trigger).toBeInTheDocument();

    await fireEvent.click(trigger);
    await settle();

    const positioner = document.querySelector('[data-testid="parts-positioner"]');
    expect(positioner).toBeInTheDocument();
    expect(positioner).toHaveAttribute('data-state', 'open');
    expect(positioner).toHaveAttribute('data-side', 'bottom');

    const popup = document.querySelector('[data-testid="parts-popup"]');
    expect(popup).toBeInTheDocument();
    expect(popup).toHaveClass('bg-kumo-base');
    expect(popup).toHaveAttribute('data-kumo-part', 'popup');

    const viewport = document.querySelector('[data-testid="parts-viewport"]');
    expect(viewport).toBeInTheDocument();
    expect(viewport).toHaveClass('overflow-y-auto');
    expect(viewport.parentElement).toBe(popup);

    // arrow + close still work inside the composition
    expect(popup.querySelector('[data-kumo-part="arrow"]')).not.toBeNull();
    await fireEvent.click(document.querySelector('[data-testid="parts-close"]'));
    await settle();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('Popover.Content memakai animasi opacity-only (transition-opacity)', () => {
    const c = popoverContentVariants();
    expect(c).toContain('transition-opacity duration-150');
    expect(c).toContain('data-starting-style:opacity-0');
    expect(c).toContain('data-ending-style:opacity-0');
    expect(c).not.toContain('scale-90');
    // basis popup tetap 1:1
    expect(c).toContain('relative flex flex-col rounded-lg bg-kumo-base px-4 py-3 text-sm text-kumo-default');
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
