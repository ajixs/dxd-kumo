// Clipboard write with a non-secure-context fallback.
//
// `navigator.clipboard` only exists in a secure context (https, localhost,
// file://). The docs/dev server is served over plain http on a LAN address,
// where the API is `undefined` — every copy button would fail silently there.
// Fall back to the legacy `document.execCommand('copy')` path, the same
// approach `ClipboardText.svelte` has always used.
//
// Throws when both paths fail so callers can keep their existing error
// handling (e.g. `useCopyFeedback`'s `onError`).

/**
 * Copy `text` to the clipboard.
 * @param {unknown} text
 * @returns {Promise<void>}
 */
export async function copyText(text) {
  const value = String(text ?? '');

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    // In a secure context this is the only path. If the permission is denied,
    // fall through to the legacy path instead of failing outright.
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // ignored — try the fallback below
    }
  }

  legacyCopy(value);
}

function legacyCopy(value) {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function') {
    throw new Error('Clipboard API unavailable');
  }

  // Write through the `copy` event instead of selecting a textarea: a modal
  // dialog owns a focus trap, so `textarea.select()` cannot take focus and the
  // browser would copy an empty selection. Setting `clipboardData` directly
  // does not depend on focus or selection at all.
  let delivered = false;
  const onCopy = (event) => {
    if (!event.clipboardData) return;
    event.clipboardData.setData('text/plain', value);
    event.preventDefault();
    delivered = true;
  };

  document.addEventListener('copy', onCopy, true);
  try {
    document.execCommand('copy');
  } finally {
    document.removeEventListener('copy', onCopy, true);
  }

  if (!delivered) {
    throw new Error('document.execCommand("copy") did not deliver any data');
  }
}