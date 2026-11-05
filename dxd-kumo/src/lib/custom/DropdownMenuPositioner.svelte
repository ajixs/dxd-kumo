<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { mergeProps } from 'svelte-toolbelt';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    forceMount = false,
    sideOffset = 8,
    alignOffset = 0,
    container = undefined,
    ...rest
  } = $props();

  const popupClass = $derived(cn(
    'outline-hidden',
    klass,
  ));
</script>

<!-- DropdownMenu.Positioner — positions the popup surface against the trigger.

     Bits UI 2.x has no Menu.Positioner primitive. This part adapts the
     Content primitive: it portals the content, reads wrapperProps + props from
     the Content's `child` snippet, spreads wrapperProps on the outer wrapper
     (the positioner) and the primitive popup props (`role`, `data-state`, ...)
     on the Popup surface, then calls the caller's `child` snippet. The caller
     passes a `<DropdownMenu.Popup>` (or any markup) through the `child` snippet.
     Prefer DropdownMenu.Content for composed usage. -->

<BitsMenu.Portal to={container}>
  {#snippet internalChild(iProps)}
    <div {...mergeProps(iProps.wrapperProps, {
      'data-kumo-component': 'DropdownMenu',
      'data-kumo-part': 'positioner',
      class: popupClass,
      ...rest,
    })}>
      {@render rest.child?.({ props: iProps.props })}
    </div>
  {/snippet}
  <BitsMenu.Content {sideOffset} {alignOffset} forceMount={forceMount} child={internalChild} />
</BitsMenu.Portal>
