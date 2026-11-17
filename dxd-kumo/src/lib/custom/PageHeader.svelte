<script module>
  // ── Module-level exports (1:1 port of upstream page-header.tsx) ──
  // Exported from the module script so tests and docs can import the
  // variant tables directly from the component file, mirroring the
  // upstream `page-header` barrel.
  import { cn } from '../../utils/cn.js';

  export const KUMO_PAGE_HEADER_VARIANTS = {
    spacing: {
      compact: {
        classes: 'gap-1',
        description: 'Compact spacing between header elements',
      },
      base: {
        classes: 'gap-2',
        description: 'Default spacing between header elements',
      },
      relaxed: {
        classes: 'gap-4',
        description: 'Relaxed spacing for more prominent headers',
      },
    },
  };

  export const KUMO_PAGE_HEADER_DEFAULT_VARIANTS = {
    spacing: 'base',
  };

  export function pageHeaderVariants({
    spacing = KUMO_PAGE_HEADER_DEFAULT_VARIANTS.spacing,
  } = {}) {
    return cn(
      'flex flex-col',
      KUMO_PAGE_HEADER_VARIANTS.spacing[spacing].classes,
    );
  }
</script>

<script>
  // PageHeader — 1:1 port of upstream packages/kumo/src/blocks/page-header/page-header.tsx
  // (React + base-ui → Svelte 5 runes + bits-ui).
  //
  // Deviations required by the runtime:
  // - `breadcrumbs` and `children` are ReactNode upstream; here they are
  //   snippets passed as props and rendered with `{@render}`.
  // - `TabsItem.label` upstream is a ReactNode; the ported Tabs accepts
  //   strings or snippets, both passed through unchanged.
  // - Upstream accepts `className`; the port also accepts `class` for
  //   Svelte ergonomics (same pattern as TabsRoot).
  import { Tabs } from './tabs-compound.js';

  let {
    breadcrumbs,
    title = undefined,
    description = undefined,
    tabs = undefined,
    defaultTab = undefined,
    onValueChange = undefined,
    spacing = KUMO_PAGE_HEADER_DEFAULT_VARIANTS.spacing,
    className = '',
    class: klass = '',
    children,
  } = $props();
</script>

<div
  data-kumo-component="PageHeader"
  class={cn(pageHeaderVariants({ spacing }), className, klass)}
>
  <div class="border-b border-kumo-line">{@render breadcrumbs?.()}</div>

  {#if title || description || (children && !tabs)}
    <div class="flex w-full items-start justify-between gap-3 py-3 pl-3">
      <div class="flex min-w-0 flex-col gap-2">
        {#if title}
          <h1 class="font-heading text-3xl font-semibold text-kumo-default">
            {title}
          </h1>
        {/if}
        {#if description}
          <p class="max-w-prose text-base text-kumo-subtle">{description}</p>
        {/if}
      </div>

      <!--
        Actions without a tab bar. Previously `children` was rendered only inside
        the `{#if tabs}` block below, so a header with a title and an action
        button silently dropped the button — no error, no warning, just a missing
        control. The `!tabs` guard keeps children rendering exactly once: when a
        tab bar exists, the actions live in that row instead.
      -->
      {#if children && !tabs}
        <div class="flex shrink-0 items-center gap-2">{@render children()}</div>
      {/if}
    </div>
  {/if}

  {#if tabs}
    <div
      class="flex w-full items-center justify-between border-b border-kumo-line pt-1 pb-3 pl-3"
    >
      <Tabs
        {tabs}
        selectedValue={defaultTab}
        onValueChange={(nextValue) => {
          const stringValue = String(nextValue);
          onValueChange?.(stringValue);
        }}
      />

      <div class="flex items-center gap-2">{@render children?.()}</div>
    </div>
  {/if}
</div>
