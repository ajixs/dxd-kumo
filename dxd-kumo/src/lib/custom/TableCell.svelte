<script>
  import { cn } from '../../utils/cn.js';
  import { stickyColumnClasses } from './table-variants.js';

  /**
   * Table data cell — 1:1 port of upstream `TableCell`.
   * `sticky` pins the column to the left/right edge of the scroll container.
   */
  let {
    /** Pin this cell to the left or right edge of the scroll container. */
    sticky = undefined,
    class: klass = undefined,
    children,
    ...rest
  } = $props();

  const className = $derived(
    cn(sticky && stickyColumnClasses(sticky, 'cell'), klass),
  );
</script>

<td class={className} {...rest}>
  {@render children?.()}
</td>
