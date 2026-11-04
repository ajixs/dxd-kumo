<script>
  import { untrack } from 'svelte';
  import { Collapsible as BitsCollapsible } from 'bits-ui';

  let {
    children,
    class: klass = '',
    disabled = false,
    open = undefined,
    onOpenChange = undefined,
    defaultOpen = false,
    ...rest
  } = $props();

  // bits-ui exposes `open` as a bindable with no `defaultOpen`, while the
  // reference API treats `open` as controlled and `defaultOpen` as the initial
  // uncontrolled value. Keep both shapes: mirror the uncontrolled branch into
  // local state so `defaultOpen` behaves like upstream.
  let innerOpen = $state(untrack(() => defaultOpen));
  const isControlled = $derived(open !== undefined);
</script>

{#if isControlled}
  <BitsCollapsible.Root
    data-kumo-component="Collapsible"
    {disabled}
    {open}
    {onOpenChange}
    class={klass}
    {...rest}
  >
    {@render children?.()}
  </BitsCollapsible.Root>
{:else}
  <BitsCollapsible.Root
    data-kumo-component="Collapsible"
    {disabled}
    {onOpenChange}
    bind:open={innerOpen}
    class={klass}
    {...rest}
  >
    {@render children?.()}
  </BitsCollapsible.Root>
{/if}
