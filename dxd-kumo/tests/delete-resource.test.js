import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, vi, afterEach } from 'vitest';
import DeleteResource from '../src/lib/custom/DeleteResource.svelte';
import {
  KUMO_DELETE_RESOURCE_VARIANTS,
  KUMO_DELETE_RESOURCE_DEFAULT_VARIANTS,
} from '@dxd/kumo/components/delete-resource';

const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));

afterEach(cleanup);

// The dialog portals into document.body → query via document.
const dialogEl = () => document.querySelector('[role="dialog"]');
const deleteButton = () =>
  [...document.querySelectorAll('button')].find(
    (b) => (b.textContent || '').trim() === 'Delete Zone'
  );
const copyButton = () =>
  document.querySelector('[aria-label="Copy example.com to clipboard"]');
const confirmInput = () =>
  document.querySelector('[aria-label="Type example.com to confirm deletion"]');

const baseProps = {
  open: true,
  onOpenChange: vi.fn(),
  resourceType: 'Zone',
  resourceName: 'example.com',
  onDelete: vi.fn(),
};

describe('DeleteResource', () => {
  it('exports its variant tables', () => {
    expect(KUMO_DELETE_RESOURCE_DEFAULT_VARIANTS.size).toBe('base');
    expect(Object.keys(KUMO_DELETE_RESOURCE_VARIANTS.size)).toEqual([
      'sm',
      'base',
    ]);
  });

  it('renders a copy control for the resource name (upstream test case)', async () => {
    render(DeleteResource, baseProps);
    await tick();

    const copy = copyButton();
    expect(copy).toBeTruthy();
    expect(copy.textContent).toContain('example.com');
  });

  it('swaps the copy icon for a check mark after a successful copy', async () => {
    // Regression: `useCopyFeedback` returns `copied` as a getter over $state.
    // Destructuring it (`const { copied } = ...`) snapshots `false` and the
    // feedback never renders, even though the clipboard write succeeds.
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(DeleteResource, baseProps);
    await tick();

    // Copy icon path vs check-mark path (Phosphor regular).
    const copyIconPath = 'M216,32H88a8,8,0,0,0-8,8V80H40';
    const checkIconPath = 'M229.66,77.66l-128,128';

    const iconPath = () => copyButton().querySelector('path')?.getAttribute('d') ?? '';
    expect(iconPath().startsWith(copyIconPath)).toBe(true);

    await fireEvent.click(copyButton());
    await tick();
    await Promise.resolve();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('example.com');
    expect(iconPath().startsWith(checkIconPath)).toBe(true);
  });

  it('renders the title and the cannot-be-undone copy', async () => {
    render(DeleteResource, baseProps);
    await tick();

    const dialog = dialogEl();
    expect(dialog).toBeTruthy();
    expect(dialog.textContent).toContain('Delete example.com');
    expect(dialog.textContent).toContain('This action cannot be undone.');
    expect(dialog.textContent).toContain('zone.');
  });

  it('keeps the delete button disabled until the exact name is typed', async () => {
    const onDelete = vi.fn();
    render(DeleteResource, { ...baseProps, onDelete });
    await tick();

    let deleteBtn = deleteButton();
    expect(deleteBtn.disabled).toBe(true);

    await fireEvent.input(confirmInput(), { target: { value: 'wrong' } });
    await tick();
    deleteBtn = deleteButton();
    expect(deleteBtn.disabled).toBe(true);

    await fireEvent.input(confirmInput(), { target: { value: 'example.com' } });
    await tick();
    deleteBtn = deleteButton();
    expect(deleteBtn.disabled).toBe(false);

    await fireEvent.click(deleteBtn);
    await tick();
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it('ignores a wrong case when caseSensitive (default), and accepts it when false', async () => {
    const onDelete = vi.fn();
    const { unmount } = render(DeleteResource, { ...baseProps, onDelete });
    await tick();

    await fireEvent.input(confirmInput(), { target: { value: 'EXAMPLE.COM' } });
    await tick();
    expect(deleteButton().disabled).toBe(true);
    unmount();

    render(DeleteResource, { ...baseProps, onDelete, caseSensitive: false });
    await tick();

    await fireEvent.input(confirmInput(), { target: { value: 'EXAMPLE.COM' } });
    await tick();
    expect(deleteButton().disabled).toBe(false);
  });

  it('uses the custom delete button text when provided', async () => {
    render(DeleteResource, { ...baseProps, deleteButtonText: 'Remove it' });
    await tick();

    const btn = [...document.querySelectorAll('button')].find(
      (b) => (b.textContent || '').trim() === 'Remove it'
    );
    expect(btn).toBeTruthy();
  });

  it('shows the error message banner when errorMessage is set', async () => {
    render(DeleteResource, { ...baseProps, errorMessage: 'Something went wrong' });
    await tick();

    expect(dialogEl().textContent).toContain('Something went wrong');
  });

  it('disables the controls while deleting and reports open changes', async () => {
    const onOpenChange = vi.fn();
    render(
      DeleteResource,
      { ...baseProps, onOpenChange, isDeleting: true }
    );
    await tick();

    expect(deleteButton().disabled).toBe(true);
    expect(confirmInput().disabled).toBe(true);
    // The X close button is disabled while deleting.
    const closeBtn = dialogEl().querySelector('[aria-label="Close"]');
    expect(closeBtn).toBeTruthy();
    expect(closeBtn.disabled).toBe(true);

    // The secondary "Cancel" close button fires onOpenChange(false).
    const cancel = [...dialogEl().querySelectorAll('button')].find(
      (b) => (b.textContent || '').trim() === 'Cancel'
    );
    await fireEvent.click(cancel);
    await tick();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('does not render the dialog when closed', async () => {
    render(DeleteResource, { ...baseProps, open: false });
    await tick();

    expect(dialogEl()).toBeNull();
  });
});
