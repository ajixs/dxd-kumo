<script>
  import { Meter } from '@dxd/kumo';
</script>

<!-- 100 dari 200 = bar setengah -->
<Meter label="Custom range" value={100} max={200} />

<!-- 30 dalam rentang 20..40 = bar setengah -->
<Meter label="Offset" value={30} min={20} max={40} />
