/**
 * Table variant definitions — 1:1 port of upstream `packages/kumo/src/components/table/table.tsx`.
 *
 * Class strings are kept identical to upstream so visual parity holds.
 */
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Table layout and row variant definitions mapping names to their Tailwind classes. */
export const KUMO_TABLE_VARIANTS = {
  layout: {
    auto: {
      classes: '',
      description: 'Auto table layout - columns resize based on content',
    },
    fixed: {
      classes: 'table-fixed',
      description:
        'Fixed table layout - columns have equal width, controlled via colgroup',
    },
  },
  variant: {
    default: {
      classes:
        'even:bg-kumo-elevated [--kumo-table-row-bg:var(--color-kumo-base)] even:[--kumo-table-row-bg:var(--color-kumo-elevated)]',
      description: 'Default row variant',
    },
    selected: {
      classes: 'bg-kumo-tint [--kumo-table-row-bg:var(--color-kumo-tint)]',
      description: 'Selected row variant',
    },
  },
  sticky: {
    left: {
      classes: 'sticky left-0',
      description: 'Pin column to the left edge of the scroll container',
    },
    right: {
      classes: 'sticky right-0',
      description: 'Pin column to the right edge of the scroll container',
    },
  },
};

export const KUMO_TABLE_DEFAULT_VARIANTS = {
  layout: 'auto',
  variant: 'default',
};

/**
 * Shared sticky-column styles for `<th>` and `<td>`.
 *
 * - Opaque background so scrolling content doesn't show through.
 * - Gradient fade on the inner edge so the sticky boundary isn't a hard clip.
 * - z-index kept to z-0/z-1/z-2 within the table's `isolate` stacking context:
 *   - `z-0` — normal cells (default)
 *   - `z-1` — sticky body cells (`<td>`)
 *   - `z-2` — sticky header cells (`<th>`) so they sit above sticky body cells
 *
 * Header cells use `group-data-[compact]/header` to detect if they're in a
 * compact header (which has `bg-kumo-elevated`) and adjust both the background
 * and gradient fade colors.
 *
 * @param {'left' | 'right'} side
 * @param {'head' | 'cell'} element - "head" renders at z-2, "cell" at z-1
 * @returns {string} merged class string
 */
export function stickyColumnClasses(side, element) {
  const base = resolveVariant(KUMO_TABLE_VARIANTS.sticky, side, 'left').classes;
  const z = element === 'head' ? 'z-2' : 'z-1';

  const fadePosition = side === 'right' ? 'before:-left-6' : 'before:-right-6';
  const fadeBase =
    'before:pointer-events-none before:absolute before:inset-y-0 before:w-6';

  if (element === 'cell') {
    // Body cells match their row, including striped and selected backgrounds
    const fade =
      side === 'right'
        ? 'before:bg-gradient-to-r before:from-transparent before:to-(--kumo-table-row-bg)'
        : 'before:bg-gradient-to-l before:from-transparent before:to-(--kumo-table-row-bg)';
    return [
      base,
      z,
      'bg-(--kumo-table-row-bg)',
      fadeBase,
      fadePosition,
      fade,
    ].join(' ');
  }

  // Header cells: use kumo-base by default, kumo-elevated when in compact header
  // The compact header applies a data attribute we can target with a group variant.
  const bg = 'bg-kumo-base group-data-[compact]/header:bg-kumo-elevated';
  const fade =
    side === 'right'
      ? 'before:bg-gradient-to-r before:from-transparent before:to-kumo-base group-data-[compact]/header:before:to-kumo-elevated'
      : 'before:bg-gradient-to-l before:from-transparent before:to-kumo-base group-data-[compact]/header:before:to-kumo-elevated';

  return [base, z, bg, fadeBase, fadePosition, fade].join(' ');
}
