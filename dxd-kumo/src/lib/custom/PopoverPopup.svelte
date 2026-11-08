<script>
  import { cn } from '../../utils/cn.js';
  import { popoverVariants } from './popover-variants.js';

  /**
   * `Popover.Popup` — surface popup 1:1 dengan upstream `PopoverPopup`
   * (popover.tsx L186-204): base style popup + animasi
   * transform/scale/opacity. Render di dalam `Popover.Positioner`.
   */
  let {
    children,
    class: klass = '',
    ...rest
  } = $props();

  const classes = $derived(cn(popoverVariants(), klass));
</script>

<div class={classes} data-kumo-component="Popover" data-kumo-part="popup" {...rest}>
  {@render children?.()}
</div>
