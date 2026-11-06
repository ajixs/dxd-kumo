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
