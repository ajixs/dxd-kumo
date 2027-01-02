<script>
  import { Select } from '@dxd/kumo';

  const planets = {
    mercury: 'Mercury',
    venus: 'Venus',
    earth: 'Earth',
    mars: 'Mars',
    jupiter: 'Jupiter',
    saturn: 'Saturn',
    uranus: 'Uranus',
  };
</script>

<div class="flex flex-wrap items-start gap-8">
  <Select
    label="Anchored (default)"
    description="Opens below the trigger"
    class="w-full max-w-[200px]"
    defaultValue="mars"
    items={planets}
  />
  <Select
    label="Aligned to selection"
    description="Selected option lands on the trigger"
    class="w-full max-w-[200px]"
    defaultValue="mars"
    items={planets}
  />
</div>
