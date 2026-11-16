// Port of upstream `packages/kumo/src/components/table/table.test.tsx`,
// adapted to the Svelte compound namespace and @testing-library/svelte.
import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/svelte';
import { tick } from 'svelte';
import TableStylingFixture from './fixtures/TableStylingFixture.svelte';
import TableCheckCellFixture from './fixtures/TableCheckCellFixture.svelte';
import TableCheckHeadFixture from './fixtures/TableCheckHeadFixture.svelte';
import TableStickyFixture from './fixtures/TableStickyFixture.svelte';
import Table from '../src/lib/custom/table-compound.js';
import { Table as granularTable } from '../src/lib/components/table.js';
import TableResizeHandleFixture from './fixtures/TableResizeHandleFixture.svelte';
import TableCheckCellPropagationFixture from './fixtures/TableCheckCellPropagationFixture.svelte';
import { getComponentData } from '../src/lib/docs/component-registry.js';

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

describe('Table event details', () => {
  it('passes the originating click event to onCheckedChange', async () => {
    const onCheckedChange = vi.fn();
    render(TableCheckCellFixture, { onCheckedChange });

    await fireEvent.click(screen.getByRole('checkbox'));

    const [, details] = onCheckedChange.mock.calls[0];
    expect(details.checked).toBe(true);
    expect(details.event).toBeInstanceOf(Event);
    expect(details.event.type).toBe('click');
  });

  it('passes the originating keyboard event for space activation', async () => {
    const onCheckedChange = vi.fn();
    render(TableCheckHeadFixture, { onCheckedChange });

    await fireEvent.keyDown(screen.getByRole('checkbox'), { key: ' ' });

    const [, details] = onCheckedChange.mock.calls[0];
    expect(details.event).toBeInstanceOf(Event);
    expect(details.event.type).toBe('keydown');
  });

  it('lets a Svelte row handler be skipped via stopPropagation', async () => {
    render(TableCheckCellPropagationFixture);
    await fireEvent.click(screen.getByRole('checkbox'));
    await tick();

    expect(screen.getByTestId('event-stopped').textContent).toBe('true');
    expect(screen.getByTestId('row-clicks').textContent).toBe('0');
  });
});

describe('Table.ResizeHandle', () => {
  it('renders only the grip and keeps consumer children out of the DOM', () => {
    const { container } = render(TableResizeHandleFixture);
    const handle = container.querySelector('button[aria-label="Resize column"]');

    expect(handle).toBeTruthy();
    expect(handle.textContent.trim()).toBe('');
    expect(handle.querySelectorAll('span').length).toBe(1);
  });

  it('carries the upstream class contract', () => {
    const { container } = render(TableResizeHandleFixture);
    const handle = container.querySelector('button[aria-label="Resize column"]');

    for (const expected of [
      'invisible h-full group-hover:visible',
      'w-[10px]',
      'cursor-col-resize',
      'absolute top-0 right-0',
    ]) {
      expect(handle.className).toContain(expected);
    }
  });
});

describe('Table registry and entry points', () => {
  it('ships Table.Footer but documents no PropsTable for it', () => {
    // Upstream `table.tsx` DOES export `Footer` on the Table namespace
    // (Object.assign at the bottom of the file), so the component must exist
    // and be exported here. But upstream `table.mdx` has no `### Table.Footer`
    // heading, so the doc page renders no PropsTable for it — a registry key
    // would be orphaned documentation. Lock both halves of that decision:
    // component present, registry entry absent.
    expect(Table.Footer, 'Table.Footer component must stay exported').toBeTruthy();
    expect(granularTable.Footer, 'granular Table.Footer must stay exported').toBeTruthy();
    expect(getComponentData('Table.Footer')).toBeNull();
  });

  it('serves the same namespace from the granular entry point', () => {
    for (const part of ['Root', 'Header', 'Head', 'Row', 'Body', 'Cell', 'Footer', 'CheckCell', 'CheckHead', 'ResizeHandle']) {
      expect(granularTable[part], `granular Table.${part} missing`).toBe(Table[part]);
    }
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

describe('Table.Footer documentation contract', () => {
  it('has no Table.Footer heading on the docs page', async () => {
    // Guards the same decision from the doc side: the page must not grow a
    // `### Table.Footer` section, because upstream table.mdx has none.
    const { readFileSync } = await import('node:fs');
    const src = readFileSync(`${process.cwd()}/src/lib/docs/TableDoc.svelte`, 'utf8');
    expect(src).not.toMatch(/<h[23][^>]*>\s*Table\.Footer\s*<\/h[23]>/);
    expect(src).not.toContain('component="Table.Footer"');
  });
});
