<script>
  // Port of kumo/src/components/chart/timeseries-tooltip.tsx.
  // Renders the tooltip content for the TimeseriesChart: a timestamp header,
  // the series (or marker) rows, an optional "+N more" footer, and an optional
  // supplemental footer provided by the consumer.
  import Text from './Text.svelte';

  let { state, formatValue = undefined, formatTimestamp, footer = undefined } = $props();
</script>

{#if state.type === 'marker'}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <!-- Marker tooltip -->
  {#if state.markers.length === 1}
    <div class="mb-1 text-xs font-semibold text-kumo-default">
      {formatTimestamp(state.markers[0].timestamp)}
    </div>
  {/if}
  <div class="space-y-1">
    {#each state.markers as marker, index (marker.timestamp + '-' + marker.label + '-' + index)}
      <div>
        <div class="flex items-center gap-2 text-xs text-kumo-default">
          <span
            class="h-3 w-3 shrink-0 rounded-full"
            style="background-color: {marker.color ?? state.color}"
          ></span>
          <span class="font-medium">{marker.label ?? 'Reference marker'}</span>
          {#if state.markers.length > 1}
            <span class="text-kumo-subtle">{formatTimestamp(marker.timestamp)}</span>
          {/if}
        </div>
        {#if marker.description}
          <div class="mt-0.5 ml-5 text-xs text-kumo-default">{marker.description}</div>
        {/if}
      </div>
    {/each}
  </div>
  {#if state.rows.length > 0}
    <div class="mt-2 border-t border-kumo-line pt-2">
      {@render seriesTooltipRows(state.rows, state.hiddenCount, formatValue)}
    </div>
  {/if}
{:else}
  <div class="mb-1 text-xs font-semibold text-kumo-default">
    {formatTimestamp(state.ts)}
  </div>
  {@render seriesTooltipRows(state.rows, state.hiddenCount, formatValue)}
{/if}
{#if footer}
  <div class="mt-1">
    <Text variant="secondary" size="xs">{footer}</Text>
  </div>
{/if}

{#snippet seriesTooltipRows(rows, hiddenCount, formatValue)}
  {#each rows as row (row.name)}
    <div class="flex items-center justify-between gap-4 py-0.5">
      <div class="flex min-w-0 items-center gap-2">
        <span class="h-3 w-3 shrink-0 rounded-full" style="background-color: {row.color}"></span>
        <span class="truncate text-xs font-medium text-kumo-default" title={row.name}>
          {row.name}
        </span>
      </div>
      <span class="shrink-0 text-xs font-semibold text-kumo-default">
        {formatValue ? formatValue(row.value) : formatDefaultValue(row.value)}
      </span>
    </div>
  {/each}
  {#if hiddenCount > 0}
    <div class="mt-1 text-xs text-kumo-subtle">+{hiddenCount} more</div>
  {/if}
{/snippet}

<script context="module">
  const defaultNumberFormat = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 3,
  });

  function formatDefaultValue(value) {
    if (Number.isInteger(value)) return String(value);
    return defaultNumberFormat.format(value);
  }
</script>
