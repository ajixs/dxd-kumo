<script>
  import { Code, Surface } from '@dxd/kumo';
</script>

{#snippet quickStartSnippet()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Quick Start</h3>
    <p class="mb-3 text-sm text-kumo-subtle">
      Generate an API key to authenticate your requests
    </p>
    <Code
      class="overflow-x-auto"
      lang="bash"
      code='curl -H "Authorization: Bearer YOUR_API_KEY" https://api.example.com'
    />
  </Surface>
{/snippet}

{#snippet apiKeysContent()}
  <Surface class="p-6">
    <p>API keys list would appear here</p>
  </Surface>
{/snippet}

<div class="min-h-[400px] w-full bg-kumo-overlay">
  <div class="mx-auto flex max-w-[1400px] flex-col p-6 md:gap-4 md:p-8">
    <div class="flex flex-col">
      <div class="mb-1.5 flex items-center gap-1.5">
        <h1 class="font-heading m-0 p-0 text-3xl font-semibold">API Keys</h1>
      </div>
      <p class="hidden p-0 text-lg leading-normal text-pretty text-kumo-subtle md:block">
        Create and manage API keys for your applications
      </p>
    </div>

    <div class="flex flex-col-reverse gap-6 xl:grid xl:grid-cols-[1fr_2fr] xl:gap-8">
      <div class="min-w-0">{@render apiKeysContent()}</div>
      
      <div class="top-22 flex h-fit w-full min-w-0 flex-col gap-4 xl:sticky">
        {@render quickStartSnippet()}
      </div>
    </div>
  </div>
</div>
