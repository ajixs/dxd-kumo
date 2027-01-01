import '@testing-library/jest-dom/vitest';

// jsdom has no 2D canvas, so `getContext('2d')` returns null. ECharts/zrender
// calls it once per chart and then paints immediately, so every chart render
// throws `Cannot read properties of null (reading 'clearRect')` — hundreds of
// unhandled errors that make `vitest run` exit 1 even though every test passes.
// A no-op context is enough: the chart paints into nothing, and the tests assert
// DOM structure rather than pixels.
function noopContext() {
  const gradient = { addColorStop() {} };
  const imageData = () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 });
  return new Proxy(
    { canvas: null },
    {
      get(_target, prop) {
        switch (prop) {
          case 'measureText':
            return () => ({ width: 0, actualBoundingBoxAscent: 0, actualBoundingBoxDescent: 0 });
          case 'getImageData':
          case 'createImageData':
            return imageData;
          case 'createLinearGradient':
          case 'createRadialGradient':
            return () => gradient;
          case 'createPattern':
            return () => null;
          case 'getLineDash':
            return () => [];
          case 'getTransform':
            return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
          case 'isPointInPath':
          case 'isPointInStroke':
            return () => false;
          default:
            return () => {};
        }
      },
      set() {
        return true;
      },
    }
  );
}

if (globalThis.HTMLCanvasElement) {
  globalThis.HTMLCanvasElement.prototype.getContext = () => noopContext();
}

// jsdom has no layout engine, so every element reports clientWidth/clientHeight
// 0. ECharts sizes its canvas from those values: a 0-width container makes the
// geo/sankey coordinate transform degenerate, zrender's matrix invert returns
// null, and the crash surfaces as an unhandled "Cannot read properties of
// null (reading '0')" in echarts' coord/View.js. Give elements a non-zero
// fallback size so chart fixtures render in a well-formed state; specific
// tests that need geometry still stub getBoundingClientRect themselves.
if (globalThis.HTMLElement) {
  Object.defineProperty(globalThis.HTMLElement.prototype, 'clientWidth', {
    configurable: true,
    get() {
      return 800;
    },
  });
  Object.defineProperty(globalThis.HTMLElement.prototype, 'clientHeight', {
    configurable: true,
    get() {
      return 600;
    },
  });
}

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
