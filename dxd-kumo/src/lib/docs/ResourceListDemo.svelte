<script>
  // Docs-only replica of upstream's demo layout.
  //
  // Upstream `blocks/resource-list.mdx` does NOT render the shipped block: its
  // demo file (`ResourceListDemo.tsx`) defines a local `ResourceListPage`
  // replica ("For this demo, we're using a simplified inline version") with a
  // 400px min height and an `xl:grid-cols-[1fr_2fr]` split instead of the
  // shipped block's `min-h-screen` + fixed 380px sidebar.
  //
  // The ported `ResourceList.svelte` stays a 1:1 port of the shipped block, so
  // the docs page uses this replica to reproduce the upstream docs appearance
  // exactly, in the same way upstream does.
  import Surface from '../custom/Surface.svelte';

  let {
    title = '',
    description = '',
    icon = undefined,
    usage = undefined,
    additionalContent = undefined,
    children = undefined,
  } = $props();
</script>

<div class="min-h-[400px] w-full bg-kumo-overlay">
  <div class="mx-auto flex max-w-[1400px] flex-col p-6 md:gap-4 md:p-8">
    <div class="flex flex-col">
      <div class="mb-1.5 flex items-center gap-1.5">
        {@render icon?.()}
        <h1 class="font-heading m-0 p-0 text-3xl font-semibold">{title}</h1>
      </div>
      <p class="hidden p-0 text-lg leading-normal text-pretty text-kumo-subtle md:block">
        {description}
      </p>
    </div>

    <div class="flex flex-col-reverse gap-6 xl:grid xl:grid-cols-[1fr_2fr] xl:gap-8">
      <div class="min-w-0">{@render children?.()}</div>

      {#if usage || additionalContent}
        <div class="top-22 flex h-fit w-full min-w-0 flex-col gap-4 xl:sticky">
          {@render usage?.()}
          {#if additionalContent}
            <div class={usage ? 'mt-6' : ''}>{@render additionalContent?.()}</div>
          {/if}
        </div>
      {/if}
    </div>
  </div>
</div>
