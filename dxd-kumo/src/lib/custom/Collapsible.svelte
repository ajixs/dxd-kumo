<script>
  import { untrack } from 'svelte';
  import { Collapsible as BitsCollapsible } from 'bits-ui';

  let {
    children,
    class: klass = '',
    disabled = false,
    open = $bindable(undefined),
    onOpenChange = undefined,
    defaultOpen = false,
    ...rest
  } = $props();

  // bits-ui exposes `open` as a bindable with no `defaultOpen`, while the
  // reference API treats `open` as controlled and `defaultOpen` as the initial
  // uncontrolled value. Keep both shapes: mirror the uncontrolled branch into
  // local state so `defaultOpen` behaves like upstream.
  //
  // `open` is `$bindable`, so `bind:open={parentState}` composes with the
  // controlled `open + onOpenChange` usage: the write-through below updates the
  // parent's bound state on every toggle, and an external parent update still
  // flows back down through `open`.
  let innerOpen = $state(untrack(() => defaultOpen));

  const isOpen = $derived(open !== undefined ? open : innerOpen);

  function handleOpenChange(next) {
    if (open !== undefined) {
      open = next;
    } else {
      innerOpen = next;
    }
    onOpenChange?.(next);
  }
</script>

<BitsCollapsible.Root
  {...rest}
  data-kumo-component="Collapsible"
  {disabled}
  open={isOpen}
  onOpenChange={handleOpenChange}
  class={klass}
>
  {@render children?.()}
</BitsCollapsible.Root>
