import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { tick } from 'svelte';
import InlineCopyText from '../src/lib/custom/InlineCopyText.svelte';

describe('InlineCopyText', () => {
  let writeText;

  beforeEach(() => {
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText,
      },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    cleanup();
  });

  const clickCopyButton = async (
    button,
    container = document.body,
  ) => {
    if (!button) {
      button = container.querySelector('button[aria-label="Copy to clipboard"]');
    }
    fireEvent.click(button);
    // Flush microtasks so the awaited navigator.clipboard.writeText resolves
    // and `copied` flips to true.
    await tick();
    await Promise.resolve();
    await Promise.resolve();
  };

  it('renders string children as an accessible copy button', () => {
    render(InlineCopyText, { props: { children: 'namespace-id' } });

    expect(document.body.textContent).toContain('namespace-id');
    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
  });

  it('copies string children and announces success', async () => {
    render(InlineCopyText, { props: { children: 'namespace-id' } });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('namespace-id');
    expect(document.querySelector('button[aria-label="Copied"]')).toBeTruthy();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');
  });

  it('copies value instead of string children when provided', async () => {
    render(InlineCopyText, {
      props: { children: 'visible-id', value: 'complete-resource-id' },
    });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('complete-resource-id');
  });

  it('renders rich children with Text props and copies value', async () => {
    const rich = createRawSnippet(() => ({
      render: () => '<span>Visible resource</span>',
    }));
    render(InlineCopyText, {
      props: {
        children: rich,
        value: 'complete-resource-id',
        variant: 'body',
        size: 'lg',
        bold: true,
        as: 'strong',
      },
    });

    const strong = document.querySelector('strong');
    expect(strong).toBeTruthy();
    expect(strong.textContent).toBe('Visible resource');
    expect(strong.className).toContain('text-lg/[inherit]');
    expect(strong.className).toContain('font-medium');

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('complete-resource-id');
  });

  it('supports localized accessible labels', async () => {
    render(InlineCopyText, {
      props: {
        children: 'namespace-id',
        labels: { copyAction: 'Copy namespace ID', copied: 'ID copied' },
      },
    });

    await clickCopyButton(
      document.querySelector('button[aria-label="Copy namespace ID"]'),
    );

    expect(document.querySelector('button[aria-label="ID copied"]')).toBeTruthy();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('ID copied');
  });

  it('calls consumer click and copy handlers', async () => {
    const onClick = vi.fn();
    const onCopy = vi.fn();
    render(InlineCopyText, {
      props: { children: 'namespace-id', onClick, onCopy },
    });

    await clickCopyButton(null);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onCopy).toHaveBeenCalledTimes(1);
  });

  it('does not copy when the consumer prevents the click', async () => {
    render(InlineCopyText, {
      props: { children: 'namespace-id', onClick: (e) => e.preventDefault() },
    });

    await clickCopyButton(null);

    expect(writeText).not.toHaveBeenCalled();
  });

  it('keeps the copy label when writing to the clipboard fails', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    writeText.mockRejectedValue(new Error('Copy failed'));
    render(InlineCopyText, { props: { children: 'namespace-id' } });

    await clickCopyButton(null);

    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
    expect(warning).toHaveBeenCalledWith(
      'Clipboard copy failed',
      expect.any(Error),
    );
  });

  it('resets copied feedback after the last click', async () => {
    vi.useFakeTimers();
    render(InlineCopyText, {
      props: { children: 'namespace-id' },
    });
    const button = document.querySelector('button[aria-label="Copy to clipboard"]');

    await clickCopyButton(button);
    vi.advanceTimersByTime(1000);
    await tick();
    fireEvent.click(button);
    await tick();
    await Promise.resolve();
    await Promise.resolve();
    vi.advanceTimersByTime(1000);
    await tick();

    expect(document.querySelector('button[aria-label="Copied"]')).toBeTruthy();

    vi.advanceTimersByTime(500);
    await tick();

    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
  });

  it('merges custom classes and sets the kumo component data attribute', () => {
    render(InlineCopyText, {
      props: { children: 'namespace-id', className: 'custom-class' },
    });

    const button = document.querySelector('button[data-kumo-component="InlineCopyText"]');
    expect(button).toBeTruthy();
    expect(button.className).toContain('custom-class');
    expect(button.className).toContain('group/inline-copy');
    expect(button.dataset.kumoComponent).toBe('InlineCopyText');
  });
});
