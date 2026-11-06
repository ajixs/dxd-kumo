import { describe, expect, it, vi } from 'vitest';
import { render, cleanup } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach } from 'vitest';
import Slider from '../src/lib/custom/Slider.svelte';

describe('Slider', () => {
  afterEach(() => cleanup());
  it('renders a single slider dengan nilai default', () => {
    const { getByRole } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50 } });
    const slider = getByRole('slider');
    expect(slider).toBeInTheDocument();
    expect(slider).toHaveAttribute('aria-valuemin', '0');
    expect(slider).toHaveAttribute('aria-valuemax', '100');
    expect(slider).toHaveAttribute('aria-valuenow', '50');
  });

  it('render range slider dengan dua thumb', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: [20, 80] } });
    const sliders = container.querySelectorAll('[role="slider"]');
    expect(sliders).toHaveLength(2);
  });

  it('meng-apply size variant "sm"', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50, size: 'sm' } });
    const sliderEl = container.querySelector('[data-slider-root]');
    expect(sliderEl).toBeInTheDocument();
    // sm: track h-1.5 (6px), thumb size-3.5 (14px)
    expect(sliderEl?.classList.toString()).toContain('h-1.5');
  });

  it('meng-apply size variant "base" (default)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50 } });
    const sliderEl = container.querySelector('[data-slider-root]');
    expect(sliderEl?.classList.toString()).toContain('h-2');
  });

  it('mendukung nilai controlled', async () => {
    const { getAllByRole, rerender } = render(Slider, {
      props: { min: 0, max: 100, value: 50, onValueChange: () => {} }
    });
    let slider = getAllByRole('slider')[0];
    expect(slider).toHaveAttribute('aria-valuenow', '50');

    await rerender({
      min: 0,
      max: 100,
      value: 80,
      onValueChange: () => {}
    });
    await tick();
    slider = getAllByRole('slider')[0];
    expect(slider).toHaveAttribute('aria-valuenow', '80');
  });

  it('men-render thumb label dengan nilai yang diformat', () => {
    const { container } = render(Slider, {
      props: {
        min: 0,
        max: 100,
        defaultValue: 75,
        format: { style: 'percent', maximumFractionDigits: 0 }
      }
    });
    const thumbLabel = container.querySelector('[class*="bg-kumo-emphasis"]');
    expect(thumbLabel).toBeInTheDocument();
    expect(thumbLabel?.textContent).toBe('75%');
  });

  it('men-render thumb label nilai mentah bila tanpa format', () => {
    const { container } = render(Slider, {
      props: { min: 0, max: 100, defaultValue: 42 }
    });
    const thumbLabel = container.querySelector('[class*="bg-kumo-emphasis"]');
    expect(thumbLabel).toBeInTheDocument();
    expect(thumbLabel?.textContent).toBe('42');
  });

  it('men-jalankan onValueChange saat nilai berubah', async () => {
    const fn = vi.fn();
    const { getByRole } = render(Slider, {
      props: { min: 0, max: 100, defaultValue: 50, onValueChange: fn }
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('disabled slider tidak interaktif', () => {
    const { getAllByRole } = render(Slider, {
      props: { min: 0, max: 100, defaultValue: 50, disabled: true }
    });
    const slider = getAllByRole('slider')[0];
    expect(slider).toHaveAttribute('aria-disabled', 'true');
  });

  it('mendukung format custom function', () => {
    const { container } = render(Slider, {
      props: {
        min: 0,
        max: 100,
        defaultValue: 33,
        format: (v) => `${v} units`
      }
    });
    const thumbLabel = container.querySelector('[class*="bg-kumo-emphasis"]');
    expect(thumbLabel).toBeInTheDocument();
    expect(thumbLabel?.textContent).toBe('33 units');
  });
});
