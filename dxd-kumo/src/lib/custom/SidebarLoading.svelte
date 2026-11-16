<script>
  import { cn } from '../../utils/cn.js';
  import SkeletonLine from './SkeletonLine.svelte';
  import { SIDEBAR_LOADING_GROUPS } from './sidebar-variants.js';

  /**
   * Loading state for the whole sidebar nav: nav-item-shaped placeholder rows
   * (icon + label) grouped like the real nav, composed from `SkeletonLine` so
   * it shares Kumo's skeleton shimmer. Drop it in place of the nav content
   * while routes/permissions resolve. When collapsed only the icon squares
   * remain.
   *
   * @example
   * ```svelte
   * <Sidebar>
   *   {#if isLoading}<Sidebar.Loading />{:else}<Sidebar.Content>…{/if}
   * </Sidebar>
   * ```
   */
  let {
    /** Accessible label announced to assistive tech. */
    label = 'Loading',
    class: klass = undefined,
    className = undefined,
    ...rest
  } = $props();
</script>

<div
  {...rest}
  data-sidebar="loading"
  role="status"
  aria-label={label}
  class={cn('flex min-h-0 w-full flex-1 flex-col gap-4 px-2 py-3', klass, className)}
>
  {#each SIDEBAR_LOADING_GROUPS as widths, groupIndex (groupIndex)}
    <div class="flex flex-col gap-0.5">
      <SkeletonLine
        class="mb-1 ml-2 h-2 w-16 rounded-full group-data-[state=collapsed]/sidebar:hidden"
      />
      {#each widths as width, itemIndex (itemIndex)}
        <div
          class="flex min-h-8.5 items-center gap-3 rounded-lg px-3 group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0"
        >
          <SkeletonLine class="size-4.5 shrink-0 rounded-md" />
          <SkeletonLine
            class={cn(
              'h-2.5 rounded-full group-data-[state=collapsed]/sidebar:hidden',
              width
            )}
          />
        </div>
      {/each}
    </div>
  {/each}
</div>
