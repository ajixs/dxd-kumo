<script>
  // Host for the InlineCopyText audit: string children, rich children with an
  // explicit value, custom labels, and the group-reveal wrapper.
  import { InlineCopyText } from '../../src/lib/custom/index.js';

  let { mode = 'string', onCopy = undefined } = $props();
</script>

{#snippet richContent()}
  <span>Database ID: <strong>f86b3f10…</strong></span>
{/snippet}

{#if mode === 'string'}
  <InlineCopyText>f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5</InlineCopyText>
{:else if mode === 'labels'}
  <InlineCopyText
    labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
  >f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5</InlineCopyText>
{:else if mode === 'rich'}
  <InlineCopyText
    value="f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5"
    variant="body"
    labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
    children={richContent}
  />
{:else if mode === 'group'}
  <div class="group">
    <InlineCopyText
      labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
    >f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5</InlineCopyText>
  </div>
{:else if mode === 'onCopy'}
  <InlineCopyText {onCopy}>abc-123</InlineCopyText>
{/if}
