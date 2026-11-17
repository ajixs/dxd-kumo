import '@testing-library/jest-dom/vitest';

// jsdom does not implement ResizeObserver; bits-ui's floating layer uses runed's
// `elementSize`, which requires one, so add a no-op stand-in for tests.
class ResizeObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}
if (!globalThis.ResizeObserver) {
  globalThis.ResizeObserver = ResizeObserver;
}

// jsdom does not implement IntersectionObserver; the TableOfContents scrollspy
// hook uses one to derive the active section, so add a no-op stand-in (its
// callback simply never fires — tests drive the active state via selectSection).
class IntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
if (!globalThis.IntersectionObserver) {
  globalThis.IntersectionObserver = IntersectionObserver;
}

// jsdom does not implement the Web Animations API, and Svelte 5 runs its
// transitions through `element.animate(...)` directly with no JS fallback. Any
// exit transition therefore throws `element.animate is not a function`, which
// made it impossible to test that a toast (or anything else with an out
// transition) actually leaves the DOM. A finished-immediately stub is enough:
// the transition resolves on the next frame and the element is removed.
if (!globalThis.Element.prototype.animate) {
  globalThis.Element.prototype.animate = function animate() {
    const anim = {
      finished: Promise.resolve(),
      cancelled: false,
      playState: 'finished',
      onfinish: null,
      oncancel: null,
      currentTime: 0,
      playbackRate: 1,
      startTime: 0,
      effect: null,
      id: '',
      cancel() {
        this.cancelled = true;
        this.oncancel?.();
      },
      finish() {
        this.onfinish?.();
      },
      play() {},
      pause() {},
      reverse() {},
      updatePlaybackRate() {},
      commitStyles() {},
      persist() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return true;
      },
    };
    // Fire onfinish on a microtask so Svelte's callback runs after it registers.
    queueMicrotask(() => anim.onfinish?.());
    return anim;
  };
}
