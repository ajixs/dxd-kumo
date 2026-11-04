import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach, vi } from 'vitest';
import CollapsibleCompoundFixture from './fixtures/CollapsibleCompoundFixture.svelte';
import CollapsibleCompoundGranularFixture from './fixtures/CollapsibleCompoundGranularFixture.svelte';

afterEach(cleanup);

const tick = () => new Promise((r) => setTimeout(r, 60));

/**
 * The compound (namespace) API has to be importable from both documented entry
 * points and render as `<Collapsible.Root|Trigger|Panel|DefaultTrigger|DefaultPanel>`.
 * The fixtures are compiled by the Svelte compiler in this suite, so these tests
 * also prove the member-component syntax compiles against the real exports.
 */
describe('Collapsible compound export (barrel)', () => {
  it('exposes the compound namespace on the root component', async () => {
    const { Collapsible } = await import('@dxd/kumo');

    for (const part of ['Root', 'Trigger', 'Panel', 'DefaultTrigger', 'DefaultPanel']) {
      expect(typeof Collapsible[part], `Collapsible.${part} missing`).toBe('function');
    }
  });

  it('renders compound parts with ARIA disclosure semantics', async () => {
    const { container } = render(CollapsibleCompoundFixture, {});
    await tick();

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('aria-controls');

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toHaveAttribute('data-state', 'closed');
    expect(panel).toHaveAttribute('hidden');
  });

  it('toggles on click through the compound trigger', async () => {
    const { container } = render(CollapsibleCompoundFixture, {});
    await tick();

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toHaveAttribute('data-state', 'open');
    expect(panel?.id).toBe(trigger.getAttribute('aria-controls'));
    expect(panel?.textContent).toContain('Compound panel content');
  });
});

describe('Collapsible compound export (granular entry point)', () => {
  it('exposes the compound namespace on the granular root component', async () => {
    const { Collapsible } = await import('@dxd/kumo/components/collapsible');

    for (const part of ['Root', 'Trigger', 'Panel', 'DefaultTrigger', 'DefaultPanel']) {
      expect(typeof Collapsible[part], `Collapsible.${part} missing`).toBe('function');
    }
  });

  it('renders Collapsible.Trigger render snippet + Collapsible.Panel and toggles', async () => {
    const { container } = render(CollapsibleCompoundGranularFixture, {});
    await tick();

    const trigger = container.querySelector('[data-testid="compound-custom-trigger"]');
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('type', 'button');

    // keepMounted keeps the panel in the DOM while closed.
    const panel = container.querySelector('[data-kumo-part="panel"]');
    expect(panel).toHaveAttribute('data-state', 'closed');
    expect(panel?.textContent).toContain('Compound custom panel content');

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(container.querySelector('[data-kumo-part="panel"]')).toHaveAttribute(
      'data-state',
      'open'
    );
  });
});

describe('Collapsible bindable open', () => {
  it('writes click-driven state back to the parent binding', async () => {
    const onStateChange = vi.fn();
    const { container } = render(CollapsibleCompoundFixture, {
      open: false,
      onStateChange,
    });
    await tick();
    onStateChange.mockClear();

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(onStateChange).toHaveBeenCalled();
    expect(onStateChange.mock.calls.at(-1)[0]).toBe(true);
  });

  it('follows an external parent update to the bound value', async () => {
    const { container, rerender } = render(CollapsibleCompoundFixture, { open: false });
    await tick();

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await rerender({ open: true });
    await tick();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await rerender({ open: false });
    await tick();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
