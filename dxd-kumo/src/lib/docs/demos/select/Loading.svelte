<script>
  import { onMount } from 'svelte';
  import { Select } from '@dxd/kumo';

  let loading = $state(true);
  let items = $state(undefined);
  let value = $state(null);

  // Loading From Server (simulated 2s delay) — SelectLoadingDataDemo parity.
  onMount(() => {
    const timer = setTimeout(() => {
      loading = false;
      items = ['Visal', 'John', 'Alice', 'Michael', 'Sok'];
    }, 2000);
    return () => clearTimeout(timer);
  });
</script>

<div class="grid gap-5">
  <p class="text-kumo-default">Loading State</p>
  <Select aria-label="Loading select" class="w-full max-w-[200px]" loading />
  <p class="text-kumo-default">Loading From Server (simulated 2s delay)</p>
  <Select
    label="Assignee"
    class="w-full max-w-[200px]"
    loading={loading}
    value={value}
    onValueChange={(v) => (value = v)}
    placeholder="Select assignee"
    items={items}
  />
</div>
