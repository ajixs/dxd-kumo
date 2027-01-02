<script>
  import { InlineCopyText } from '@dxd/kumo';
</script>

{#snippet richContent()}
  <span>
    Database ID: <strong>f86b3f10…</strong>
  </span>
{/snippet}

<InlineCopyText
  value="f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5"
  variant="body"
  labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
  children={richContent}
/>
