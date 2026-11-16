// Copy feedback hook — 1:1 from utils/use-copy-feedback.ts.
//
// Runs the copy operation and holds the success feedback of the LAST
// successful attempt. Stale async attempts must not clobber the result
// of a newer attempt.
//
// IMPORTANT: read `copied` as a PROPERTY (`feedback.copied`), never by
// destructuring:
//
//   const feedback = useCopyFeedback();   // ok, `feedback.copied` is reactive
//   const { copied } = useCopyFeedback();  // BROKEN, snapshots `false` once
//
// `copied` is a getter over a `$state` signal. Destructuring invokes the
// getter exactly once and stores a plain value, so the template never sees
// the update and the "Copied!" feedback never appears.
import { onMount } from 'svelte';

export function useCopyFeedback(duration = 2000) {
  let copied = $state(false);
  let resetTimeout = null;
  let attempt = 0;

  function clearResetTimer() {
    if (resetTimeout !== null) {
      clearTimeout(resetTimeout);
      resetTimeout = null;
    }
  }

  onMount(() => {
    return () => {
      attempt += 1;
      clearResetTimer();
    };
  });

  async function runCopy(operation, onError) {
    const currentAttempt = ++attempt;
    clearResetTimer();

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

  // Invalidate any in-flight attempt and drop the feedback — upstream uses
  // this when a dialog reopens so a stale "Copied!" state cannot survive.
  function reset() {
    attempt += 1;
    clearResetTimer();
    copied = false;
  }

  return {
    get copied() {
      return copied;
    },
    runCopy,
    reset,
  };
}
