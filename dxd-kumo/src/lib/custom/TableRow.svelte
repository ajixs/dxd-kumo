<script>
  import { cn } from '../../utils/cn.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';
  import { KUMO_TABLE_VARIANTS, KUMO_TABLE_DEFAULT_VARIANTS } from './table-variants.js';

  /**
   * Table row — 1:1 port of upstream `TableRow`.
   * `variant` controls the row background (striped default vs. selected).
   */
  let {
    /** Row variant: "default" (striped) or "selected". @default "default" */
    variant = 'default',
    class: klass = undefined,
    children,
    ...rest
  } = $props();

  const className = $derived(
    cn(
      resolveVariant(
        KUMO_TABLE_VARIANTS.variant,
        variant,
        KUMO_TABLE_DEFAULT_VARIANTS.variant,
      ).classes,
      klass,
    ),
  );
</script>

<tr class={className} {...rest}>
  {@render children?.()}
</tr>
