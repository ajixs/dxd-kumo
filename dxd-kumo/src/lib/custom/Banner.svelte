<script>
  import { setContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';
  import {
    bannerVariants,
    KUMO_BANNER_VARIANTS,
    KUMO_BANNER_DEFAULT_VARIANTS,
    BANNER_SIZE_PARTS,
    BANNER_ACTION_CONTEXT_KEY,
  } from './banner-variants.js';

  /**
   * Full-width message bar for informational, warning, or error notices.
   * Supports structured title/description for i18n, or simple children for
   * basic usage (port of the upstream `Banner` root).
   */
  let {
    icon = undefined,
    title = undefined,
    description = undefined,
    action = undefined,
    children = undefined,
    text = undefined,
    variant = KUMO_BANNER_DEFAULT_VARIANTS.variant,
    size = KUMO_BANNER_DEFAULT_VARIANTS.size,
    class: className = '',
    ...rest
  } = $props();

  const variantConfig = $derived(
    resolveVariant(
      KUMO_BANNER_VARIANTS.variant,
      variant,
      KUMO_BANNER_DEFAULT_VARIANTS.variant
    )
  );
  const sizeParts = $derived(BANNER_SIZE_PARTS[size] ?? BANNER_SIZE_PARTS.base);
  // Compact banners keep the title and description on one line (inline spans)
  // rather than stacking them, to stay short in dialogs and other tight spaces.
  const isCompact = $derived(size === 'sm');
  const isStructured = $derived(title != null || description != null);

  // Share the banner variant + action size with `Banner.Action` children.
  // Getters keep the context value in sync with the reactive props.
  setContext(BANNER_ACTION_CONTEXT_KEY, {
    get variant() {
      return variant;
    },
    get size() {
      return sizeParts.action;
    },
  });

  // Upstream detects `action.type === Link` (inline in compact banners) via the
  // React element type. Svelte snippets are opaque, so detect after render:
  // a plain Kumo `Link` action renders inline with the text, anything else
  // (e.g. `Banner.Action` buttons or fragments) stays at the trailing end.
  let actionEl = $state(null);
  let inline = $state(false);

  $effect(() => {
    if (!isCompact || !action || !actionEl) return;
    const hasLink = actionEl.querySelector('[data-kumo-component="Link"]') != null;
    const hasButton =
      actionEl.querySelector(
        'button, [data-kumo-component="Button"], [data-kumo-component="LinkButton"]'
      ) != null;
    const isInlineLink = hasLink && !hasButton;
    if (isInlineLink !== inline) inline = isInlineLink;
  });
</script>

{#snippet iconNode()}
  {#if typeof icon === 'string'}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html icon}
  {:else if icon}
    {@render icon()}
  {/if}
{/snippet}

{#snippet inlineAction()}
  <span class="ml-1.5 [&_[data-kumo-component=Link]]:inline" bind:this={actionEl}>
    {@render action()}
  </span>
{/snippet}

{#if isStructured}
  <div class={cn(bannerVariants({ variant, size }), className)} {...rest}>
    {#if icon}
      <span
        class={cn(
          'flex shrink-0 items-center self-center',
          sizeParts.icon,
          variantConfig.iconClasses
        )}
      >
        {@render iconNode()}
      </span>
    {/if}
    <div
      class={cn(
        // flex-wrap: on narrow viewports the trailing actions wrap below the
        // text instead of escaping the banner box (root-cause fix, no
        // overflow hidden anywhere).
        'flex min-w-0 flex-1 flex-wrap items-center justify-between',
        sizeParts.row,
        !title && 'pt-px'
      )}
    >
      {#if isCompact}
        <div class="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
          {#if title}
            <span class="leading-snug font-medium">
              {title}
              {#if !description && inline}
                {@render inlineAction()}
              {/if}
            </span>
          {/if}
          {#if description}
            <span class={cn(sizeParts.description, 'leading-snug')}>
              {#if typeof description === 'function'}
                {@render description()}
              {:else}
                {description}
              {/if}
              {#if inline}
                {@render inlineAction()}
              {/if}
            </span>
          {/if}
        </div>
      {:else}
        <div class="flex flex-col gap-0.5">
          {#if title}
            <p class="leading-snug font-medium">{title}</p>
          {/if}
          {#if description}
            <div class={cn(sizeParts.description, 'leading-snug')}>
              {#if typeof description === 'function'}
                {@render description()}
              {:else}
                <p>{description}</p>
              {/if}
            </div>
          {/if}
        </div>
      {/if}
      {#if !inline && action != null}
        <div class="flex shrink-0 items-center gap-2" bind:this={actionEl}>
          {@render action()}
        </div>
      {/if}
    </div>
  </div>
{:else}
  {#snippet content()}
    {#if children}
      {@render children()}
    {:else if text != null}
      <p>{text}</p>
    {/if}
  {/snippet}

  <div class={cn(bannerVariants({ variant, size }), className)} {...rest}>
    {#if icon}
      <span
        class={cn(
          'flex shrink-0 items-center self-center',
          sizeParts.icon,
          variantConfig.iconClasses
        )}
      >
        {@render iconNode()}
      </span>
    {/if}
    {@render content()}
  </div>
{/if}
