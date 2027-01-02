<script>
  import { LayerCard, LayerCardPrimary, LayerCardSecondary, Input } from "@dxd/kumo";
  let filter = $state("all");
  let search = $state("");
  const origins = [
    { origin: "challenges.cloudflare.com", s2xx: 1, s3xx: 0, s4xx: 0, s5xx: 0, duration: "95.4ms" },
    { origin: "Unknown", s2xx: 19, s3xx: 2, s4xx: 7, s5xx: 1, duration: "463.7ms" },
    { origin: "api.example.com", s2xx: 42, s3xx: 5, s4xx: 3, s5xx: 0, duration: "128.1ms" }
  ];
  let filtered = $derived(
    origins.filter((o) => {
      if (filter === "2xx" && o.s2xx === 0) return false;
      if (filter === "4xx" && o.s4xx === 0) return false;
      if (filter === "3xx" && o.s3xx === 0) return false;
      if (filter === "5xx" && o.s5xx === 0) return false;
      if (search && !o.origin.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
  );
</script>

<LayerCard class="w-full max-w-[540px]">
  <LayerCardSecondary>Subrequests</LayerCardSecondary>
  <LayerCardPrimary>
    <div class="mb-2 flex items-center gap-3">
      <Input
        size="sm"
        placeholder="Filter origins…"
        aria-label="Filter origins"
        value={search}
        oninput={(e) => (search = e.target.value)}
        class="min-w-0 flex-1"
      />
      <div class="flex shrink-0 gap-1" role="tablist" aria-label="Status filter">
        {#each ["all", "2xx", "3xx", "4xx", "5xx"] as t (t)}
          <button
            type="button"
            role="tab"
            aria-selected={filter === t}
            class="rounded px-2 py-1 text-xs {filter === t ? 'bg-kumo-fill font-medium' : 'text-kumo-subtle'}"
            onclick={() => (filter = t)}
          >{t === "all" ? "All" : t}</button>
        {/each}
      </div>
    </div>
    <div class="-mx-1 text-sm">
      <div class="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-kumo-fill px-1 pb-2 text-xs font-medium text-kumo-subtle">
        <span>Origin</span>
        <span class="w-28 text-right">Requests</span>
        <span class="w-20 text-right">Duration</span>
      </div>
      {#each filtered as row, i (i)}
        <div class="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 px-1 py-2.5 {i < filtered.length - 1 ? 'border-b border-kumo-hairline' : ''}">
          <span class="truncate font-medium text-kumo-default">{row.origin}</span>
          <div class="flex w-28 items-center justify-end gap-1.5">
            {#if row.s2xx > 0}<span class="rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">2xx {row.s2xx}</span>{/if}
            {#if row.s4xx > 0}<span class="rounded bg-red-100 px-2 py-0.5 text-xs text-red-700">4xx {row.s4xx}</span>{/if}
          </div>
          <span class="w-20 text-right text-kumo-subtle">{row.duration}</span>
        </div>
      {/each}
    </div>
    <div class="-mx-1 border-t border-kumo-fill pt-2 text-xs text-kumo-subtle">
      Showing {filtered.length} of {origins.length}
    </div>
  </LayerCardPrimary>
</LayerCard>
