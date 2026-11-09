// Port of upstream packages/kumo/src/components/chart/Maps.test.tsx, adapted
// to Svelte 5 + @testing-library/svelte. Canvas rendering is covered by
// mocking the echarts core module exactly like upstream; GlobeMap is pure SVG
// and is exercised directly.
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushSync, mount, unmount as svelteUnmount } from 'svelte';
import GlobeMap from '../src/lib/custom/GlobeMap.svelte';
import { BubbleMap, ChoroplethMap } from '../src/lib/custom/Maps.svelte';
import { createProps } from './maps-props.svelte.js';

afterEach(cleanup);

const createMockChart = () => ({
  setOption: vi.fn(),
  on: vi.fn(),
  off: vi.fn(),
  resize: vi.fn(),
  dispose: vi.fn(),
});

const createMockEcharts = (mockChart = createMockChart()) => ({
  init: vi.fn(() => mockChart),
  registerMap: vi.fn(),
});

const geoJson = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'US',
      properties: { name: 'United States' },
      geometry: { type: 'Polygon', coordinates: [] },
    },
  ],
};

const data = [
  { city: 'San Francisco', lat: 37.77, lon: -122.42, requests: 10 },
  { city: 'London', lat: 51.5, lon: -0.12, requests: 20 },
];

// jsdom lacks PointerEvent in some versions; dispatch with the needed fields.
function pointerEvent(type, init = {}) {
  const EventCtor =
    typeof PointerEvent !== 'undefined' ? PointerEvent : MouseEvent;
  const event = new EventCtor(type, { bubbles: true, ...init });
  if (!('isPrimary' in event) && init.isPrimary !== undefined) {
    Object.defineProperty(event, 'isPrimary', {
      value: init.isPrimary,
      configurable: true,
    });
  }
  return event;
}

describe('GlobeMap', () => {
  it('renders an accessible SVG globe without ECharts', async () => {
    const onMarkerClick = vi.fn();
    render(GlobeMap, {
      markers: [
        {
          name: 'London',
          description: 'Availability location',
          latitude: 51.5,
          longitude: -0.12,
        },
      ],
      showGraticule: true,
      onMarkerClick,
      'aria-label': 'Traffic globe',
    });

    const globe = screen.getByLabelText('Traffic globe');
    expect(globe.tagName).toBe('svg');
    expect(screen.getByRole('group', { name: 'Traffic globe' })).toBe(globe);
    expect(globe.getAttribute('aria-describedby')).toBeTruthy();
    expect(globe.querySelectorAll('path').length).toBeGreaterThan(3);
    const landPath = globe
      .querySelector('[data-land-style="hatched"]')
      ?.getAttribute('d');
    expect(landPath).toContain('L');
    expect(landPath?.match(/M/g)?.length).toBeGreaterThan(100);
    const sphereClip = globe.querySelector('clipPath');
    expect(sphereClip).not.toBeNull();
    expect(landPath).toBeTruthy();
    expect(
      globe
        .querySelector('[data-land-style="hatched"]')
        ?.getAttribute('clip-path'),
    ).toBe(`url(#${sphereClip?.id})`);
    expect(globe.querySelectorAll('circle')).toHaveLength(1);
    expect(globe.querySelector('pattern')).toBeNull();
    expect(globe.querySelector('.stroke-kumo-base')).not.toBeNull();

    await fireEvent.keyDown(screen.getByRole('button', { name: 'London: Availability location' }), {
      key: 'Enter',
    });
    expect(onMarkerClick).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'London' }),
    );
  });

  it('updates rotation while dragging', async () => {
    const onUserRotationChange = vi.fn();
    render(GlobeMap, {
      'aria-label': 'Draggable globe',
      onUserRotationChange,
    });
    const globe = screen.getByLabelText('Draggable globe');
    const land = globe.querySelector('[data-land-style="hatched"]');
    const initialPath = land?.getAttribute('d');

    await fireEvent(
      globe,
      pointerEvent('pointerdown', {
        pointerId: 1,
        clientX: 100,
        clientY: 100,
        button: 0,
        isPrimary: true,
      }),
    );
    await fireEvent(
      globe,
      pointerEvent('pointermove', { pointerId: 1, clientX: 140, clientY: 100 }),
    );

    await waitFor(() => expect(land?.getAttribute('d')).not.toBe(initialPath));
    expect(onUserRotationChange).toHaveBeenCalledWith([2, -20, 0]);
  });

  it('supports keyboard rotation', async () => {
    const onUserRotationChange = vi.fn();
    render(GlobeMap, {
      'aria-label': 'Keyboard globe',
      onUserRotationChange,
    });
    const globe = screen.getByRole('group', { name: 'Keyboard globe' });

    await fireEvent.keyDown(globe, { key: 'ArrowRight' });
    await fireEvent.keyDown(globe, { key: 'ArrowUp' });

    expect(onUserRotationChange).toHaveBeenNthCalledWith(1, [0, -20, 0]);
    expect(onUserRotationChange).toHaveBeenNthCalledWith(2, [0, -10, 0]);
  });

  it('does not expose informational markers as buttons', () => {
    const { container, getByRole, queryByRole } = render(GlobeMap, {
      markers: [{ name: 'London', latitude: 51.5, longitude: -0.12 }],
    });

    expect(queryByRole('button', { name: /London:/ })).toBeNull();
    const marker = container.querySelector('[data-globe-marker]');
    expect(marker?.getAttribute('aria-hidden')).toBe('true');
    expect(marker?.getAttribute('tabindex')).toBeNull();
    expect(
      getByRole('list', { name: 'Interactive globe map locations' })
        .textContent,
    ).toContain('London: 51.50, -0.12');
  });

  it('renders markers above the outline and fades them at the horizon', () => {
    const { container } = render(GlobeMap, {
      defaultRotation: [0, 0, 0],
      markers: [{ name: 'Edge', latitude: 0, longitude: 80 }],
    });
    const outline = container.querySelector('[data-globe-outline]');
    const marker = container.querySelector('[data-globe-marker]');
    const opacity = Number(marker?.getAttribute('opacity'));

    expect(outline?.nextElementSibling).toBe(marker);
    expect(opacity).toBeGreaterThan(0);
    expect(opacity).toBeLessThan(1);
  });

  it('calls onMarkerClick when a marker is clicked', async () => {
    const onMarkerClick = vi.fn();
    render(GlobeMap, {
      markers: [{ name: 'London', latitude: 51.5, longitude: -0.12 }],
      onMarkerClick,
    });

    await fireEvent.click(screen.getByRole('button', { name: /London:/ }));
    expect(onMarkerClick).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'London' }),
    );
  });
});

describe('BubbleMap', () => {
  const baseProps = {
    geoJson,
    data,
    lng: 'lon',
    lat: 'lat',
    name: 'city',
    value: 'requests',
  };

  it('reuses the generated map name across remounts for the same GeoJSON', () => {
    const mockEcharts = createMockEcharts();

    const first = render(BubbleMap, { echarts: mockEcharts, ...baseProps });
    first.unmount();

    render(BubbleMap, { echarts: mockEcharts, ...baseProps });

    expect(mockEcharts.registerMap).toHaveBeenCalledTimes(2);
    expect(mockEcharts.registerMap.mock.calls[0][0]).toBe(
      mockEcharts.registerMap.mock.calls[1][0],
    );
  });

  it('sanitizes custom map names before registering them', () => {
    const mockEcharts = createMockEcharts();

    render(BubbleMap, {
      echarts: mockEcharts,
      ...baseProps,
      mapName: 'world:traffic/map',
    });

    expect(mockEcharts.registerMap).toHaveBeenCalledWith(
      'world-traffic-map',
      geoJson,
    );
  });

  it('registers the map before the first setOption runs', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    render(BubbleMap, { echarts: mockEcharts, ...baseProps });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
    expect(mockEcharts.registerMap.mock.invocationCallOrder[0]).toBeLessThan(
      mockChart.setOption.mock.invocationCallOrder[0],
    );
  });

  it('uses bubbleSize when provided', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    render(BubbleMap, {
      echarts: mockEcharts,
      ...baseProps,
      bubbleSize: (value) => value / 2,
    });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
    const options = mockChart.setOption.mock.calls[0][0];

    expect(options.series[0].data[0].symbolSize).toBe(5);
    expect(options.series[0].data[1].symbolSize).toBe(10);
  });

  it('scales bubble radius by value between minRadius and maxRadius', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    render(BubbleMap, { echarts: mockEcharts, ...baseProps, minRadius: 4, maxRadius: 9 });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
    const options = mockChart.setOption.mock.calls[0][0];

    // value 10 of vmax 20 -> sqrt(0.5) of the radius range.
    expect(options.series[0].data[0].symbolSize).toBeCloseTo(
      4 + Math.sqrt(0.5) * 5,
      5,
    );
    expect(options.series[0].data[1].symbolSize).toBe(9);
  });

  it('embeds the geo land base only on the first option application', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    // Mount directly with granular reactive props: a data-only update must not
    // re-send the geo config (it would reset a roamed/zoomed view), mirroring
    // upstream appliedGeoRef semantics.
    const target = document.createElement('div');
    document.body.appendChild(target);
    const props = createProps({ echarts: mockEcharts, ...baseProps });
    const component = mount(BubbleMap, { target, props });
    try {
      flushSync();
      await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
      expect(mockChart.setOption.mock.calls[0][0].geo).toBeDefined();
      expect(mockChart.setOption.mock.calls[0][0].geo.map).toBe(
        mockEcharts.registerMap.mock.calls[0][0],
      );

      props.data = [
        ...data,
        { city: 'Tokyo', lat: 35.68, lon: 139.69, requests: 30 },
      ];
      flushSync();
      await waitFor(() =>
        expect(mockChart.setOption.mock.calls.length).toBeGreaterThan(1),
      );
      expect(mockChart.setOption.mock.calls.at(-1)[0].geo).toBeUndefined();
    } finally {
      svelteUnmount(component);
      target.remove();
    }
  });

  it('forwards the ECharts instance via getChart()', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    const rendered = render(BubbleMap, { echarts: mockEcharts, ...baseProps });

    await waitFor(() => expect(rendered.component.getChart()).toBe(mockChart));

    rendered.unmount();

    expect(rendered.component.getChart()).toBeNull();
  });
});

describe('ChoroplethMap', () => {
  const countries = [
    { country: 'United States', requests: 4200 },
    { country: 'Germany', requests: 3100 },
  ];

  it('registers the geojson and builds a continuous visualMap from the data', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    render(ChoroplethMap, {
      echarts: mockEcharts,
      geoJson,
      data: countries,
      name: 'country',
      value: 'requests',
    });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
    expect(mockEcharts.registerMap).toHaveBeenCalledTimes(1);

    const options = mockChart.setOption.mock.calls[0][0];
    expect(options.visualMap.type).toBe('continuous');
    expect(options.visualMap.min).toBe(3100);
    expect(options.visualMap.max).toBe(4200);
    expect(options.visualMap.inRange.color).toEqual([
      '#C8DEFB',
      '#8FBDF6',
      '#4290F0',
      '#1E60BE',
      '#0A3A7A',
    ]);
    expect(options.series[0].type).toBe('map');
    expect(options.series[0].data).toEqual([
      { name: 'United States', value: 4200, datum: countries[0] },
      { name: 'Germany', value: 3100, datum: countries[1] },
    ]);
    // The view config (zoom/center/projection) is embedded on first apply.
    expect(options.series[0].zoom).toBe(1.25);
  });

  it('honours explicit min/max and noDataColor overrides', async () => {
    const mockChart = createMockChart();
    const mockEcharts = createMockEcharts(mockChart);

    render(ChoroplethMap, {
      echarts: mockEcharts,
      geoJson,
      data: countries,
      name: 'country',
      value: 'requests',
      min: 0,
      max: 10000,
      noDataColor: '#123456',
    });

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());
    const options = mockChart.setOption.mock.calls[0][0];
    expect(options.visualMap.min).toBe(0);
    expect(options.visualMap.max).toBe(10000);
    expect(options.series[0].itemStyle.areaColor).toBe('#123456');
  });
});
