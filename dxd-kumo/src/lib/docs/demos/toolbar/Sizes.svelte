<script>
  import { Toolbar } from '@dxd/kumo';

  const sizes = ['xs', 'sm', 'base', 'lg'];
</script>

<div class="grid gap-3">
  {#each sizes as size (size)}
    <div class="flex items-center gap-3">
      <span class="w-10 text-sm text-kumo-subtle">{size}</span>
      <Toolbar {size} class="w-fit">
        <Toolbar.Input aria-label={`${size} search`} class="w-32" placeholder="Search..." />
        <Toolbar.Button>Apply</Toolbar.Button>
      </Toolbar>
    </div>
  {/each}
</div>
