import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { tick } from 'svelte';
import ClipboardText from '../src/lib/custom/ClipboardText.svelte';

describe('ClipboardText', () => {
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
    // and `copied` flips to true. Using a real setTimeout here would hang under
    // vi.useFakeTimers().
    await tick();
    await Promise.resolve();
    await Promise.resolve();
  };

  it('should be defined', () => {
    expect(ClipboardText).toBeDefined();
  });

  it('renders the text and a copy button', () => {
    render(ClipboardText, { props: { text: 'sk_live_abc123' } });
    expect(document.body.textContent).toContain('sk_live_abc123');
    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
  });

  it('copies text and announces copied state without tooltip', async () => {
    render(ClipboardText, { props: { text: 'token-value' } });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('token-value');
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');
  });

  it('keeps the check state while spam-clicking and resets after the last click settles', async () => {
    vi.useFakeTimers();
    render(ClipboardText, { props: { text: 'token-value' } });
    const button = document.querySelector('button[aria-label="Copy to clipboard"]');

    await clickCopyButton(button);
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');

    // Advance partway through the feedback window, then click again
    vi.advanceTimersByTime(1000);
    await tick();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');

    await clickCopyButton(button);
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');

    // Previous timeout must have been cleared — still copied after 1000ms
    vi.advanceTimersByTime(1000);
    await tick();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');

    // Full window after the *last* click clears the feedback
    vi.advanceTimersByTime(500);
    await tick();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('');
  });

  it('copies textToCopy when provided instead of text', async () => {
    render(ClipboardText, {
      props: { text: 'visible-text', textToCopy: 'hidden-secret-value' },
    });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('hidden-secret-value');
  });

  it('masks the text initially and allows toggling its visibility', async () => {
    render(ClipboardText, { props: { text: 'sk_live_abc123', masked: true } });

    expect(document.body.textContent).toContain('••••••••');
    expect(document.body.textContent).not.toContain('sk_live_abc123');

    fireEvent.click(document.querySelector('button[aria-label="Reveal value"]'));
    await tick();
    expect(document.body.textContent).toContain('sk_live_abc123');

    fireEvent.click(document.querySelector('button[aria-label="Hide value"]'));
    await tick();
    expect(document.body.textContent).toContain('••••••••');
  });

  it('copies the original text while it is masked', async () => {
    render(ClipboardText, { props: { text: 'sk_live_abc123', masked: true } });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('sk_live_abc123');
  });

  it('shows a single anchored copied toast and bumps it on re-click', async () => {
    vi.useFakeTimers();
    const { container } = render(ClipboardText, {
      props: {
        text: 'npx kumo add button',
        tooltip: { text: 'Copy', copiedText: 'Copied!', side: 'top' },
      },
    });
    const button = container.querySelector('button[aria-label="Copy to clipboard"]');
    const liveRegion = container.querySelector('[aria-live="polite"]');

    await clickCopyButton(button, container);

    // Live region + toast description both surface "Copied!"
    expect(
      document.querySelectorAll('[aria-live="polite"]').length,
    ).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('.animate-clipboard-toast-bump')).toBeNull();

    vi.advanceTimersByTime(1000);
    await tick();

    await clickCopyButton(button, container);

    const secondToast = document.querySelector('.animate-clipboard-toast-bump');
    expect(secondToast).toBeTruthy();
    expect(
      document.querySelectorAll('.animate-clipboard-toast-bump'),
    ).toHaveLength(1);
    expect(liveRegion?.textContent).toBe('Copied!');

    await clickCopyButton(button, container);

    const thirdToast = document.querySelector('.animate-clipboard-toast-bump');
    expect(thirdToast).toBeTruthy();
    expect(thirdToast).not.toBe(secondToast);
    expect(thirdToast.parentElement).toBe(document.body);
    expect(thirdToast.dataset.side).toBe('top');
    // Re-click keeps exactly one anchored toast and re-applies the bump
    // animation to it (Base UI re-keys a fresh node per bump; the port reuses
    // the single node and replays the animation — same visible behaviour).
    expect(
      document.querySelectorAll('.animate-clipboard-toast-bump'),
    ).toHaveLength(1);

    vi.advanceTimersByTime(1499);
    await tick();
    expect(liveRegion?.textContent).toBe('Copied!');

    vi.advanceTimersByTime(1);
    await tick();
    expect(liveRegion?.textContent).toBe('');
  });

  it.each(['top', 'bottom', 'left', 'right'])('positions the copied toast on %s outside the clipping container', async (side) => {
    const { container } = render(ClipboardText, { text: 'value', tooltip: { side } });
    await clickCopyButton(null, container);
    const toast = document.querySelector('[data-kumo-part="clipboard-toast"]');
    expect(toast.parentElement).toBe(document.body);
    expect(toast.dataset.side).toBe(side);
    expect(toast.style.left).not.toBe('');
    expect(toast.style.top).not.toBe('');
    expect(container.contains(toast)).toBe(false);
  });

  it('calls onCopy after a successful copy', async () => {
    const onCopy = vi.fn();
    render(ClipboardText, { props: { text: 'token-value', onCopy } });

    await clickCopyButton(null);

    expect(onCopy).toHaveBeenCalledTimes(1);
  });
});
