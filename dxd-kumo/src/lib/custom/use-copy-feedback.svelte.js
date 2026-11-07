// Copy feedback hook — 1:1 dari utils/use-copy-feedback.ts.
//
// Menjalankan operasi copy dan menahan feedback sukses dari percobaan
// TERAKHIR yang berhasil. Percobaan async lama tidak boleh menimpa hasil
// percobaan baru.
import { onMount } from 'svelte';

export function useCopyFeedback(duration = 2000) {
  let copied = $state(false);
  let resetTimeout = null;
  let attempt = 0;

  onMount(() => {
    return () => {
      attempt += 1;
      if (resetTimeout !== null) {
        clearTimeout(resetTimeout);
        resetTimeout = null;
      }
    };
  });

  async function runCopy(operation, onError) {
    const currentAttempt = ++attempt;
    if (resetTimeout !== null) {
      clearTimeout(resetTimeout);
      resetTimeout = null;
    }

    try {
      const isCurrent = () => attempt === currentAttempt;
      await operation(isCurrent);
      if (attempt !== currentAttempt) return false;

      copied = true;
      resetTimeout = setTimeout(() => {
        if (attempt !== currentAttempt) return;
        copied = false;
        resetTimeout = null;
      }, duration);
      return true;
    } catch (error) {
      if (attempt !== currentAttempt) return false;
      copied = false;
      onError?.(error);
      return false;
    }
  }

  return {
    get copied() {
      return copied;
    },
    runCopy,
  };
}
