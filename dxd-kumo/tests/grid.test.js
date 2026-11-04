import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import GridContextFixture from './fixtures/GridContextFixture.svelte';

describe('GridItem', () => {
  it('inherits the parent grid variant and mobile divider behavior', () => {
    render(GridContextFixture);
    const item = screen.getByTestId('grid-item');

    expect(item).toHaveClass('border-b', 'border-kumo-hairline', 'pb-8');
    expect(item).not.toHaveClass('grid');
  });
});
