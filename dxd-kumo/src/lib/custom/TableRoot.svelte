<script>
  import { cn } from '../../utils/cn.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';
  import { KUMO_TABLE_VARIANTS, KUMO_TABLE_DEFAULT_VARIANTS } from './table-variants.js';

  /**
   * Table root — 1:1 port of upstream `TableRoot`.
   *
   * Applies layout, padding, and header styles. Children are rendered as the
   * table body sections (`<colgroup>`, `<thead>`, `<tbody>`, `<tfoot>`).
   */
  let {
    /** Table layout: "auto" (content-sized columns) or "fixed" (equal-width via colgroup). @default "auto" */
    layout = 'auto',
    class: klass = undefined,
    children,
    ...rest
  } = $props();

  const className = $derived(
    cn(
      'isolate w-full', // isolate creates a stacking context so z-0/z-1/z-2 never leak out
      resolveVariant(
        KUMO_TABLE_VARIANTS.layout,
        layout,
        KUMO_TABLE_DEFAULT_VARIANTS.layout,
      ).classes,
      '[&_td]:p-3', // Cell padding
      '[&_th]:border-b [&_th]:border-kumo-fill [&_th]:p-3 [&_th]:text-base [&_th]:font-semibold', // Header styles
      '[&_th]:bg-kumo-base', // Header background color
      'text-left text-base text-kumo-default',
      klass,
    ),
  );
</script>

<table class={className} {...rest}>
  {@render children?.()}
</table>
