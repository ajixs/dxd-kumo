import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import DateRangePicker from '../src/lib/custom/DateRangePicker.svelte';

describe('DateRangePicker (deprecated alias)', () => {
  it('renders a DatePicker in range mode', () => {
    const { container } = render(DateRangePicker);
    const picker = container.querySelector('[data-kumo-component="DatePicker"]');
    expect(picker).toBeTruthy();
  });

  it('shows exactly one month by default', () => {
    const { container } = render(DateRangePicker);
    const months = container.querySelectorAll('table');
    expect(months.length).toBe(1);
  });
});
