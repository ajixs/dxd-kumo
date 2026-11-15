<script>
  import InlineCopyText from '../../src/lib/custom/InlineCopyText.svelte';

  const copyValue = 'f86b3f10-value';
</script>

{#snippet rich()}
  <span>Database ID: <strong>f86b3f10…</strong></span>
{/snippet}

<InlineCopyText value={copyValue} variant="body" children={rich} />
