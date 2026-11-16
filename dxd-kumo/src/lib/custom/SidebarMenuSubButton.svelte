<script>
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { isInsideMenuSubItem } from './sidebar-item-context.svelte.js';

  /**
   * Button inside a sub-menu item. Does not render an icon (sub-items are
   * indented instead). Supports active state and link rendering.
   *
   * **Auto-wraps in `<li>`** when not already inside a `Sidebar.MenuSubItem`.
   */
  let {
    /** Marks this sub-item as currently active/selected. */
    active = false,
    /** Navigation URL. When set, renders as a link via LinkProvider. */
    href = undefined,
    /** Link target — only meaningful when `href` is provided. */
    target = undefined,
    class: klass = undefined,
    className = undefined,
    children,
    onclick = undefined,
    ...rest
  } = $props();

  const insideMenuSubItem = isInsideMenuSubItem();

  const LINK_CONTEXT_KEY = 'kumo-link-component';
  const linkProvider = getContext(LINK_CONTEXT_KEY);
  const LinkComponent = $derived(linkProvider ? linkProvider() : undefined);

  const buttonClasses = $derived(
    cn(
      'group/menu-button relative flex min-h-8.5 w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg px-3 py-0 text-sm font-medium outline-none',
      'before:absolute before:inset-x-0 before:-inset-y-px',
      'text-kumo-default transition-[color] duration-150',
      !active && 'hover:bg-(--sidebar-active-bg)',
      active && 'bg-(--sidebar-active-bg)',
      'focus:outline-none focus-visible:bg-(--sidebar-active-bg) focus-visible:text-kumo-strong',
      klass,
      className
    )
  );
</script>

{#snippet contents()}
  <span class="flex min-w-0 flex-1 items-center gap-2 overflow-hidden text-left">
    <span class="truncate">{@render children?.()}</span>
  </span>
{/snippet}

{#snippet interactive()}
  {#if href}
    {#if LinkComponent}
      <LinkComponent
        {...rest}
        class={cn(buttonClasses, 'no-underline!')}
        {href}
        to={href}
        {target}
        data-active={active || undefined}
        data-sidebar="menu-sub-button"
        data-kumo-component="Sidebar"
        data-kumo-part="menu-sub-button-link"
      >
        {@render contents()}
      </LinkComponent>
    {:else}
      <a
        {...rest}
        class={cn(buttonClasses, 'no-underline!')}
        {href}
        {target}
        data-active={active || undefined}
        data-sidebar="menu-sub-button"
        data-kumo-component="Sidebar"
        data-kumo-part="menu-sub-button-link"
      >
        {@render contents()}
      </a>
    {/if}
  {:else}
    <button
      {...rest}
      type="button"
      class={buttonClasses}
      data-active={active || undefined}
      data-sidebar="menu-sub-button"
      data-kumo-component="Sidebar"
      data-kumo-part="menu-sub-button"
      {onclick}
    >
      {@render contents()}
    </button>
  {/if}
{/snippet}

{#if insideMenuSubItem}
  {@render interactive()}
{:else}
  <li data-sidebar="menu-sub-item" class="relative">
    {@render interactive()}
  </li>
{/if}
