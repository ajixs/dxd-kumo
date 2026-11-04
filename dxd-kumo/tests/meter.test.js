import { render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Meter from '../src/lib/custom/Meter.svelte';

describe('Meter accessibility', () => {
  it('keeps an accessible name when label is omitted', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(Meter, { value: 25 });

    expect(screen.getByRole('meter', { name: 'Meter' })).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('label'));
  });
});
