<script>
  import { Code, Surface } from '@dxd/kumo';
</script>

{#snippet databaseIcon()}
  <!-- Phosphor Database regular icon (multi-element, not in ICON_PATHS) -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 256 256"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="16"
    aria-hidden="true"
    class="text-kumo-subtle"
  >
    <ellipse cx="128" cy="80" rx="88" ry="48" />
    <path d="M40,80v48c0,26.51,39.4,48,88,48s88-21.49,88-48V80" />
    <path d="M40,128v48c0,26.51,39.4,48,88,48s88-21.49,88-48V128" />
  </svg>
{/snippet}

{#snippet usageSnippet()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Usage Example</h3>
    <Code
      class="overflow-x-auto"
      lang="ts"
      code={`// Read from KV
const value = await KV.get('key');

// Write to KV
await KV.put('key', 'value');`}
    />
  </Surface>
{/snippet}

{#snippet learnMoreSnippet()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Learn More</h3>
    <p class="text-sm text-kumo-subtle">
      Check out our documentation to learn more about KV storage.
    </p>
  </Surface>
{/snippet}

{#snippet kvContent()}
  <div class="space-y-4">
    <Surface class="p-6">
      <h4 class="mb-2 truncate font-semibold">production-kv</h4>
      <p class="text-sm text-kumo-subtle">Created 2 days ago</p>
    </Surface>
    <Surface class="p-6">
      <h4 class="mb-2 truncate font-semibold">staging-kv</h4>
      <p class="text-sm text-kumo-subtle">Created 1 week ago</p>
    </Surface>
  </div>
{/snippet}

<div class="min-h-[400px] w-full bg-kumo-overlay">
  <div class="mx-auto flex max-w-[1400px] flex-col p-6 md:gap-4 md:p-8">
    <div class="flex flex-col">
      <div class="mb-1.5 flex items-center gap-1.5">
        {@render databaseIcon()}
        <h1 class="font-heading m-0 p-0 text-3xl font-semibold">KV Namespaces</h1>
      </div>
      <p class="hidden p-0 text-lg leading-normal text-pretty text-kumo-subtle md:block">
        Store key-value data globally with low-latency access
      </p>
    </div>

    <div class="flex flex-col-reverse gap-6 xl:grid xl:grid-cols-[1fr_2fr] xl:gap-8">
      <div class="min-w-0">{@render kvContent()}</div>
      
      <div class="top-22 flex h-fit w-full min-w-0 flex-col gap-4 xl:sticky">
        {@render usageSnippet()}
        <div class="mt-6">{@render learnMoreSnippet()}</div>
      </div>
    </div>
  </div>
</div>
