<script>
  import Badge from '../custom/Badge.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  const variants = ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'red', 'green', 'blue', 'purple', 'orange', 'teal', 'neutral', 'outline', 'beta'];
  const code = `<Badge variant="success">Active</Badge>\n<Badge variant="warning" appearance="dot">Pending</Badge>`;
</script>
<h1>Badge</h1>
<p>Small status label for categorizing or highlighting content.</p>
<ComponentExample code={code} controlled>
  <Badge variant="success">Active</Badge>
  <Badge variant="warning" appearance="dot">Pending</Badge>
</ComponentExample>
<h2>Variants</h2>
<div class="variant-list">{#each variants as variant (variant)}<Badge {variant}>{variant}</Badge>{/each}</div>
<h2>API Reference</h2>
<PropsTable component="Badge" />
<style>.variant-list { display:flex; flex-wrap:wrap; gap:.5rem; margin:1rem 0; }</style>
