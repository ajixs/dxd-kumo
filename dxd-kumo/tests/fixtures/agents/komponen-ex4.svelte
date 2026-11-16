<script>
  import { Banner, Icon } from '@dxd/kumo';
</script>

{#snippet description()}
  Your changes are saved and will be live in a few minutes.
{/snippet}

{#snippet action()}
  <a href="/settings">Review settings</a>
{/snippet}

<Banner
  variant="default"
  title="Changes saved"
  {description}
  {action}
/>
