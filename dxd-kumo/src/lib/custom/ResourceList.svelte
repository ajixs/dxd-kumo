<script>
  import { cn } from '../../utils/cn.js';

  /**
   * ResourceList — 1:1 port of upstream block `ResourceListPage`.
   *
   * A layout component for resource list pages. Layouts are page-level
   * components that provide consistent structure for common page patterns
   * like resource lists, dashboards, and settings.
   */
  let {
    /** Page title displayed at the top. */
    title = '',
    /** Page description below the title. */
    description = '',
    /** Snippet icon displayed next to the title. */
    icon = undefined,
    /** Snippet sidebar content for usage examples or quick start guides. */
    usage = undefined,
    /** Snippet additional sidebar content (e.g., resources, links). */
    additionalContent = undefined,
    /** Snippet main content area for the resource list. */
    children = undefined,
    class: klass = undefined,
  } = $props();
</script>

<div class={cn('h-full min-h-screen w-full bg-kumo-overlay', klass)}>
  <div
    class="mx-auto flex max-w-[1400px] flex-col p-6 md:gap-4 md:p-8 lg:px-10 lg:py-9 xl:gap-6"
  >
    <div class="flex flex-col">
      <div class="mb-1.5 flex items-center gap-1.5">
        {@render icon?.()}
        <h1 class="font-heading m-0 p-0 text-3xl font-semibold">{title}</h1>
      </div>
      <p class="hidden p-0 text-lg leading-normal text-pretty text-kumo-subtle md:block">
        {description}
      </p>
    </div>

    <div class="flex flex-col-reverse gap-6 xl:flex-row xl:gap-8">
      <div class="min-w-0 grow">{@render children?.()}</div>

      {#if usage || additionalContent}
        <div class="top-22 flex h-fit w-full shrink-0 flex-col gap-4 xl:sticky xl:w-[380px]">
          {@render usage?.()}

          <div class={cn('hidden xl:block', usage ? 'mt-6' : '')}>
            {@render additionalContent?.()}
          </div>
        </div>
      {/if}
    </div>

    <div class="mt-6 xl:hidden">{@render additionalContent?.()}</div>
  </div>
</div>
