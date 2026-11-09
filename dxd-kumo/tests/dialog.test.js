import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, vi, afterEach } from 'vitest';
import DialogFixture from './fixtures/DialogFixture.svelte';
import {
  dialogVariants,
  KUMO_DIALOG_DEFAULT_VARIANTS,
} from '@dxd/kumo/components/dialog';

const tick = () => new Promise((r) => setTimeout(r, 20));

afterEach(cleanup);

// Dialog portals render into document.body → query via document.
const dialogEl = () => document.querySelector('[role="dialog"]');

describe('Dialog web parity', () => {
  it('applies size variant classes from dialogVariants', () => {
    expect(dialogVariants()).toContain('sm:w-96');
    expect(dialogVariants({ size: 'sm' })).toContain('sm:w-72');
    expect(dialogVariants({ size: 'lg' })).toContain('sm:w-[32rem]');
    expect(dialogVariants({ size: 'xl' })).toContain('sm:w-[48rem]');
    // Default size is "base".
    expect(KUMO_DIALOG_DEFAULT_VARIANTS.size).toBe('base');
  });

  it('bounds the panel to the viewport and scrolls tall content (upstream drift)', () => {
    const classes = dialogVariants();
    expect(classes).toContain('max-h-[calc(100dvh-4rem)]');
    expect(classes).toContain('sm:max-h-[calc(100dvh-6rem)]');
    expect(classes).toContain('overflow-y-auto');
    expect(classes).toContain('overscroll-contain');
    expect(classes).toContain('*:shrink-0');
  });

  it('renders title and description inside the popup when open', async () => {
    render(DialogFixture, {});
    await tick();

    const dialog = dialogEl();
    expect(dialog).toBeTruthy();
    expect(dialog.querySelector('h2, [id]').textContent).toContain('Fixture Title');
    expect(dialog.textContent).toContain('Fixture description text.');
  });

  it('does not render the popup when closed', async () => {
    render(DialogFixture, { open: false });
    await tick();

    expect(dialogEl()).toBeNull();
  });

  it('renders role="dialog" by default and role="alertdialog" when set', async () => {
    const { unmount } = render(DialogFixture, {});
    await tick();
    expect(dialogEl().getAttribute('role')).toBe('dialog');
    unmount();

    render(DialogFixture, { role: 'alertdialog' });
    await tick();
    expect(document.querySelector('[role="alertdialog"]')).toBeTruthy();
  });

  it('marks the trigger and close parts with data-kumo attributes', async () => {
    const { container } = render(DialogFixture, {});
    await tick();

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger).toBeTruthy();
    expect(trigger.getAttribute('data-kumo-component')).toBe('Dialog');
    expect(dialogEl().querySelector('[data-kumo-part="close"]')).toBeTruthy();
  });

  it('opens on trigger click and closes via the close button', async () => {
    const { container } = render(DialogFixture, { open: false });
    await tick();

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    await fireEvent.click(trigger);
    await tick();
    expect(dialogEl()).toBeTruthy();

    const close = dialogEl().querySelector('[data-kumo-part="close"]');
    await fireEvent.click(close);
    await new Promise((r) => setTimeout(r, 200));
    expect(dialogEl()).toBeNull();
  });

  it('reports open state changes through onOpenChange', async () => {
    const onOpenChange = vi.fn();
    const { container } = render(DialogFixture, {
      open: false,
      onOpenChange,
    });
    await tick();

    await fireEvent.click(container.querySelector('[data-kumo-part="trigger"]'));
    await tick();
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('closes on backdrop click for a standard dialog', async () => {
    render(DialogFixture, {});
    await tick();

    const backdrop = document.querySelector('[class*="bg-kumo-recessed"][class*="opacity-80"]');
    expect(backdrop).toBeTruthy();
    await fireEvent.pointerDown(backdrop, { pointerId: 1, pointerType: 'touch' });
    await fireEvent.pointerUp(backdrop, { pointerId: 1, pointerType: 'touch' });
    await fireEvent.click(backdrop);
    await new Promise((r) => setTimeout(r, 200));
    expect(dialogEl()).toBeNull();
  });

  it('does not close on backdrop click when disablePointerDismissal is set', async () => {
    render(DialogFixture, { disablePointerDismissal: true });
    await tick();

    const backdrop = document.querySelector('[class*="bg-kumo-recessed"][class*="opacity-80"]');
    await fireEvent.pointerDown(backdrop, { pointerId: 1, pointerType: 'touch' });
    await fireEvent.pointerUp(backdrop, { pointerId: 1, pointerType: 'touch' });
    await fireEvent.click(backdrop);
    await new Promise((r) => setTimeout(r, 200));
    expect(dialogEl()).toBeTruthy();
  });

  it('applies the dialog popup classes to the content panel', async () => {
    render(DialogFixture, {});
    await tick();

    expect(dialogEl().className).toContain(dialogVariants());
    expect(dialogEl().className).toContain('rounded-xl');
  });
});
