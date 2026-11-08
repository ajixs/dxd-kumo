// Copy feedback hook — 1:1 from utils/use-copy-feedback.ts.
//
// Runs the copy operation and holds the success feedback of the LAST
// successful attempt. Stale async attempts must not clobber the result
// of a newer attempt.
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
