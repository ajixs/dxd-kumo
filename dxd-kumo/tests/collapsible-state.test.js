import { render, cleanup } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CollapsibleStateFixture from './fixtures/CollapsibleStateFixture.svelte';

afterEach(cleanup);
const settle = () => new Promise((resolve) => setTimeout(resolve, 60));

describe('Collapsible state ownership', () => {
  it('does not mutate an explicitly controlled value before its parent updates it', async () => {
    const onOpenChange = vi.fn();
    const { container } = render(CollapsibleStateFixture, {
      mode: 'controlled',
      onOpenChange,
    });
    const trigger = container.querySelector('button');

    trigger.click();
    await settle();

    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('writes the first toggle through a binding initialized as undefined', async () => {
    const onBoundChange = vi.fn();
    const { container } = render(CollapsibleStateFixture, {
      mode: 'bound-undefined',
      onBoundChange,
    });
    await settle();
    onBoundChange.mockClear();

    container.querySelector('button').click();
    await settle();

    expect(onBoundChange).toHaveBeenLastCalledWith(true);
  });
});

describe('Collapsible event cancellation', () => {
  it('does not run the primitive toggle after the caller prevents the event', async () => {
    const { container } = render(CollapsibleStateFixture, { mode: 'prevent' });
    const trigger = container.querySelector('button');

    trigger.click();
    await settle();

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
