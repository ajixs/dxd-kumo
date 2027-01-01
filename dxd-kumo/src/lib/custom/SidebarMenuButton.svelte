<script>
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { useSidebar } from './sidebar-context.svelte.js';
  import { isInsideMenuItem } from './sidebar-item-context.svelte.js';
  import Tooltip from './Tooltip.svelte';
  import { isComponent, unwrapLazyElement } from '../../utils/unwrap-lazy-element.js';

  /**
   * Primary interactive element inside a menu item. Renders as a `<button>` or
   * link. Supports icons, active state, and an auto-tooltip when the sidebar is
   * collapsed.
   *
   * **Auto-wraps in `<li>`** when not already inside a `Sidebar.MenuItem`.
   * Use `MenuItem` explicitly only when wrapping a `Collapsible`.
   */
  let {
    /** Icon: a component, a rendered snippet, or an SVG/html string. */
    icon = null,
    /** Marks the current route. */
    active = false,
    /** `"base"` standard nav item, `"sm"` compact nav item. */
    size = 'base',
    /** Renders the item as a link when provided. */
    href = undefined,
    /** Link target — only meaningful with `href`. */
    target = undefined,
    /** Tooltip text shown while the sidebar is collapsed. */
    tooltip = undefined,
    /** Anchor id for `useSidebar().scrollToItem(id)`. */
    itemId = undefined,
    class: klass = undefined,
    className = undefined,
    children,
    onclick = undefined,
    ...rest
  } = $props();

  const sidebar = useSidebar();
  const insideMenuItem = isInsideMenuItem();

  const LINK_CONTEXT_KEY = 'kumo-link-component';
  const linkProvider = getContext(LINK_CONTEXT_KEY);
  const LinkComponent = $derived(linkProvider ? linkProvider() : undefined);

  const state = $derived(sidebar.state);
  const peekable = $derived(sidebar.peekable);

  // Register with the provider's scroll registry. Inside an explicit MenuItem
  // the `<li>` owns the id, so the interactive element becomes the target.
  let el = $state(null);

  $effect(() => {
    if (!itemId) return;
    if (insideMenuItem) {
      sidebar.registerItem(itemId, el);
      return () => sidebar.registerItem(itemId, null);
    }
    // Auto-wrap mode: the wrapper <li> is registered instead (see below).
  });

  const buttonClasses = $derived(
    cn(
      // Layout
      'group/menu-button relative flex w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg outline-none',
      'before:absolute before:inset-x-0 before:-inset-y-px',
      // Sizing
      size === 'base' && 'min-h-8.5 px-3 py-0 text-sm font-medium',
      size === 'sm' && 'min-h-7 px-2 py-0 text-sm',
      'text-kumo-default',
      'transition-[color,box-shadow,outline] duration-(--sidebar-animation-duration)',
      !active && 'hover:bg-(--sidebar-active-bg)',
      // Active state
      active && 'bg-(--sidebar-active-bg)',
      // When a child sub-button is active, do not show active styling on the parent trigger.
      'has-[[data-active]]:bg-transparent has-[[data-active]]:hover:bg-(--sidebar-active-bg)',
      // Focus. The background alone is not enough: it is the same fill used for
      // the active page, so a keyboard user cannot tell "where my cursor is" from
      // "which page I am on". A ring distinguishes the two, and it is drawn inside
      // the item so it is never clipped by the sidebar's overflow.
      'focus:outline-none focus-visible:bg-(--sidebar-active-bg) focus-visible:text-kumo-strong',
      'focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset',
      klass,
      className
    )
  );

  const iconSizeClasses = $derived(size === 'base' ? 'size-4' : 'size-3.5');
  const insideExplicitItem = insideMenuItem;
  const itemIdOnButton = $derived(insideExplicitItem ? itemId : undefined);

  // The tooltip popup only shows while collapsed and peeking is disabled — when
  // peekable, hovering reveals the full sidebar so tooltips are redundant.
  const showTooltip = $derived(!sidebar.isMobile && state === 'collapsed' && !peekable);

  let wrapperEl = $state(null);

  $effect(() => {
    if (!itemId || insideExplicitItem) return;
    sidebar.registerItem(itemId, wrapperEl);
    return () => sidebar.registerItem(itemId, null);
  });
</script>

{#snippet iconNode()}
  {#if icon}
    <span class={cn('shrink-0 opacity-40', iconSizeClasses, 'inline-flex items-center justify-center')}>
      {#if typeof icon === 'string'}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html icon}
      {:else if isComponent(unwrapLazyElement(icon))}
        {@const IconComponent = icon}
        <IconComponent />
      {:else}
        {@render icon?.()}
      {/if}
    </span>
  {/if}
{/snippet}

{#snippet content()}
  <div
    class={cn(
      'flex min-w-0 flex-1 items-center gap-3',
      'translate-x-[-3px] group-not-data-[state=collapsed]/sidebar:translate-x-0',
      'transition-transform duration-(--sidebar-animation-duration)'
    )}
  >
    {@render iconNode()}
    <span class="flex min-w-0 flex-1 items-center gap-2 overflow-hidden text-left">
      <span class="truncate">{@render children?.()}</span>
    </span>
  </div>
{/snippet}

{#snippet interactive({ props } = {})}
  {#if href}
    {#if LinkComponent}
      <LinkComponent
        {...rest}
        {onclick}
        {...props}
        bind:this={el}
        class={cn(buttonClasses, 'no-underline!', props?.class)}
        {href}
        to={href}
        {target}
        data-active={active || undefined}
        data-sidebar="menu-button"
        data-sidebar-item-id={itemIdOnButton}
        data-kumo-component="Sidebar"
        data-kumo-part="menu-button-link"
        data-size={size}
      >
        {@render content()}
      </LinkComponent>
    {:else}
      <a
        {...rest}
        {onclick}
        {...props}
        bind:this={el}
        class={cn(buttonClasses, 'no-underline!', props?.class)}
        {href}
        {target}
        data-active={active || undefined}
        data-sidebar="menu-button"
        data-sidebar-item-id={itemIdOnButton}
        data-kumo-component="Sidebar"
        data-kumo-part="menu-button-link"
        data-size={size}
      >
        {@render content()}
      </a>
    {/if}
  {:else}
    <button
      {...rest}
      type="button"
      bind:this={el}
      class={cn(buttonClasses, props?.class)}
      data-active={active || undefined}
      data-sidebar="menu-button"
      data-sidebar-item-id={itemIdOnButton}
      data-kumo-component="Sidebar"
      data-kumo-part="menu-button"
      data-size={size}
      {onclick}
      {...props}
    >
      {@render content()}
    </button>
  {/if}
{/snippet}

{#if insideExplicitItem}
  {#if tooltip && showTooltip}
    <Tooltip content={tooltip} side="right" child={interactive} />
  {:else}
    {@render interactive()}
  {/if}
{:else}
  <li
    bind:this={wrapperEl}
    data-sidebar="menu-item"
    data-sidebar-item-id={itemId}
    class="relative group-data-[state=collapsed]/sidebar:overflow-hidden"
  >
    {#if tooltip && showTooltip}
      <Tooltip content={tooltip} side="right" child={interactive} />
    {:else}
      {@render interactive()}
    {/if}
  </li>
{/if}
