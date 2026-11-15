import { act, cleanup, render, screen, waitFor } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TimeseriesChart from '../src/lib/custom/TimeseriesChart.svelte';
import TimeseriesTooltip from '../src/lib/custom/TimeseriesTooltip.svelte';

afterEach(cleanup);

const createMockChart = () => ({
  setOption: vi.fn(),
  dispatchAction: vi.fn(),
  on: vi.fn(),
  off: vi.fn(),
  resize: vi.fn(),
  dispose: vi.fn(),
  convertFromPixel: vi.fn(),
});

const createMockEcharts = (mockChart = createMockChart()) => ({
  init: vi.fn(() => mockChart),
});

const getHandler = (mockChart, event) =>
  mockChart.on.mock.calls.find((call) => call[0] === event)?.[1];

describe('TimeseriesChart', () => {
  it('formats tooltip timestamps in the browser locale and time zone by default', async () => {
    const mockChart = createMockChart();
    const timestamp = Date.UTC(2026, 8, 18, 12, 34, 56);

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [
        {
          name: 'Requests',
          color: '#4290F0',
          data: [[timestamp, 10]],
        },
      ],
    });

    const updateAxisPointer = getHandler(mockChart, 'updateaxispointer');
    expect(updateAxisPointer).toBeTypeOf('function');

    await act(() => updateAxisPointer({ axesInfo: [{ value: timestamp }] }));

    const expected = new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(timestamp);
    expect(await screen.findByText(expected)).not.toBeNull();
  });

  it('uses a custom UTC formatter and updates an open tooltip when it changes', async () => {
    const mockChart = createMockChart();
    const timestamp = Date.UTC(2026, 8, 18, 12, 34, 56);
    const data = [
      {
        name: 'Requests',
        color: '#4290F0',
        data: [[timestamp, 10]],
      },
    ];
    const utcFormatter = (value) =>
      new Intl.DateTimeFormat(undefined, {
        timeZone: 'UTC',
        dateStyle: 'medium',
        timeStyle: 'medium',
      }).format(value);

const { rerender } = render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data,
      tooltipTimestampFormat: () => 'Original time zone',
    });

    const updateAxisPointer = getHandler(mockChart, 'updateaxispointer');
    expect(updateAxisPointer).toBeTypeOf('function');

    await act(() => updateAxisPointer({ axesInfo: [{ value: timestamp }] }));
    expect(await screen.findByText('Original time zone')).not.toBeNull();

    // The chart instance stays mounted, so ECharts events keep firing into the
    // same handlers after the props update.
    await act(() =>
      rerender({
        echarts: createMockEcharts(mockChart),
        data,
        tooltipTimestampFormat: utcFormatter,
      }),
    );
    await act(() => updateAxisPointer({ axesInfo: [{ value: timestamp }] }));

    expect(await screen.findByText(utcFormatter(timestamp))).not.toBeNull();
    expect(screen.queryByText('Original time zone')).toBeNull();
  });

  it('uses the custom timestamp formatter for marker tooltips', async () => {
    const mockChart = createMockChart();
    const timestamp = Date.UTC(2026, 8, 18, 12, 34, 56);
    const marker = { timestamp, label: 'Deployment' };
    const tooltipTimestampFormat = vi.fn(
      (value) => `UTC: ${new Date(value).toISOString()}`,
    );

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [],
      markers: [marker],
      tooltipTimestampFormat,
    });

    const mouseover = getHandler(mockChart, 'mouseover');
    expect(mouseover).toBeTypeOf('function');

    await act(() =>
      mouseover({
        componentType: 'markLine',
        data: { tooltip: { marker: { ...marker, markers: [marker] } } },
      }),
    );

    expect(
      await screen.findByText(`UTC: ${new Date(timestamp).toISOString()}`),
    ).not.toBeNull();
    expect(tooltipTimestampFormat).toHaveBeenCalledWith(timestamp);
  });

  it('leaves the y-axis interval unconstrained by default', async () => {
    const mockChart = createMockChart();

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [],
    });

    await waitFor(() =>
      expect(mockChart.setOption).toHaveBeenCalledWith(
        expect.objectContaining({
          yAxis: expect.not.objectContaining({
            minInterval: expect.anything(),
          }),
        }),
        expect.anything(),
      ),
    );
  });

  it('passes yAxisMinInterval to ECharts', async () => {
    const mockChart = createMockChart();

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [],
      yAxisMinInterval: 1,
    });

    await waitFor(() =>
      expect(mockChart.setOption).toHaveBeenCalledWith(
        expect.objectContaining({
          yAxis: expect.objectContaining({ minInterval: 1 }),
        }),
        expect.anything(),
      ),
    );
  });

  it('hides overlapping x-axis labels by default and supports disabling it', async () => {
    const mockChart = createMockChart();

const { rerender } = render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [],
    });

    await waitFor(() =>
      expect(mockChart.setOption).toHaveBeenLastCalledWith(
        expect.objectContaining({
          xAxis: expect.objectContaining({
            axisLabel: expect.objectContaining({ hideOverlap: true }),
          }),
        }),
        expect.anything(),
      ),
    );

    await act(() =>
      rerender({
        echarts: createMockEcharts(mockChart),
        data: [],
        xAxisHideLabelOverlap: false,
      }),
    );

    await waitFor(() =>
      expect(mockChart.setOption).toHaveBeenLastCalledWith(
        expect.objectContaining({
          xAxis: expect.objectContaining({
            axisLabel: expect.objectContaining({ hideOverlap: false }),
          }),
        }),
        expect.anything(),
      ),
    );
  });

  it('does not reserve footer space for an empty string', () => {
    const { container } = render(TimeseriesTooltip, {
      state: { type: 'series', ts: 1, rows: [], hiddenCount: 0 },
      formatTimestamp: () => 'Now',
      footer: '',
    });

    expect(container.querySelector('.text-kumo-subtle')).toBeNull();
  });

  it('closes the tooltip when leaving the chart after a context menu interaction', async () => {
    const mockChart = createMockChart();

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [
        {
          name: 'Requests',
          color: '#4290F0',
          data: [[1, 10]],
        },
      ],
    });

    const updateAxisPointer = getHandler(mockChart, 'updateaxispointer');
    expect(updateAxisPointer).toBeTypeOf('function');

    await act(() => updateAxisPointer({ axesInfo: [{ value: 1 }] }));
    expect(await screen.findByText('Requests')).not.toBeNull();

    const trigger = document.querySelector('.relative.w-full');
    expect(trigger).toBeInstanceOf(HTMLElement);

    trigger.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true }));
    expect(screen.queryByText('Requests')).not.toBeNull();

    await act(() => updateAxisPointer({ axesInfo: [{ value: 1 }] }));
    expect(await screen.findByText('Requests')).not.toBeNull();

    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 100, 100),
    );
    window.dispatchEvent(new MouseEvent('mousemove', { clientX: 101, clientY: 50 }));

    await waitFor(() => expect(screen.queryByText('Requests')).toBeNull());
  });

  it('renders supplemental content below series values in every tooltip', async () => {
    const mockChart = createMockChart();
    const marker = { timestamp: 1, label: 'Deployment' };

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [
        {
          name: 'Requests',
          color: '#4290F0',
          data: [[1, 10]],
        },
      ],
      markers: [marker],
      tooltipFooter: 'Five-minute rolling window',
    });

    const updateAxisPointer = getHandler(mockChart, 'updateaxispointer');
    expect(updateAxisPointer).toBeTypeOf('function');

    await act(() => updateAxisPointer({ axesInfo: [{ value: 1 }] }));

    const row = await screen.findByText('Requests');
    const footer = screen.getByText('Five-minute rolling window');
    expect(
      row.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(footer.className).toContain('text-kumo-subtle');

    const mouseover = getHandler(mockChart, 'mouseover');
    expect(mouseover).toBeTypeOf('function');

    await act(() =>
      mouseover({
        componentType: 'markLine',
        data: { tooltip: { marker: { ...marker, markers: [marker] } } },
      }),
    );

    expect(await screen.findByText('Deployment')).not.toBeNull();
    expect(screen.getByText('Five-minute rolling window')).not.toBeNull();
    expect(
      screen
        .getByText('Requests')
        .compareDocumentPosition(screen.getByText('Five-minute rolling window')) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('reactivates brush-to-zoom after a notMerge option update', async () => {
    const mockChart = createMockChart();
    const onTimeRangeChange = vi.fn();
    const optionUpdateBehavior = { notMerge: true };

const { rerender } = render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [
        {
          name: 'Requests',
          color: '#4290F0',
          data: [[1, 10]],
        },
      ],
      markers: [{ timestamp: 1, label: 'Deployment' }],
      onTimeRangeChange,
      optionUpdateBehavior,
    });

    await waitFor(() =>
      expect(mockChart.dispatchAction).toHaveBeenCalledWith({
        type: 'takeGlobalCursor',
        key: 'brush',
        brushOption: {
          brushType: 'lineX',
          brushMode: 'single',
        },
      }),
    );
    mockChart.dispatchAction.mockClear();

    await act(() =>
      rerender({
        echarts: createMockEcharts(mockChart),
        data: [
          {
            name: 'Requests',
            color: '#4290F0',
            data: [
              [1, 10],
              [2, 20],
            ],
          },
        ],
        markers: [{ timestamp: 1, label: 'Deployment' }],
        onTimeRangeChange,
        optionUpdateBehavior,
      }),
    );

    await waitFor(() =>
      expect(mockChart.dispatchAction).toHaveBeenCalledWith({
        type: 'takeGlobalCursor',
        key: 'brush',
        brushOption: {
          brushType: 'lineX',
          brushMode: 'single',
        },
      }),
    );
  });

  it.each([
    ['without markers', undefined],
    ['with markers', [{ timestamp: 1, label: 'Deployment' }]],
  ])('renders large multi-series datasets %s', async (_, markers) => {
    const mockChart = createMockChart();
    const points = Array.from({ length: 150_000 }, (_, i) => [i, i]);

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [
        { name: 'Requests', color: '#4290F0', data: points },
        { name: 'Errors', color: '#F04242', data: points },
      ],
      markers,
    });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
  });

  it('keeps the tooltip in sync with legend selection', async () => {
    const mockChart = createMockChart();
    const timestamp = 1_000_000;

    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [
        { name: 'Requests', color: '#4290F0', data: [[timestamp, 10]] },
        { name: 'Errors', color: '#F04242', data: [[timestamp, 5]] },
      ],
      enableLegendSelection: true,
    });

    const updateAxisPointer = getHandler(mockChart, 'updateaxispointer');
    expect(updateAxisPointer).toBeTypeOf('function');

    await act(() => updateAxisPointer({ axesInfo: [{ value: timestamp }] }));
    expect(await screen.findByText('Requests')).not.toBeNull();
    expect(screen.getByText('Errors')).not.toBeNull();

    const legendSelectChanged = getHandler(mockChart, 'legendselectchanged');
    expect(legendSelectChanged).toBeTypeOf('function');

    // Hide "Requests" through the hidden legend, then move the axis pointer:
    // the tooltip must drop the hidden series.
    await act(() =>
      legendSelectChanged({ name: 'Requests', selected: { Requests: false, Errors: true } }),
    );
    await act(() => updateAxisPointer({ axesInfo: [{ value: timestamp }] }));

    await waitFor(() => expect(screen.queryByText('Requests')).toBeNull());
    expect(screen.getByText('Errors')).not.toBeNull();
  });

  // Regression: `getChart` used to be a plain <script> function, so `bind:this`
  // exposed `undefined` and every docs demo that dispatches legend actions
  // (charts index "Read latency", timeseries "Legend Click") silently no-oped.
  it('exposes the live ECharts instance via the exported getChart()', async () => {
    const mockChart = createMockChart();
    const component = render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [{ name: 'Requests', color: '#4290F0', data: [[Date.UTC(2026, 8, 18), 10]] }],
    });

    expect(component.component.getChart).toBeTypeOf('function');
    await waitFor(() => expect(component.component.getChart()).toBe(mockChart));
  });

  it('registers the hidden legend when enableLegendSelection is set', async () => {
    const mockChart = createMockChart();
    render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      enableLegendSelection: true,
      data: [{ name: 'Requests', color: '#4290F0', data: [[Date.UTC(2026, 8, 18), 10]] }],
    });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
    const option = mockChart.setOption.mock.calls.at(-1)[0];
    expect(option.legend).toEqual({ show: false });
  });

  // Regression: `tooltipStyle` used to be an object bound with `style={...}`,
  // which Svelte never applied here, so the tooltip stayed pinned at the
  // container's top-left corner instead of following the cursor.
  it('positions the tooltip with an inline style that follows the cursor', async () => {
    const mockChart = createMockChart();
    const timestamp = Date.UTC(2026, 8, 18, 12, 0, 0);

    const { container } = render(TimeseriesChart, {
      echarts: createMockEcharts(mockChart),
      data: [{ name: 'Requests', color: '#4290F0', data: [[timestamp, 10]] }],
    });

    // jsdom reports zero layout by default; give the container a real box so the
    // collision math has something to work with.
    const root = container.querySelector('.relative.w-full');
    expect(root).not.toBeNull();
    root.getBoundingClientRect = () => ({
      x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 300,
      width: 800, height: 300, toJSON: () => ({}),
    });

    const updateAxisPointer = getHandler(mockChart, 'updateaxispointer');
    expect(updateAxisPointer).toBeTypeOf('function');
    await act(() => updateAxisPointer({ axesInfo: [{ value: timestamp }] }));

    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip.getAttribute('style')).toContain('position: absolute');

    await act(() =>
      root.dispatchEvent(
        new MouseEvent('mousemove', { clientX: 400, clientY: 120, bubbles: true }),
      ),
    );

    // A cursor at x=400 with the tooltip flipped right lands at 400 + 12px.
    await waitFor(() => expect(tooltip.getAttribute('style')).toContain('left: 412px'));
  });
});
