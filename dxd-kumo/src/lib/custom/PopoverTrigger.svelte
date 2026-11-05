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

  const classes = $derived(cn('group/trigger inline-flex items-center', klass));
  const child = $derived(render ?? defaultTriggerChild);

  // base-ui's `render` prop (a snippet) takes precedence over children; when it
  // is absent, this snippet wraps the children into the native button.
</script>

{#snippet defaultTriggerChild({ props })}
  <button {...props} type="button" data-kumo-component="Popover" data-kumo-part="trigger">
    {@render children?.()}
  </button>
{/snippet}

<BitsPopover.Trigger
  class={classes}
  {disabled}
  {openOnHover}
  {openDelay}
  {closeDelay}
  {child}
  {...rest}
/>
