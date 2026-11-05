<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import DropdownMenuIcon from './DropdownMenuIcon.svelte';
  import { DROPDOWN_MENU_ROW_CLASSES, dropdownVariants } from './dropdown-variants.js';

  let {
    children,
    icon = undefined,
    inset = false,
    selected = false,
    href = undefined,
    variant = 'default',
    class: klass = '',
    ...rest
  } = $props();

  const itemClass = $derived(cn(
    DROPDOWN_MENU_ROW_CLASSES,
    inset && 'pl-8',
    dropdownVariants({ variant }),
    klass,
  ));
</script>

{#snippet itemContent()}
  <DropdownMenuIcon {icon} />
  {@render children?.()}
  {#if selected}
    <span class="ml-auto inline-flex" aria-hidden="true">✓</span>
  {/if}
{/snippet}

{#if href}
  {#snippet linkChild(iProps)}
    <a {...iProps.props} {href} class={itemClass} data-kumo-component="DropdownMenu" data-kumo-part="item">
      {@render itemContent()}
    </a>
  {/snippet}
  <BitsMenu.Item child={linkChild} {...rest} />
{:else}
  <BitsMenu.Item
    {...rest}
    data-kumo-component="DropdownMenu"
    data-kumo-part="item"
    class={itemClass}
  >
    {@render itemContent()}
  </BitsMenu.Item>
{/if}
