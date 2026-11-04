import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import CollapsibleFixture from './fixtures/CollapsibleFixture.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

afterEach(cleanup);

const tick = () => new Promise((r) => setTimeout(r, 60));

describe('Collapsible disclosure behaviour', () => {
  it('starts closed and exposes collapsed disclosure semantics', () => {
    const { container } = render(CollapsibleFixture, {});

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('aria-controls');
    // A closed panel stays in the DOM but is hidden from layout and a11y.
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toHaveAttribute('data-state', 'closed');
    expect(panel).toHaveAttribute('hidden');
  });

  it('opens on trigger click and reports state through aria', async () => {
    const { container } = render(CollapsibleFixture, {});
    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveAttribute('data-state', 'open');
    expect(panel?.textContent).toContain('Panel content');
    // aria-controls must point at the rendered panel.
    expect(panel?.id).toBe(trigger.getAttribute('aria-controls'));
  });

  it('renders the pre-styled trigger with a caret icon', () => {
    const { container } = render(CollapsibleFixture, {});
    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');

    expect(trigger?.textContent).toContain('Show details');
    expect(trigger?.querySelector('svg')).toBeInTheDocument();
    expect(trigger).toHaveClass('font-medium');
  });

  it('gives the default panel a left border accent', async () => {
    const { container } = render(CollapsibleFixture, { defaultOpen: true });
    await tick();

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel?.querySelector('.border-l-2')).toBeInTheDocument();
    expect(panel?.querySelector('.border-kumo-fill')).toBeInTheDocument();
  });

  it('honours defaultOpen for the uncontrolled case', async () => {
    const { container } = render(CollapsibleFixture, { defaultOpen: true });
    await tick();

    expect(container.querySelector('[data-kumo-part="default-trigger"]')).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('stays in sync when the parent owns the open state', async () => {
    const { container, rerender } = render(CollapsibleFixture, { open: false });
    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await rerender({ open: true });
    await tick();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('does not open while disabled', async () => {
    const { container } = render(CollapsibleFixture, { disabled: true });
    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('data-disabled');
  });

  it('keeps the panel mounted when forceMount is set', () => {
    const { container } = render(CollapsibleFixture, { forceMount: true });

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveAttribute('data-state', 'closed');
    // Force-mounted panels collapse through the height variable, not `hidden`.
    expect(panel.className).toContain('--bits-collapsible-content-height');
  });
});

describe('Collapsible raw parts', () => {
  it('renders the unstyled trigger and panel through the same semantics', async () => {
    const { container } = render(CollapsibleFixture, { mode: 'raw' });

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(container.querySelector('[data-kumo-part="panel"]')?.textContent).toContain(
      'Raw panel content'
    );
  });
});

describe('Collapsible Svelte-native surface', () => {
  it('documents class/Snippet props instead of React naming', () => {
    for (const name of [
      'Collapsible',
      'CollapsibleTrigger',
      'CollapsibleContent',
      'CollapsibleDefaultTrigger',
      'CollapsibleDefaultPanel',
    ]) {
      const entry = COMPONENT_REGISTRY[name];
      expect(entry, `missing registry entry for ${name}`).toBeDefined();
      const propNames = entry.props.map((p) => p.name);
      const types = entry.props.map((p) => p.type).join(' ');
      expect(types, `${name} still documents ReactNode`).not.toContain('ReactNode');
      expect(propNames, `${name} still documents className`).not.toContain('className');
      expect(propNames, `${name} missing class prop`).toContain('class');
    }
  });

  it('exports every part from the granular entry point', async () => {
    const mod = await import('@dxd/kumo/components/collapsible');

    for (const name of [
      'Collapsible',
      'CollapsibleTrigger',
      'CollapsibleContent',
      'CollapsibleDefaultTrigger',
      'CollapsibleDefaultPanel',
    ]) {
      expect(mod[name], `${name} not exported`).toBeDefined();
    }
    expect(mod.KUMO_COLLAPSIBLE_VARIANTS).toBeDefined();
    expect(mod.KUMO_COLLAPSIBLE_DEFAULT_VARIANTS).toBeDefined();
  });
});
