import { render, fireEvent } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import DatePicker from '../src/lib/custom/DatePicker.svelte';

const renderDropdown = () =>
  render(DatePicker, {
    mode: 'single',
    captionLayout: 'dropdown',
    startMonth: new Date(2000, 0),
    endMonth: new Date(2030, 11),
  });

describe('DatePicker year autocomplete (dropdown caption layout)', () => {
  it('renders the year combobox instead of a plain select', () => {
    const { container } = renderDropdown();
    const input = container.querySelector('input[aria-label="Select year"]');
    expect(input).toBeTruthy();
    expect(container.querySelector('select[aria-label="Select year"]')).toBe(null);
  });

  it('filters the year list as the operator types', async () => {
    const { container } = renderDropdown();
    const input = container.querySelector('input[aria-label="Select year"]');
    await fireEvent.focus(input);
    await fireEvent.input(input, { target: { value: '201' } });
    const options = [...container.querySelectorAll('[role="option"] button')];
    expect(options.length).toBeGreaterThan(0);
    for (const o of options) expect(o.textContent).toContain('201');
  });

  it('jumps to the typed year on Enter', async () => {
    const { container } = renderDropdown();
    const input = container.querySelector('input[aria-label="Select year"]');
    await fireEvent.focus(input);
    await fireEvent.input(input, { target: { value: '2020' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(input.value).toBe('2020');
    const days = [...container.querySelectorAll('[data-kumo-part="month_grid"] button')];
    expect(days.some((d) => d.getAttribute('aria-label').includes('2020'))).toBe(true);
  });

  it('closes without changing year on Escape', async () => {
    const { container } = renderDropdown();
    const input = container.querySelector('input[aria-label="Select year"]');
    const before = input.value;
    await fireEvent.focus(input);
    await fireEvent.input(input, { target: { value: '203' } });
    await fireEvent.keyDown(input, { key: 'Escape' });
    expect(input.value).toBe(before);
    expect(container.querySelector('[role="listbox"]')).toBe(null);
  });
});
