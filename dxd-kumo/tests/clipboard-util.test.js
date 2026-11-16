import { afterEach, describe, expect, it, vi } from 'vitest';
import { copyText } from '../src/lib/custom/clipboard.js';

// jsdom has no navigator.clipboard and document.execCommand is a no-op stub, so
// these tests cover the fallback path that non-secure origins (the dev server)
// actually take.
describe('copyText', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    delete navigator.clipboard;
  });

  it('uses the async Clipboard API when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    await copyText('hello');

    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('falls back to the copy event when the Clipboard API is missing', async () => {
    // Simulate an insecure origin: no navigator.clipboard at all.
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });

    let seen = null;
    const execCommand = vi.fn(() => {
      // The browser fires `copy`; mimic that so the capture handler runs.
      document.dispatchEvent(
        Object.assign(new Event('copy', { bubbles: true }), {
          clipboardData: {
            setData: (type, value) => {
              seen = { type, value };
            },
          },
        }),
      );
      return true;
    });
    document.execCommand = execCommand;

    await copyText('sk_live_abc');

    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(seen).toEqual({ type: 'text/plain', value: 'sk_live_abc' });
  });

  it('throws when neither path can deliver the text', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });
    // execCommand runs but never fires a copy event → nothing delivered.
    document.execCommand = vi.fn(() => true);

    await expect(copyText('nope')).rejects.toThrow(/did not deliver/);
  });

  it('stringifies non-string input instead of writing "undefined"', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    await copyText(undefined);
    await copyText(42);

    expect(writeText).toHaveBeenNthCalledWith(1, '');
    expect(writeText).toHaveBeenNthCalledWith(2, '42');
  });
});
