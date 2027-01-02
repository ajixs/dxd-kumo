<script>
  import { loadComponentData } from './component-registry-loaders.js';

  let { component, hideDescription = false, hiddenProps = [] } = $props();

  const HIDDEN = $derived(new Set(['ref', 'key', ...hiddenProps]));
  let data = $state(null);
  let loaded = $state(false);
  let request = 0;

  $effect(() => {
    const name = component;
    const id = ++request;
    data = null;
    loaded = false;
    loadComponentData(name).then((entry) => {
      if (id !== request) return;
      data = entry;
      loaded = true;
    });
  });

  const props = $derived(
    data ? data.props.filter((p) => !HIDDEN.has(p.name)) : []
  );
  const hasDescriptions = $derived(
    !hideDescription && props.some((p) => p.description)
  );
</script>

{#if data && props.length > 0}
  <div class="not-prose max-w-full overflow-x-auto">
    <table class="w-full min-w-[560px] table-fixed text-sm">
      <colgroup>
        <col class={hasDescriptions ? 'w-[18%]' : 'w-[30%]'} />
        <col class={hasDescriptions ? 'w-[26%]' : 'w-[42%]'} />
        <col class={hasDescriptions ? 'w-[16%]' : 'w-[28%]'} />
        {#if hasDescriptions}
          <col />
        {/if}
      </colgroup>
      <thead>
        <tr class="border-b border-kumo-hairline text-kumo-strong">
          <th scope="col" class="px-4 py-3 text-left font-semibold">Prop</th>
          <th scope="col" class="px-4 py-3 text-left font-semibold">Type</th>
          <th scope="col" class="px-4 py-3 text-left font-semibold">Default</th>
          {#if hasDescriptions}
            <th scope="col" class="px-4 py-3 text-left font-semibold">Description</th>
          {/if}
        </tr>
      </thead>
      <tbody class="text-kumo-strong">
        {#each props as prop (prop.name)}
          <tr class="border-b border-kumo-hairline last:border-0">
            <td class="px-4 py-2.5 align-top font-mono text-[13px] break-words">
              <code>{prop.name}</code>
            </td>
            <td class="px-4 py-2.5 align-top font-mono text-[13px] text-kumo-subtle break-words">
              <code>{prop.type}</code>
            </td>
            <td class="px-4 py-2.5 align-top font-mono text-[13px] break-words">
              <code>{prop.default}</code>
            </td>
            {#if hasDescriptions}
              <td class="px-4 py-2.5 align-top">{prop.description}</td>
            {/if}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{:else if data}
  <p class="text-sm text-kumo-subtle">No props.</p>
{:else if loaded}
  <p class="text-kumo-danger">Unknown component: <code>{component}</code></p>
{/if}
