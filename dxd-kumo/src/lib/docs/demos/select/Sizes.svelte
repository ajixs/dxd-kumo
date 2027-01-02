<script>
  import { Select } from '@dxd/kumo';
</script>

<div class="grid gap-5">
  <div class="flex items-center gap-3">
    <span class="w-10 text-sm text-kumo-subtle">xs</span>
    <Select
      aria-label="Select size xs"
      size="xs"
      class="w-full max-w-[200px]"
      placeholder="Choose..."
      items={{ a: 'Option A', b: 'Option B' }}
    />
  </div>
  <div class="flex items-center gap-3">
    <span class="w-10 text-sm text-kumo-subtle">sm</span>
    <Select
      aria-label="Select size sm"
      size="sm"
      class="w-full max-w-[200px]"
      placeholder="Choose..."
      items={{ a: 'Option A', b: 'Option B' }}
    />
  </div>
  <div class="flex items-center gap-3">
    <span class="w-10 text-sm text-kumo-subtle">base</span>
    <Select
      aria-label="Select size base"
      size="base"
      class="w-full max-w-[200px]"
      placeholder="Choose..."
      items={{ a: 'Option A', b: 'Option B' }}
    />
  </div>
  <div class="flex items-center gap-3">
    <span class="w-10 text-sm text-kumo-subtle">lg</span>
    <Select
      aria-label="Select size lg"
      size="lg"
      class="w-full max-w-[200px]"
      placeholder="Choose..."
      items={{ a: 'Option A', b: 'Option B' }}
    />
  </div>
</div>
