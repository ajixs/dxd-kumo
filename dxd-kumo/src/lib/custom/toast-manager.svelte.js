// Port of the Kumo toast manager (upstream: toast/toast.tsx).
//
// Upstream builds on `@base-ui/react/toast`; bits-ui has no toast primitive,
// so the manager is reimplemented with a Svelte 5 runes store: a class whose
// `toasts` array is `$state`, so any component reading it re-renders.
//
// Behaviour mirrored from upstream:
// - `add()` with an id that already exists bumps the visible toast instead of
//   stacking a duplicate copy (dedupe), unless the existing one is exiting.
// - `update()` accepts a partial or a `(prevToast) => options` function and
//   never auto-bumps.
// - `promise()` renders loading, success and error states automatically.
// - The bump animation alternates between two identical keyframes so each
//   repeated bump replays (see toast.css).
import { getContext, setContext } from 'svelte';
import { KUMO_TOAST_DEFAULT_TIMEOUT, KUMO_TOAST_EXIT_MS } from './toast-variants.js';

/** Context key that propagates a `<Toasty>` manager to `useKumoToastManager()`. */
export const TOAST_CONTEXT_KEY = 'kumo-toast-manager';

class KumoToastManager {
  /** Live toast list; index 0 is the newest (frontmost) toast. */
  toasts = $state([]);

  #autoId = 0;
  #timers = new Map();

  #find(id) {
    return this.toasts.find((toast) => toast.id === id);
  }

  /**
   * Add a toast. When an id is given and a live toast already uses it, the
   * existing toast is bumped (via update) instead of stacking a copy.
   * Returns the toast id.
   */
  add(options = {}) {
    const existing = options.id ? this.#find(options.id) : undefined;

    if (existing) {
      // Bump the visible toast instead of replacing it, and let an
      // exiting toast finish.
      if (existing.transitionStatus !== 'ending') {
        const bumpOptions =
          options.timeout !== undefined ? { timeout: options.timeout } : {};
        this.update(existing.id, { ...bumpOptions, bump: true });
      }
      return existing.id;
    }

    const toast = {
      transitionStatus: 'idle',
      updateKey: 0,
      ...options,
      id: options.id ?? `kumo-toast-${++this.#autoId}`,
    };
    // New toasts go to the front of the list; the viewport renders the
    // list reversed so the newest toast sits at the bottom.
    this.toasts.unshift(toast);
    this.#scheduleTimeout(toast);
    return toast.id;
  }

  /**
   * Update a toast in place with a partial options object or a function
   * receiving the current toast state. Repeated calls bump the surface.
   */
  update(id, options) {
    const toast = this.#find(id);
    if (!toast) return;

    const patch =
      typeof options === 'function' ? options(toast) ?? {} : options ?? {};
    const wasBumped = patch.bump === true;
    delete patch.bump;
    Object.assign(toast, patch);
    if (wasBumped) toast.updateKey += 1;

    if (patch.timeout !== undefined) this.#scheduleTimeout(toast);
  }

  /** Start dismissing a toast; the DOM node stays mounted for the outro. */
  remove(id) {
    const toast = this.#find(id);
    if (!toast) return;
    toast.transitionStatus = 'ending';
    clearTimeout(this.#timers.get(id));
    this.#timers.delete(id);
    // Keep the node around so the outro transition can finish.
    setTimeout(() => {
      this.toasts = this.toasts.filter((t) => t.id !== id);
    }, KUMO_TOAST_EXIT_MS);
  }

  /** Dismiss every live toast. */
  removeAll() {
    for (const toast of [...this.toasts]) this.remove(toast.id);
  }

  /**
   * Show loading/success/error states for a promise. Returns the promise
   * so callers can chain or await it.
   */
  promise(promise, options) {
    const id = this.add({ ...options.loading });
    promise
      .then((data) => {
        const next =
          typeof options.success === 'function'
            ? options.success(data)
            : options.success;
        this.update(id, next ?? {});
      })
      .catch((error) => {
        const next =
          typeof options.error === 'function'
            ? options.error(error)
            : options.error;
        this.update(id, next ?? {});
      });
    return promise;
  }

  #scheduleTimeout(toast) {
    clearTimeout(this.#timers.get(toast.id));
    this.#timers.delete(toast.id);
    if (toast.timeout === 0 || toast.timeout === null) return;
    const ms = toast.timeout ?? KUMO_TOAST_DEFAULT_TIMEOUT;
    this.#timers.set(
      toast.id,
      setTimeout(() => this.remove(toast.id), ms)
    );
  }
}

/** Create a standalone toast manager usable outside the component tree. */
export function createKumoToastManager() {
  return new KumoToastManager();
}

// Manager used when no provider is mounted. Toasts dispatched on it render in
// the first `<Toasty>` that did not receive its own manager.
const defaultManager = new KumoToastManager();

/**
 * Return the toast manager of the enclosing `<Toasty>` (Svelte context).
 * Outside a `<Toasty>` tree this falls back to a module-level manager.
 */
export function useKumoToastManager() {
  const manager = getContext(TOAST_CONTEXT_KEY);
  return manager ?? defaultManager;
}

/** Internal: register a manager for `useKumoToastManager()` in the tree. */
export function provideToastManager(toastManager) {
  setContext(TOAST_CONTEXT_KEY, toastManager);
}
