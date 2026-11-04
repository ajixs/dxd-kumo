<script>
  import { tick, untrack } from 'svelte';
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

  // `open + onOpenChange` follows the upstream controlled contract: the
  // callback requests a change, but the rendered state remains owned by the
  // parent until it sends a new `open` value. Svelte's `bind:open` form omits
  // the callback and writes through directly, including when the binding
  // starts as `undefined`.
  let innerOpen = $state(untrack(() => defaultOpen));

  const isOpen = $derived(open !== undefined ? open : innerOpen);
  // Writable derived: normally mirrors the public state, but bits-ui may
  // optimistically write it during an interaction before the controlled
  // parent decides whether to accept the change.
  let primitiveOpen = $derived(isOpen);

  function handleOpenChange(next) {
    if (open !== undefined && onOpenChange !== undefined) {
      // Let an accepting parent update `open` before reconciling bits-ui's
      // optimistic local state. This avoids the close→open flicker that made
      // controlled demos feel jerky while still restoring a rejected change.
      onOpenChange(next);
      void tick().then(() => {
        primitiveOpen = open;
      });
      return;
    }

    if (open !== undefined) {
      open = next;
    } else {
      innerOpen = next;
      // A bound parent may intentionally start at `undefined`; assigning here
      // propagates the first interaction without changing plain uncontrolled
      // rendering semantics.
      open = next;
    }
    onOpenChange?.(next);
  }
</script>

<BitsCollapsible.Root
  {...rest}
  data-kumo-component="Collapsible"
  {disabled}
  bind:open={primitiveOpen}
  onOpenChange={handleOpenChange}
  class={klass}
>
  {@render children?.()}
</BitsCollapsible.Root>
