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

<div class="grid gap-5 sm:grid-cols-2">
  <Select label="side=bottom (default)" class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
  <Select label="side=top" side="top" class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
  <Select label="align=end" align="end" class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
  <Select label="sideOffset=12" sideOffset={12} class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
</div>
