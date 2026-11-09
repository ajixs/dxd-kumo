<script>
  import { cn } from '../../utils/cn.js';
  import { stickyColumnClasses } from './table-variants.js';

  /**
   * Table header cell — 1:1 port of upstream `TableHead`.
   * `sticky` pins the column to the left/right edge of the scroll container.
   */
  let {
    /** Pin this header cell to the left or right edge of the scroll container. */
    sticky = undefined,
    class: klass = undefined,
    children,
    ...rest
  } = $props();

  const className = $derived(
    cn('group relative', sticky && stickyColumnClasses(sticky, 'head'), klass),
  );
</script>

<th class={className} {...rest}>
  {@render children?.()}
</th>
