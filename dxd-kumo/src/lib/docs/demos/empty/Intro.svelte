<script>
  import { Empty, Icon, Button } from '@dxd/kumo';
</script>

{#snippet packageIcon()}
  <Icon name="package" size={48} />
{/snippet}

{#snippet emptyContents()}
  <div class="flex flex-wrap items-center justify-center gap-2">
    <Button icon={codeIcon}>See examples</Button>
    <Button icon={globeIcon} variant="primary">View documentation</Button>
  </div>
{/snippet}

{#snippet codeIcon()}
  <Icon name="code" size={16} />
{/snippet}

{#snippet globeIcon()}
  <Icon name="globe" size={16} />
{/snippet}

<Empty
  icon={packageIcon}
  title="No packages found"
  description="Get started by installing your first package."
  commandLine="npm install @cloudflare/kumo"
  contents={emptyContents}
/>
