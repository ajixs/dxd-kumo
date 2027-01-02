import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import WithDefaultStyling from '../src/lib/docs/demos/collapsible/WithDefaultStyling.svelte';
import Basic from '../src/lib/docs/demos/collapsible/Basic.svelte';
import MultipleItems from '../src/lib/docs/demos/collapsible/MultipleItems.svelte';
import CustomTrigger from '../src/lib/docs/demos/collapsible/CustomTrigger.svelte';
import KeepMounted from '../src/lib/docs/demos/collapsible/KeepMounted.svelte';
import AccordionPattern from '../src/lib/docs/demos/collapsible/AccordionPattern.svelte';

afterEach(cleanup);

const tick = () => new Promise((r) => setTimeout(r, 60));

/**
 * Every demo rendered live in CollapsibleDoc.svelte is the same file whose
 * `?raw` source is shown in the code panel. Rendering the demo files directly
 * proves the displayed snippets compile and work.
 */
describe('Collapsible docs demos compile and work', () => {
  const demos = {
    default: WithDefaultStyling,
    basic: Basic,
    'custom-trigger': CustomTrigger,
    'keep-mounted': KeepMounted,
  };

  it.each(Object.keys(demos))('renders the "%s" demo and toggles it', async (mode) => {
    const { container } = render(demos[mode]);
    await tick();

    const trigger =
      mode === 'custom-trigger'
        ? container.querySelector('[data-kumo-part="trigger"]')
        : container.querySelector('[data-kumo-part="default-trigger"]');
    expect(trigger, `${mode}: no trigger rendered`).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded');

    const before = trigger.getAttribute('aria-expanded');
    trigger.click();
    await tick();

    expect(trigger, `${mode}: click did not toggle aria-expanded`).toHaveAttribute(
      'aria-expanded',
      before === 'true' ? 'false' : 'true'
    );
  });

  it('keeps the keepMounted demo panel in the DOM while closed', async () => {
    const { container } = render(KeepMounted);
    await tick();

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel.querySelector('input')).toBeInTheDocument();

    trigger.click();
    await tick();

    expect(panel, 'closed keepMounted panel left the DOM').toBeInTheDocument();
    expect(panel.querySelector('input')).toBeInTheDocument();
  });

  it('keeps one accordion item open at a time', async () => {
    const { container } = render(AccordionPattern);
    await tick();

    const triggers = Array.from(container.querySelectorAll('[data-kumo-part="default-trigger"]'));
    // The demo lists three items; keep this in step with it.
    expect(triggers.length).toBe(3);
    const states = () => triggers.map((t) => t.getAttribute('aria-expanded'));
    // First item starts open (active = 0).
    expect(states()).toEqual(['true', 'false', 'false']);

    triggers[1].click();
    await tick();
    expect(states(), 'opening item 2 did not close item 1').toEqual(['false', 'true', 'false']);

    triggers[2].click();
    await tick();
    expect(states(), 'opening item 3 did not close item 2').toEqual(['false', 'false', 'true']);
  });

  it('toggles an individual multiple-items demo row', async () => {
    const { container } = render(MultipleItems);
    await tick();

    const triggers = Array.from(container.querySelectorAll('[data-kumo-part="default-trigger"]'));
    expect(triggers.length).toBe(3);

    triggers[1].click();
    await tick();

    expect(triggers[0]).toHaveAttribute('aria-expanded', 'false');
    expect(triggers[1]).toHaveAttribute('aria-expanded', 'true');
    expect(triggers[2]).toHaveAttribute('aria-expanded', 'false');
  });
});
