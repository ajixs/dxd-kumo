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

  // Deprecated `href` compatibility (upstream DropdownMenuItem). External URLs
  // (http/https or protocol-relative) open in a new tab with `noreferrer` by
  // default; explicit `target`/`rel` from the caller always win. Internal hrefs
  // stay native same-tab anchors until the Link component is ported — use
  // `DropdownMenu.LinkItem` for navigation links.
  const isExternalHref = $derived(/^(https?:)?\/\//.test(href ?? ''));
  const linkTarget = $derived(rest.target ?? (isExternalHref ? '_blank' : undefined));
  const linkRel = $derived(rest.rel ?? (isExternalHref ? 'noreferrer' : undefined));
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
    <a {...iProps.props} {href} target={linkTarget} rel={linkRel} class={itemClass} data-kumo-component="DropdownMenu" data-kumo-part="item">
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
