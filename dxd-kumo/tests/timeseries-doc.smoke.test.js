import { render, screen, cleanup } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import TimeseriesDoc from '../src/lib/docs/TimeseriesDoc.svelte';

// echarts' CanvasRenderer logs jsdom canvas warnings; they are expected here.
afterEach(cleanup);

describe('Timeseries docs page', () => {
  it('renders every documented section', () => {
    render(TimeseriesDoc);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Timeseries Chart' }),
    ).toBeInTheDocument();

    for (const heading of [
      'Basic Line Chart',
      'Discrete Count Data',
      'Reference Markers',
      'Thresholds',
      'Custom Timestamp and Value Formats',
      'Gradient Fill',
      'Incomplete Data',
      'Time Range Selection',
      'Tooltip footer',
      'Tooltip Cursor Tracking',
      'Tooltip Boundary',
      'Bar Chart',
      'Legend Highlight',
      'Legend Click',
      'Loading State',
      'Installation',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
    }
  });
});
