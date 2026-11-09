// EChart / ChartLegend / Color port tests (jsdom).
//
// Real ECharts rendering (canvas) does not work in jsdom, so the `echarts`
// module is stubbed with a controllable fake. The tests cover:
//   - Color.js palette values (1:1 with upstream)
//   - EChart mount lifecycle: init, setOption, resize, dispose
//   - EChart event wiring: on/off + reactive re-binding
//   - EChart option preparation (palette defaults, dangerousHtmlFormatter)
//   - ChartLegend rendering: both variants, inactive, loading, interactions

import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import EChart from '../src/lib/custom/EChart.svelte';
import EChartHost from './fixtures/EChartHost.svelte';
import ChartLegend from '../src/lib/custom/ChartLegend.svelte';
import {
  CHART_DARK_COLORS,
  CHART_LIGHT_COLORS,
  ChartPalette,
  defaultValueFormat,
  escapeHtml,
} from '../src/lib/custom/Color.js';

beforeEach(() => {
  cleanup();
});

// ---------------------------------------------------------------------------
// Color palette (1:1 values with upstream Color.ts)
// ---------------------------------------------------------------------------

describe('Color / ChartPalette', () => {
  it('exports the light categorical palette with exact values', () => {
    expect(CHART_LIGHT_COLORS).toEqual([
      '#4290F0',
      '#F5B647',
      '#E8649D',
      '#8D58EE',
      '#50C3B6',
      '#D37536',
    ]);
  });

  it('exports the dark categorical palette with exact values', () => {
    expect(CHART_DARK_COLORS).toEqual([
      '#4290F0',
      '#EEB720',
      '#E8649D',
      '#8D58EE',
      '#50C3B6',
      '#D37536',
    ]);
  });

  it('resolves semantic colors per mode', () => {
    expect(ChartPalette.semantic('Attention')).toBe('#FC574A');
    expect(ChartPalette.semantic('Attention', true)).toBe('#FC574A');
    expect(ChartPalette.semantic('Warning')).toBe('#F8A054');
    expect(ChartPalette.semantic('Success')).toBe('#00A63E');
    expect(ChartPalette.semantic('Neutral')).toBe('#B9D6FF');
    expect(ChartPalette.semantic('Neutral', true)).toBe('#8EC5FF');
    expect(ChartPalette.semantic('Disabled')).toBe('#CBCBCB');
    expect(ChartPalette.semantic('Disabled', true)).toBe('#878787');
    expect(ChartPalette.semantic('Skeleton')).toBe('#DDDDDD');
    expect(ChartPalette.semantic('Skeleton', true)).toBe('#5C5C5C');
  });

  it('resolves categorical colors and wraps around by index', () => {
    expect(ChartPalette.categorical(0)).toBe('#4290F0');
    expect(ChartPalette.categorical(1)).toBe('#F5B647');
    expect(ChartPalette.categorical(5)).toBe('#D37536');
    expect(ChartPalette.categorical(6)).toBe('#4290F0'); // wraps
    expect(ChartPalette.categorical(1, true)).toBe('#EEB720');
  });

  it('returns copies of sequential palettes', () => {
    const light = ChartPalette.sequential('blues');
    expect(light).toEqual(['#E1EAF4', '#8EBCF6', '#4290F0', '#0E58B4', '#03254F']);
    const dark = ChartPalette.sequential('blues', true);
    expect(dark).toEqual(['#03254F', '#0E58B4', '#4290F0', '#A6BFDD', '#E1EAF4']);
    // Returned arrays must not be the shared internal arrays.
    light.push('mutated');
    expect(ChartPalette.sequential('blues')).not.toContain('mutated');
  });

  it('resolves text colors per mode', () => {
    expect(ChartPalette.text('primary')).toBe('#6B7280');
    expect(ChartPalette.text('primary', true)).toBe('#9CA3AF');
    expect(ChartPalette.text('secondary')).toBe('#9CA3AF');
    expect(ChartPalette.text('secondary', true)).toBe('#6B7280');
  });

  it('returns map colors per mode', () => {
    const light = ChartPalette.mapColors();
    expect(light).toEqual({
      area: '#E5E7EB',
      bubble: '#4290F0',
      scale: ['#C8DEFB', '#8FBDF6', '#4290F0', '#1E60BE', '#0A3A7A'],
    });
    const dark = ChartPalette.mapColors(true);
    expect(dark).toEqual({
      area: '#2B2C31',
      bubble: '#4290F0',
      scale: ['#26456C', '#2C68BE', '#4290F0', '#79AEF4', '#BBD6FA'],
    });
  });

  it('formats default values and escapes HTML', () => {
    expect(defaultValueFormat(12345)).toBe('12,345');
    expect(escapeHtml(`<a href="x">&'</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;',
    );
  });
});

// ---------------------------------------------------------------------------
// Fake echarts module
// ---------------------------------------------------------------------------

function createFakeEcharts() {
  const calls = {
    init: [],
    setOption: [],
    resize: 0,
    dispose: 0,
    on: [],
    off: [],
  };

  function createInstance(el, theme) {
    const listeners = new Map();
    const instance = {
      el,
      theme,
      setOption: vi.fn((option, opts) => calls.setOption.push({ option, opts })),
      resize: vi.fn(() => {
        calls.resize += 1;
      }),
      dispose: vi.fn(() => {
        calls.dispose += 1;
      }),
      on: vi.fn((event, handler) => {
        calls.on.push(event);
        listeners.set(event, handler);
      }),
      off: vi.fn((event, handler) => {
        calls.off.push(event);
        listeners.delete(event);
      }),
      // Fire a listener (test helper)
      emit: (event, params) => listeners.get(event)?.(params),
    };
    return instance;
  }

  const module = {
    init: vi.fn((el, theme) => {
      const instance = createInstance(el, theme);
      calls.init.push(instance);
      return instance;
    }),
  };

  return { module, calls, instances: () => calls.init };
}

// jsdom has no ResizeObserver; provide a controllable stub.
let roInstances;
beforeEach(() => {
  roInstances = [];
  globalThis.ResizeObserver = class {
    constructor(cb) {
      this.cb = cb;
      this.observations = [];
      roInstances.push(this);
    }
    observe(el) {
      this.observations.push(el);
    }
    disconnect() {
      this.observations = [];
    }
    trigger() {
      this.cb([]);
    }
  };
});

// EChart mount helper — non-reactive props are passed straight through; tests
// that need post-mount updates use the reactive host in fixtures/EChartHost.svelte.
function renderChart(props = {}) {
  const fake = createFakeEcharts();
  const result = render(EChart, {
    echarts: fake.module,
    options: { series: [] },
    ...props,
  });
  return { fake, ...result };
}

// Reactive harness: renders EChartHost with mutable $state props.
function renderChartHost(props = {}) {
  const fake = createFakeEcharts();
  const result = render(EChartHost, {
    initial: { echarts: fake.module, ...props },
  });
  return { fake, ...result };
}

// ---------------------------------------------------------------------------
// EChart lifecycle
// ---------------------------------------------------------------------------

describe('EChart lifecycle', () => {
  it('initialises the chart on mount and applies options with defaults', async () => {
    const { fake, container } = renderChart();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const [instance] = fake.calls.init;
    expect(instance.el).toBe(container.firstElementChild);
    expect(instance.theme).toBeUndefined();
    expect(instance.setOption).toHaveBeenCalledTimes(1);

    const { option, opts } = fake.calls.setOption[0];
    expect(option.backgroundColor).toBe('transparent');
    expect(option.color).toBe(CHART_LIGHT_COLORS);
    expect(option.series).toEqual([]);
    expect(opts).toEqual({ notMerge: false, lazyUpdate: true });
  });

  it('applies the dark theme when isDarkMode is true', async () => {
    const { fake } = renderChart({ isDarkMode: true });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const [instance] = fake.calls.init;
    expect(instance.theme).toBe('dark');
    expect(instance.setOption.mock.calls[0][0].color).toBe(CHART_DARK_COLORS);
  });

  it('re-creates the instance when isDarkMode changes', async () => {
    const { fake, component } = renderChartHost();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const first = fake.calls.init[0];
    component.setDarkMode(true);
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(2));

    expect(fake.calls.dispose).toBe(1);
    expect(first.dispose).toHaveBeenCalled();
    expect(fake.calls.init[1].theme).toBe('dark');
  });

  it('disposes the chart on unmount', async () => {
    const { fake, unmount } = renderChart();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    unmount();
    expect(fake.calls.dispose).toBe(1);
  });

  it('re-applies setOption when options change', async () => {
    const { fake, component } = renderChartHost();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    component.setOptions({ series: [{ type: 'pie' }] });
    await vi.waitFor(() => expect(fake.calls.setOption.length).toBe(2));
    expect(fake.calls.setOption[1].option.series).toEqual([{ type: 'pie' }]);
  });

  it('honors optionUpdateBehavior overrides', async () => {
    const { fake } = renderChart({
      optionUpdateBehavior: { notMerge: true, lazyUpdate: false },
    });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));
    expect(fake.calls.setOption[0].opts).toEqual({
      notMerge: true,
      lazyUpdate: false,
    });
  });

  it('maps dangerousHtmlFormatter to formatter', async () => {
    const formatter = () => 'html';
    const { fake } = renderChart({
      options: {
        tooltip: { trigger: 'item', dangerousHtmlFormatter: formatter },
        series: [],
      },
    });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const applied = fake.calls.setOption[0].option;
    expect(applied.tooltip.formatter).toBe(formatter);
    expect(applied.tooltip.dangerousHtmlFormatter).toBeUndefined();
  });

  it('maps arrays of tooltips', async () => {
    const f1 = () => 'a';
    const f2 = () => 'b';
    const { fake } = renderChart({
      options: {
        tooltip: [
          { trigger: 'axis', dangerousHtmlFormatter: f1 },
          { trigger: 'item', dangerousHtmlFormatter: f2 },
        ],
        series: [],
      },
    });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const applied = fake.calls.setOption[0].option.tooltip;
    expect(applied).toHaveLength(2);
    expect(applied[0].formatter).toBe(f1);
    expect(applied[1].formatter).toBe(f2);
  });

  it('resizes on container resize but skips the first trigger', async () => {
    const { fake } = renderChart();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const ro = roInstances[roInstances.length - 1];
    const instance = fake.calls.init[0];
    expect(ro.observations).toHaveLength(1);

    ro.trigger(); // initial — skipped
    expect(instance.resize).not.toHaveBeenCalled();
    ro.trigger(); // real resize
    expect(fake.calls.resize).toBe(1);
  });

  it('applies height, aspectRatio, className, and aria attributes', async () => {
    const { container } = renderChart({
      height: 120,
      className: 'extra-class',
      options: { series: [], aria: { enabled: true } },
    });
    const div = container.firstElementChild;
    expect(div.getAttribute('style')).toContain('height: 120px');
    expect(div.className).toContain('w-full');
    expect(div.className).toContain('extra-class');
    expect(div.getAttribute('tabindex')).toBe('0');
    expect(div.getAttribute('role')).toBe('img');
  });

  it('uses aspect-ratio instead of height when aspectRatio is set', async () => {
    const { container } = renderChart({
      height: 300,
      aspectRatio: '16 / 9',
      options: { series: [] },
    });
    const div = container.firstElementChild;
    expect(div.getAttribute('style')).toContain('aspect-ratio: 16 / 9');
    expect(div.getAttribute('style')).not.toContain('height');
  });
});

// ---------------------------------------------------------------------------
// EChart event wiring
// ---------------------------------------------------------------------------

describe('EChart events', () => {
  it('binds onEvents handlers and unbinds them on change', async () => {
    const click = vi.fn();
    const over = vi.fn();
    const { fake, component } = renderChartHost({
      onEvents: { click, mouseover: over },
    });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const instance = fake.calls.init[0];
    expect(fake.calls.on.sort()).toEqual(['click', 'mouseover']);

    // Fire events through the fake instance.
    const params = { name: 'Series A' };
    instance.emit('click', params);
    instance.emit('mouseover', params);
    expect(click).toHaveBeenCalledWith(params);
    expect(over).toHaveBeenCalledWith(params);

    // Remove the mouseover handler — only click stays bound.
    component.setEvents({ click });
    await vi.waitFor(() => expect(fake.calls.off).toContain('mouseover'));
    expect(fake.calls.on.filter((e) => e === 'mouseover')).toHaveLength(1);
  });

  it('uses stable wrapper functions so the latest handler is called after updates', async () => {
    const first = vi.fn();
    const second = vi.fn();
    const { fake, component } = renderChartHost({ onEvents: { click: first } });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    component.setEvents({ click: second });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));

    const instance = fake.calls.init[0];
    // Wrapper keeps the same reference (no re-bind on handler swap).
    expect(fake.calls.on).toEqual(['click']);
    instance.emit('click', { name: 'X' });
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith({ name: 'X' });
  });

  it('ignores non-function onEvents entries', async () => {
    const { fake } = renderChart({
      onEvents: { click: 'not-a-function', mouseover: vi.fn() },
    });
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));
    expect(fake.calls.on).toEqual(['mouseover']);
  });
});

// ---------------------------------------------------------------------------
// getChart() public API
// ---------------------------------------------------------------------------

describe('EChart getChart()', () => {
  it('exposes the live echarts instance after mount', async () => {
    const { fake, component } = renderChart();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));
    expect(component.getChart()).toBe(fake.calls.init[0]);
  });

  it('returns null after unmount', async () => {
    const { fake, component, unmount } = renderChart();
    await vi.waitFor(() => expect(fake.calls.init.length).toBe(1));
    unmount();
    expect(component.getChart()).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// ChartLegend
// ---------------------------------------------------------------------------

describe('ChartLegend', () => {
  it('renders the large variant with name, value, and unit', () => {
    const { container } = render(ChartLegend, {
      variant: 'large',
      name: 'Requests',
      color: '#4290F0',
      value: '1,234',
      unit: 'req/s',
    });

    const root = container.firstElementChild;
    expect(root.getAttribute('role')).toBe('button');
    expect(root.className).toContain('flex-col');
    expect(root.className).toContain('min-w-42');
    expect(root.getAttribute('tabindex')).toBe('-1');

    const dot = root.querySelector('span');
    // jsdom normalizes hex colors to rgb() in inline styles.
    expect(dot.style.backgroundColor).toBe('rgb(66, 144, 240)');

    expect(root.textContent).toContain('Requests');
    expect(root.textContent).toContain('1,234');
    expect(root.textContent).toContain('req/s');
  });

  it('renders the small variant on a single row', () => {
    const { container } = render(ChartLegend, {
      variant: 'small',
      name: 'Requests',
      color: '#4290F0',
      value: '1,234',
    });

    const root = container.firstElementChild;
    expect(root.className).toContain('h-4');
    expect(root.className).toContain('items-center');
    expect(root.textContent).toContain('Requests');
    expect(root.textContent).toContain('1,234');
  });

  it('applies inactive opacity and click affordance', () => {
    const onClick = vi.fn();
    const { container } = render(ChartLegend, {
      variant: 'large',
      name: 'Latency',
      color: '#CF7EE9',
      value: '42',
      unit: 'ms',
      inactive: true,
      onClick,
    });

    const root = container.firstElementChild;
    expect(root.className).toContain('cursor-pointer');
    expect(root.getAttribute('tabindex')).toBe('0');

    const label = root.querySelector('.text-xs');
    expect(label.className).toContain('opacity-50');
    const value = root.querySelector('.text-lg');
    expect(value.className).toContain('opacity-50');

    root.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('triggers click via Enter and Space keys when interactive', () => {
    const onClick = vi.fn();
    const { container } = render(ChartLegend, {
      variant: 'small',
      name: 'X',
      color: '#000',
      value: '1',
      onClick,
    });
    const root = container.firstElementChild;

    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(onClick).toHaveBeenCalledTimes(1);
    root.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    expect(onClick).toHaveBeenCalledTimes(2);
    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }));
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('renders skeleton placeholders while loading', () => {
    const { container } = render(ChartLegend, {
      variant: 'large',
      loading: true,
    });
    const root = container.firstElementChild;
    expect(root.getAttribute('aria-hidden')).toBe('true');
    // Two skeleton lines for the large variant.
    expect(root.querySelectorAll('.skeleton-line').length).toBe(2);
  });

  it('fires pointer enter/leave handlers', () => {
    const onEnter = vi.fn();
    const onLeave = vi.fn();
    const { container } = render(ChartLegend, {
      variant: 'small',
      name: 'X',
      color: '#000',
      value: '1',
      onPointerEnter: onEnter,
      onPointerLeave: onLeave,
    });
    const root = container.firstElementChild;
    root.dispatchEvent(new PointerEvent('pointerenter'));
    root.dispatchEvent(new PointerEvent('pointerleave'));
    expect(onEnter).toHaveBeenCalledTimes(1);
    expect(onLeave).toHaveBeenCalledTimes(1);
  });
});
