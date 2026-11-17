import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/svelte';
import { tick } from 'svelte';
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

  it('meng-apply size variant "sm" (shell h-6 rounded-md, thumb w-4 rounded)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50, size: 'sm' } });
    const shell = container.querySelector('.bg-kumo-recessed');
    expect(shell).toBeInTheDocument();
    expect(shell?.classList.toString()).toContain('h-6');
    expect(shell?.classList.toString()).toContain('rounded-md');
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb?.classList.toString()).toContain('w-4');
    expect(thumb?.classList.toString()).toContain('rounded');
    const indicator = container.querySelector('[data-slider-range]');
    expect(indicator?.classList.toString()).toContain('rounded');
    expect(indicator?.classList.toString()).not.toContain('rounded-md');
  });

  it('indicator dirender SEBELUM thumb (grip thumb menimpa fill)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 40 } });
    const root = container.querySelector('[data-slider-root]');
    const first = root?.children[0];
    expect(first?.hasAttribute('data-slider-range')).toBe(true);
    const thumb = container.querySelector('[role="slider"]');
    expect(first).not.toBe(thumb);
  });

  it('indicator punya tinggi penuh (bits-ui default 0 → shell kosong)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50 } });
    const indicator = container.querySelector('[data-slider-range]');
    expect(indicator).toBeInTheDocument();
    expect(indicator?.classList.toString()).toContain('h-full');
    expect(indicator?.classList.toString()).toContain('rounded-md');
  });

  it('meng-apply size variant "base" (default, shell h-8 rounded-lg)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50 } });
    const shell = container.querySelector('.bg-kumo-recessed');
    expect(shell?.classList.toString()).toContain('h-8');
    expect(shell?.classList.toString()).toContain('rounded-lg');
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb?.classList.toString()).toContain('w-4');
  });

  it('men-render label di atas shell', () => {
    const { container } = render(Slider, {
      props: { min: 0, max: 100, defaultValue: 50, label: 'Volume' }
    });
    const label = container.querySelector('.font-medium.text-kumo-default');
    expect(label).toBeInTheDocument();
    expect(label?.textContent).toBe('Volume');
  });

  it('men-render min/max labels di bawah shell', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50 } });
    const minmax = container.querySelector('.justify-between');
    expect(minmax).toBeInTheDocument();
    expect(minmax?.textContent?.replace(/\s/g, '')).toBe('0100');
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

  it('men-render thumb label dengan nilai yang diformat (percent)', () => {
    // Nilai diformat APA ADANYA, sama seperti upstream
    // (`new Intl.NumberFormat(locale, format)`). `Intl` percent memang memakan
    // fraksi 0-1, jadi skala 0-1 adalah yang dipakai dokumentasi.
    //
    // Test ini dulu memakai min=0 max=100 defaultValue=75 dan mengharap "75%",
    // yang berarti port membagi nilai dengan 100 lebih dulu. Pembagian itu tidak
    // ada di upstream dan membuat demo resmi di halaman (min=0 max=1,
    // value=0.25) menampilkan "0%" bukan "25%". Aturannya dihapus, dan test-nya
    // mengikuti skala yang benar-benar dipakai dokumentasi.
    const { container } = render(Slider, {
      props: {
        min: 0,
        max: 1,
        step: 0.05,
        defaultValue: 0.25,
        format: { style: 'percent', maximumFractionDigits: 0 }
      }
    });
    const output = container.querySelector('output');
    expect(output).toBeInTheDocument();
    expect(output?.textContent).toBe('25%');
  });

  it('men-render thumb label nilai mentah bila tanpa format', () => {
    const { container } = render(Slider, {
      props: { min: 0, max: 100, defaultValue: 42 }
    });
    const output = container.querySelector('output');
    expect(output?.textContent).toBe('42');
  });

  it('tidak memanggil onValueChange saat render awal', () => {
    const fn = vi.fn();
    render(Slider, {
      props: { min: 0, max: 100, defaultValue: 50, onValueChange: fn }
    });
    expect(fn).not.toHaveBeenCalled();
  });

  it('disabled slider: aria-disabled true + data-disabled di wrapper', () => {
    const { container, getAllByRole } = render(Slider, {
      props: { min: 0, max: 100, defaultValue: 50, disabled: true }
    });
    const slider = getAllByRole('slider')[0];
    expect(slider).toHaveAttribute('aria-disabled', 'true');
    const wrapper = container.querySelector('.data-disabled\\:opacity-50');
    expect(wrapper).toHaveAttribute('data-disabled');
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
    const output = container.querySelector('output');
    expect(output?.textContent).toBe('33 units');
  });

  it('range slider: indicator punya -ml-2 pl-2 (box-content multiple)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: [20, 80] } });
    const range = container.querySelector('[data-slider-range]');
    expect(range?.classList.toString()).toContain('-ml-2');
    expect(range?.classList.toString()).toContain('pl-2');
  });

  it('single slider: indicator punya pr-2 (box-content single)', () => {
    const { container } = render(Slider, { props: { min: 0, max: 100, defaultValue: 50 } });
    const range = container.querySelector('[data-slider-range]');
    expect(range?.classList.toString()).toContain('pr-2');
    expect(range?.classList.toString()).not.toContain('-ml-2');
  });
});
