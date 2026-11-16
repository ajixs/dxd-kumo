<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';

  let {
    children,
    class: klass = '',
    container = undefined,
    sideOffset = 8,
    ...rest
  } = $props();

  const popupClass = $derived(cn(
    'group/menu max-h-[var(--bits-dropdown-menu-content-available-height,var(--bits-menu-content-available-height,var(--bits-floating-available-height)))] min-w-36 overflow-y-auto rounded-lg bg-kumo-control p-1.5 text-kumo-default shadow-lg ring ring-kumo-line outline-hidden',
    'origin-[var(--bits-dropdown-menu-content-transform-origin,var(--bits-menu-content-transform-origin,var(--bits-floating-transform-origin)))] transition-[transform,scale,opacity] duration-150 motion-reduce:transition-none',
    'data-[state=open]:scale-100 data-[state=closed]:scale-95 data-[state=closed]:opacity-0',
    klass,
  ));
</script>

<BitsMenu.Portal to={container}>
  {#snippet contentChild(iProps)}
    <div {...iProps.wrapperProps}>
      <div {...mergeProps(iProps.props, {
        'data-kumo-component': 'DropdownMenu',
        'data-kumo-part': 'content',
        class: popupClass,
      })}>
        {@render children?.()}
      </div>
    </div>
  {/snippet}
  <BitsMenu.Content {sideOffset} {...rest} child={contentChild} />
</BitsMenu.Portal>
