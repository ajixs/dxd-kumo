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
