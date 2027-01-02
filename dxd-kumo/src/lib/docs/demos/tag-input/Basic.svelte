<script>
  import { TagInput } from '@dxd/kumo';

  let tags = $state(['kumo', 'svelte']);
</script>

<div class="w-full max-w-xs">
  <TagInput
    label="Labels"
    value={tags}
    onValueChange={(next) => (tags = next)}
    placeholder="Add a label"
  />
</div>
