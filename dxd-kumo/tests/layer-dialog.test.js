import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, vi, afterEach } from 'vitest';
import LayerDialogFixture from './fixtures/LayerDialogFixture.svelte';
import LayerDialog from '../src/lib/custom/layer-dialog-compound.js';
import {
  KUMO_LAYER_DIALOG_DEFAULT_VARIANTS,
  KUMO_LAYER_DIALOG_VARIANTS,
  layerDialogViewportClasses,
  layerDialogPopupClasses,
} from '@dxd/kumo/components/layer-dialog';

const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));

afterEach(cleanup);

// The dialog portals into document.body → query via document.
const popupEl = () => document.querySelector('[data-kumo-part="content"]');
const closeEl = () =>
  document.querySelector('[data-kumo-part="content"] [aria-label="Close"]');

describe('LayerDialog', () => {
  it('exports its strict compound component slots', () => {
    expect(LayerDialog.Root).toBeDefined();
    expect(LayerDialog.Alert).toBeDefined();
    expect(LayerDialog.Content).toBeDefined();
    expect(LayerDialog.Title).toBeDefined();
    expect(LayerDialog.Description).toBeDefined();
    expect(LayerDialog.Body).toBeDefined();
    expect(LayerDialog.Separator).toBeDefined();
    expect(LayerDialog.Action).toBeDefined();
    expect(LayerDialog.Actions).toBeDefined();
  });

  it('uses a larger constrained desktop width by default', () => {
    expect(KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.size).toBe('base');
    expect(KUMO_LAYER_DIALOG_VARIANTS.size.base.classes).toBe('sm:max-w-xl');
    expect(Object.keys(KUMO_LAYER_DIALOG_VARIANTS.size)).toEqual([
      'sm',
      'base',
      'lg',
      'xl',
    ]);
  });

  it('derives the desktop height cap from viewport padding, not a hardcoded calc', () => {
    // Every alignment must reserve vertical padding on the viewport, and the
    // popup must fill that padded box instead of hardcoding a calc height.
    for (const config of Object.values(
      KUMO_LAYER_DIALOG_VARIANTS.verticalAlign,
    )) {
      expect(config.classes).toMatch(/sm:(py|pb)-\d/);
    }
    expect(layerDialogViewportClasses('top')).toContain('sm:pt-16');
    expect(layerDialogPopupClasses()).toContain('sm:max-h-full');
    expect(layerDialogPopupClasses()).not.toMatch(/sm:max-h-\[calc/);
  });

  it('renders title, description and body inside the popup when open', async () => {
    render(LayerDialogFixture, {});
    await tick();

    const popup = popupEl();
    expect(popup).toBeTruthy();
    expect(popup.textContent).toContain('Fixture Title');
    expect(popup.textContent).toContain('Fixture description text.');
    expect(popup.textContent).toContain('Fixture body content.');
    // The title is an h2 rendered by the Text component.
    expect(popup.querySelector('h2')).toBeTruthy();
  });

  it('does not render the popup when closed', async () => {
    render(LayerDialogFixture, { open: false });
    await tick();

    expect(popupEl()).toBeNull();
  });

  it('shows the automatic X only without Actions', async () => {
    render(LayerDialogFixture, {});
    await tick();
    expect(closeEl()).toBeTruthy();

    cleanup();
    render(LayerDialogFixture, { withActions: true });
    await tick();
    expect(closeEl()).toBeNull();
  });

  it('renders an automatic dismiss button with the default Close label', async () => {
    render(LayerDialogFixture, { withActions: true });
    await tick();

    const popup = popupEl();
    expect(popup.textContent).toContain('Close');
    expect(popup.textContent).toContain('Confirm');
  });

  it('uses the Cancel label inside an alert dialog', async () => {
    render(LayerDialogFixture, { alert: true, withActions: true });
    await tick();

    expect(popupEl().textContent).toContain('Cancel');
  });

  it('honors dismissLabel to override the default wording', async () => {
    render(LayerDialogFixture, {
      withActions: true,
      dismissLabel: 'Keep editing',
    });
    await tick();

    expect(popupEl().textContent).toContain('Keep editing');
  });

  it('renders a split-button group for the menu prop', async () => {
    render(LayerDialogFixture, { withActions: true, menu: true });
    await tick();

    const group = document.querySelector('[role="group"]');
    expect(group).toBeTruthy();
    expect(group.getAttribute('aria-label')).toBe('Save options');
    const menuTrigger = group.querySelector('button[aria-label="Save options"]');
    expect(menuTrigger).toBeTruthy();
    expect(popupEl().textContent).toContain('Save and deploy');
  });

  it('renders a full-width body separator', async () => {
    render(LayerDialogFixture, { separator: true });
    await tick();

    const separator = popupEl().querySelector('hr');
    expect(separator).toBeTruthy();
    expect(separator.className).toContain('-mx-4');
    expect(separator.className).toContain('sm:-mx-4.5');
    expect(separator.className).toContain('bg-kumo-hairline');
  });

  it('requires explicit actions for alert dialogs', () => {
    expect(() =>
      render(LayerDialogFixture, { alert: true, withActions: false }),
    ).toThrow('LayerDialog.Alert requires');
  });

  it('rejects more than one description', () => {
    expect(() =>
      render(LayerDialogFixture, { doubleDescription: true }),
    ).toThrow('LayerDialog.Content requires');
  });

  it('opens on trigger click and closes via the X button', async () => {
    const { container } = render(LayerDialogFixture, { open: false });
    await tick();

    const trigger = [...container.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Open dialog',
    );
    expect(trigger).toBeTruthy();
    await fireEvent.click(trigger);
    await tick();
    expect(popupEl()).toBeTruthy();

    const close = [...popupEl().querySelectorAll('button')].find(
      (b) => b.getAttribute('aria-label') === 'Close',
    );
    expect(close).toBeTruthy();
    await fireEvent.click(close);
    await tick(200);
    expect(popupEl()).toBeNull();
  });

  it('reports open state changes through onOpenChange', async () => {
    const onOpenChange = vi.fn();
    const { container } = render(LayerDialogFixture, {
      open: false,
      onOpenChange,
    });
    await tick();

    const trigger = [...container.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Open dialog',
    );
    await fireEvent.click(trigger);
    await tick();
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('disables the automatic dismiss button while work is pending', async () => {
    render(LayerDialogFixture, {
      withActions: true,
      dismissDisabled: true,
    });
    await tick();

    const popup = popupEl();
    const dismiss = [...popup.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Close',
    );
    expect(dismiss).toBeTruthy();
    expect(dismiss.disabled === true || dismiss.getAttribute('disabled') != null).toBe(
      true,
    );
  });

  it('blocks Escape dismissal while dismissDisabled is set', async () => {
    render(LayerDialogFixture, { dismissDisabled: true });
    await tick();

    await fireEvent.keyDown(document.body, { key: 'Escape' });
    await tick(200);
    expect(popupEl()).toBeTruthy();
  });
});
