<script>
  import { TagInput, Button } from '@dxd/kumo';

  let topics = $state([]);

  function submitForm(event) {
    event.preventDefault();
  }
</script>

<form class="flex w-full max-w-md flex-col gap-3" onsubmit={submitForm}>
  <TagInput
    name="topics"
    required
    label="Topics"
    description="Add at least one topic, then submit."
    placeholder="Add a topic"
    value={topics}
    onValueChange={(next) => (topics = next)}
  />
  <Button type="submit" variant="primary">Submit</Button>
  {#if topics.length > 0}<code class="text-sm text-kumo-subtle">topics: {JSON.stringify(topics)}</code>{/if}
</form>
