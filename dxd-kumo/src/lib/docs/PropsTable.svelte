<script>
  import { getComponentData } from './component-registry.js';

  let { component, hideDescription = false, hiddenProps = [] } = $props();

  const HIDDEN = $derived(new Set(['ref', 'key', ...hiddenProps]));
  const data = $derived(getComponentData(component));
  const props = $derived(
    data ? data.props.filter((p) => !HIDDEN.has(p.name)) : []
  );
  const hasDescriptions = $derived(
    !hideDescription && props.some((p) => p.description)
  );
</script>

{#if data}
  <div class="not-prose overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-kumo-hairline text-kumo-strong">
          <th class="px-4 py-3 text-left font-semibold">Prop</th>
          <th class="px-4 py-3 text-left font-semibold">Type</th>
          <th class="px-4 py-3 text-left font-semibold">Default</th>
          {#if hasDescriptions}
            <th class="px-4 py-3 text-left font-semibold">Description</th>
          {/if}
        </tr>
      </thead>
      <tbody class="text-kumo-strong">
        {#each props as prop (prop.name)}
          <tr class="border-b border-kumo-hairline last:border-0">
            <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap">
              <code>{prop.name}</code>
            </td>
            <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap">
              <code>{prop.type}</code>
            </td>
            <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap">
              <code>{prop.default}</code>
            </td>
            {#if hasDescriptions}
              <td class="px-4 py-2.5">{prop.description}</td>
            {/if}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{:else}
  <p class="text-kumo-danger">Unknown component: <code>{component}</code></p>
{/if}
