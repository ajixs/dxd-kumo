<script>
  import { Popover as BitsPopover } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    render = undefined,
    asChild = false,
    class: klass = '',
    disabled = false,
    openOnHover = false,
    openDelay = 700,
    closeDelay = 300,
    ...rest
  } = $props();

  // 1:1 upstream: trigger hanya meneruskan className consumer — tidak ada
  // class default (button polos), supaya tidak mengubah layout pemanggil.
  const classes = $derived(cn(klass));
  const child = $derived(render ?? defaultTriggerChild);

  // base-ui's `render` prop (a snippet) takes precedence over children; when it
  // is absent, this snippet wraps the children into the native button.
</script>

{#snippet defaultTriggerChild({ props })}
  <button {...props} type="button">
    {@render children?.()}
  </button>
{/snippet}

<!-- data-kumo-* diteruskan via restProps bits-ui sehingga menempel di DOM
     untuk kasus default maupun render snippet (1:1 upstream yang menaruhnya
     langsung pada PopoverBase.Trigger) -->
<BitsPopover.Trigger
  data-kumo-component="Popover"
  data-kumo-part="trigger"
  class={classes}
  {disabled}
  {openOnHover}
  {openDelay}
  {closeDelay}
  {child}
  {...rest}
/>
