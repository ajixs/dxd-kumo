// Port of upstream `packages/kumo/src/components/table/table.test.tsx`,
// adapted to the Svelte compound namespace and @testing-library/svelte.
import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/svelte';
import TableStylingFixture from './fixtures/TableStylingFixture.svelte';
import TableCheckCellFixture from './fixtures/TableCheckCellFixture.svelte';
import TableCheckHeadFixture from './fixtures/TableCheckHeadFixture.svelte';
import TableStickyFixture from './fixtures/TableStickyFixture.svelte';
import Table from '../src/lib/custom/table-compound.js';

afterEach(() => cleanup());

describe('Table styling', () => {
  it('uses alternating row backgrounds without body row borders', () => {
    const { container } = render(TableStylingFixture);

    expect(screen.getByTestId('default-row').className).toContain(
      'even:bg-kumo-elevated',
    );
    expect(screen.getByTestId('selected-row').className).not.toContain(
      'even:bg-kumo-elevated',
    );
    expect(container.querySelector('table')?.className).not.toContain(
      '[&_td]:border',
    );
  });

  it('applies the fixed layout class when layout="fixed"', () => {
    const { container } = render(Table, {
      props: { layout: 'fixed' },
    });
    const table = container.querySelector('table');
    expect(table?.className).toContain('table-fixed');
    expect(table?.className).toContain('isolate w-full');
  });

  it('applies sticky column classes on head and cell', () => {
    const { container } = render(TableStickyFixture);
    const head = container.querySelector('[data-testid="head-left"]');
    const cell = container.querySelector('[data-testid="cell-right"]');
    expect(head?.className).toContain('sticky left-0');
    expect(head?.className).toContain('z-2');
    expect(head?.className).toContain('group-data-[compact]/header:bg-kumo-elevated');
    expect(cell?.className).toContain('sticky right-0');
    expect(cell?.className).toContain('z-1');
    expect(cell?.className).toContain('bg-(--kumo-table-row-bg)');
    // The compact header marks itself with data-compact
    expect(container.querySelector('thead')?.hasAttribute('data-compact')).toBe(true);
  });
});

describe('Table.CheckCell / Table.CheckHead', () => {
  it('calls onCheckedChange with the new checked state', async () => {
    const onCheckedChange = vi.fn();
    render(TableCheckCellFixture, { onCheckedChange });

    const checkbox = screen.getByRole('checkbox');
    await fireEvent.click(checkbox);

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange.mock.calls[0][0]).toBe(true);
    // second arg is an optional event details object
    expect(onCheckedChange.mock.calls[0][1]).toBeDefined();
  });

  it('still calls the deprecated onValueChange for backward compatibility', async () => {
    const onValueChange = vi.fn();
    render(TableCheckCellFixture, { onValueChange });

    await fireEvent.click(screen.getByRole('checkbox'));

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  it('calls both onCheckedChange and onValueChange when both are provided', async () => {
    const onCheckedChange = vi.fn();
    const onValueChange = vi.fn();
    render(TableCheckHeadFixture, { onCheckedChange, onValueChange });

    await fireEvent.click(screen.getByRole('checkbox'));

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it('defaults the checkbox accessible name to "Select row" (cell) and "Select all rows" (head)', () => {
    const { container: cellContainer } = render(TableCheckCellFixture, {});
    expect(cellContainer.querySelector('[role="checkbox"]')?.getAttribute('aria-label')).toBe('Select row');
    cleanup();

    const { container: headContainer } = render(TableCheckHeadFixture, {});
    expect(headContainer.querySelector('[role="checkbox"]')?.getAttribute('aria-label')).toBe('Select all rows');
  });
});

describe('Table compound namespace', () => {
  it('exposes all parts on the root component', () => {
    for (const part of [
      'Root',
      'Header',
      'Head',
      'Row',
      'Body',
      'Cell',
      'CheckCell',
      'CheckHead',
      'Footer',
      'ResizeHandle',
    ]) {
      expect(typeof Table[part], `Table.${part} missing`).toBe('function');
    }
  });
});
