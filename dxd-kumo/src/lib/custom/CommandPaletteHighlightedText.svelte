<script>
  // CommandPaletteHighlightedText — pure rendering port of upstream.
  // highlights: [start, end][] with INCLUSIVE end. Overlapping ranges
  // or adjacent ones are merged. Render <mark class="rounded-sm bg-kumo-warning/50 text-kumo-default">.
  let { text = '', highlights = undefined, className = '' } = $props();

  const parts = $derived.by(() => {
    if (!highlights || highlights.length === 0) {
      return null;
    }
    // Sort by start index and merge overlapping/adjacent ranges.
    const sorted = [...highlights].sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const range of sorted) {
      const last = merged[merged.length - 1];
      if (last && range[0] <= last[1] + 1) {
        last[1] = Math.max(last[1], range[1]);
      } else {
        merged.push([...range]);
      }
    }
    const result = [];
    let lastIndex = 0;
    for (const [start, end] of merged) {
      if (start > lastIndex) {
        result.push({ type: 'text', value: text.slice(lastIndex, start) });
      }
      result.push({ type: 'mark', value: text.slice(start, end + 1) });
      lastIndex = end + 1;
    }
    if (lastIndex < text.length) {
      result.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return result;
  });
</script>

{#if parts === null}
  <span class={className}>{text}</span>
{:else}
  <span class={className}>
    {#each parts as part, i (i)}
      {#if part.type === 'mark'}
        <mark class="rounded-sm bg-kumo-warning/50 text-kumo-default">{part.value}</mark>
      {:else}
        <span>{part.value}</span>
      {/if}
    {/each}
  </span>
{/if}
