import { render, cleanup } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import FieldFixture from './fixtures/FieldFixture.svelte';
import SkeletonLine from '../src/lib/custom/SkeletonLine.svelte';

afterEach(cleanup);

describe('Field wrapper parity', () => {
  it('always renders the FieldBase wrapper div, even without label/error/description', () => {
    const { container } = render(FieldFixture);

    const root = container.firstElementChild;
    expect(root).toHaveAttribute('data-kumo-component', 'Field');
    expect(root.classList.toString()).toContain('grid');
    expect(root.classList.toString()).toContain('gap-2');
  });
});

describe('SkeletonLine metrics', () => {
  it('re-randomizes shimmer metrics when the duration range changes', async () => {
    const { container, rerender } = render(SkeletonLine);
    const el = () => container.querySelector('.skeleton-line');

    const initialDuration = el()?.style.getPropertyValue('--shimmer-duration');
    expect(initialDuration).toBeTruthy();

    await rerender({
      props: { minDuration: 5, maxDuration: 5 },
    });

    expect(el()?.style.getPropertyValue('--shimmer-duration')).toBe('5.00s');
  });
});

describe('SkeletonLine sketch variant', () => {
  it('renders the sketch variant with outline and construction strokes', () => {
    const { container } = render(SkeletonLine, { variant: 'sketch' });
    const root = container.firstElementChild;
    expect(root.getAttribute('data-variant')).toBe('sketch');
    expect(root.className).toContain('relative h-2 w-(--skeleton-width)');
    // fill + 4 edge strokes + outline
    expect(root.children.length).toBe(6);
  });

  it('renders the default variant without sketch markup', () => {
    const { container } = render(SkeletonLine, {});
    const root = container.firstElementChild;
    expect(root.className).toContain('skeleton-line');
    expect(root.hasAttribute('data-variant')).toBe(false);
    expect(root.children.length).toBe(0);
  });

  it('honors blockHeight with the sketch variant', () => {
    const { container } = render(SkeletonLine, { variant: 'sketch', blockHeight: 48 });
    const wrap = container.firstElementChild;
    expect(wrap.className).toContain('flex items-center');
    expect(wrap.style.height).toBe('48px');
    expect(wrap.firstElementChild.getAttribute('data-variant')).toBe('sketch');
  });

  it('exports the STYLING/variant constants', async () => {
    const mod = await import('../src/lib/custom/skeleton-line-variants.js');
    expect(Object.keys(mod.KUMO_SKELETON_LINE_VARIANTS.variant)).toEqual(['default', 'sketch']);
    expect(mod.KUMO_SKELETON_LINE_DEFAULT_VARIANTS.variant).toBe('default');
  });
});
