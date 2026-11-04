import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach, vi } from 'vitest';
import CollapsibleFixture from './fixtures/CollapsibleFixture.svelte';

afterEach(cleanup);

const tick = () => new Promise((r) => setTimeout(r, 60));

/**
 * Caller event handlers passed through rest props must be composed with the
 * bits-ui primitive handlers: both run exactly once per interaction, and the
 * primitive accessibility contract (aria-expanded, data-state, type) still wins.
 */
describe('Collapsible handler composition', () => {
  it('runs the raw trigger caller handler exactly once per click, together with the primitive', async () => {
    const onTriggerClick = vi.fn();
    const { container } = render(CollapsibleFixture, {
      mode: 'compose-raw',
      onTriggerClick,
    });
    await tick();

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    trigger.click();
    await tick();

    expect(onTriggerClick).toHaveBeenCalledTimes(1);
    expect(onTriggerClick).toHaveBeenCalledWith('raw');
    // The primitive handler still ran: state flipped exactly once.
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('type', 'button');

    trigger.click();
    await tick();
    expect(onTriggerClick).toHaveBeenCalledTimes(2);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('runs the default trigger caller handler exactly once per click, together with the primitive', async () => {
    const onTriggerClick = vi.fn();
    const { container } = render(CollapsibleFixture, {
      mode: 'compose-default',
      onTriggerClick,
    });
    await tick();

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    trigger.click();
    await tick();

    expect(onTriggerClick).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('type', 'button');
  });

  it('runs the custom render trigger caller handler exactly once per click', async () => {
    const onTriggerClick = vi.fn();
    const { container } = render(CollapsibleFixture, {
      mode: 'compose-render',
      onTriggerClick,
    });
    await tick();

    const trigger = container.querySelector('[data-testid="composed-trigger"]');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    trigger.click();
    await tick();

    expect(onTriggerClick).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('type', 'button');
  });

  it('keeps primitive accessibility props even when the caller passes conflicting ones', async () => {
    const { container } = render(CollapsibleFixture, { mode: 'conflict' });
    await tick();

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('data-state')).toBe('closed');
    expect(trigger.getAttribute('type')).toBe('button');
    // Benign caller attributes are forwarded untouched.
    expect(trigger.getAttribute('data-caller')).toBe('yes');
  });
});
