import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import CollapsibleDocsSnippetsFixture from './fixtures/CollapsibleDocsSnippetsFixture.svelte';

afterEach(cleanup);

const tick = () => new Promise((r) => setTimeout(r, 60));

/**
 * Every snippet shown in CollapsibleDoc.svelte is compiled and rendered here
 * through a fixture that mirrors it verbatim, so a doc example that drifts away
 * from the real API breaks this suite instead of silently misleading readers.
 */
describe('Collapsible docs snippets compile and work', () => {
  // `accordion` is covered by its own test below: its first item starts open,
  // so a plain click toggles it closed rather than open.
  const modes = ['default', 'basic', 'custom-trigger', 'keep-mounted', 'multiple', 'accordion'];

  it.each(modes)('renders the "%s" snippet and toggles it', async (mode) => {
    const { container } = render(CollapsibleDocsSnippetsFixture, { mode });
    await tick();

    const trigger =
      mode === 'accordion'
        ? container.querySelectorAll('[data-kumo-part="default-trigger"]')[1]
        : container.querySelector(
            '[data-kumo-part="default-trigger"], [data-kumo-part="trigger"]'
          );
    expect(trigger, `${mode}: no trigger rendered`).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded');

    trigger.click();
    await tick();

    expect(trigger, `${mode}: click did not toggle aria-expanded`).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('keeps the keepMounted snippet panel in the DOM while closed', async () => {
    const { container } = render(CollapsibleDocsSnippetsFixture, { mode: 'keep-mounted' });
    await tick();

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel.querySelector('input')).toBeInTheDocument();
  });

  it('keeps one accordion item open at a time', async () => {
    const { container } = render(CollapsibleDocsSnippetsFixture, { mode: 'accordion' });
    await tick();

    const triggers = Array.from(container.querySelectorAll('[data-kumo-part="default-trigger"]'));
    expect(triggers.length).toBe(2);
    // First item starts open (active = 0).
    expect(triggers[0]).toHaveAttribute('aria-expanded', 'true');
    expect(triggers[1]).toHaveAttribute('aria-expanded', 'false');

    triggers[1].click();
    await tick();

    expect(triggers[0]).toHaveAttribute('aria-expanded', 'false');
    expect(triggers[1]).toHaveAttribute('aria-expanded', 'true');
  });

  it('toggles an individual multiple-items snippet row', async () => {
    const { container } = render(CollapsibleDocsSnippetsFixture, { mode: 'multiple' });
    await tick();

    const triggers = Array.from(container.querySelectorAll('[data-kumo-part="default-trigger"]'));
    expect(triggers.length).toBe(2);

    triggers[1].click();
    await tick();

    expect(triggers[0]).toHaveAttribute('aria-expanded', 'false');
    expect(triggers[1]).toHaveAttribute('aria-expanded', 'true');
  });
});
