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

  // 1:1 upstream: the trigger only forwards the consumer's className — no
  // default classes (a plain button), so the caller's layout is unchanged.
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

<!-- data-kumo-* is forwarded via bits-ui restProps so it lands on the DOM
     for both the default and render-snippet cases (1:1 with upstream, which
     puts it directly on PopoverBase.Trigger) -->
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
