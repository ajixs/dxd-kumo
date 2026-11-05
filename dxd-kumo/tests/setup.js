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
