<script>
  // Breadcrumbs.Current — 1:1 port of the upstream `Current` member.
  // When `loading` is set, the label is replaced by a SkeletonLine.
  import SkeletonLine from './SkeletonLine.svelte';

  let { loading = false, icon = undefined, children } = $props();
</script>

{#snippet iconNode()}
  {#if typeof icon === 'string'}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html icon}
  {:else if icon}
    {@render icon()}
  {/if}
{/snippet}

{#if loading}
  <div class="flex w-[125px] min-w-0 items-center gap-1" data-kumo-part="current">
    {#if icon}<span class="flex shrink-0 items-center">{@render iconNode()}</span>{/if}
    <SkeletonLine />
  </div>
{:else}
  <div
    class="flex max-w-full min-w-0 items-center gap-1 font-medium"
    aria-current="page"
    data-kumo-part="current"
  >
    {#if icon}<span class="flex shrink-0 items-center">{@render iconNode()}</span>{/if}
    <span class="truncate">{@render children?.()}</span>
  </div>
{/if}
