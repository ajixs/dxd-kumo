<script>
  import { cn } from '../../utils/cn.js';

  /**
   * `Popover.Viewport` — constraint scroll container 1:1 dengan upstream
   * `PopoverViewport` (popover.tsx L254-257). Membungkus isi popup agar
   * tingginya dibatasi dan konten yang meluap bisa di-scroll.
   */
  let {
    children,
    class: klass = '',
    ...rest
  } = $props();

  const classes = $derived(
    cn('flex min-h-0 flex-col overflow-y-auto overscroll-contain', klass),
  );
</script>

<div class={classes} data-kumo-part="viewport" {...rest}>
  {@render children?.()}
</div>
