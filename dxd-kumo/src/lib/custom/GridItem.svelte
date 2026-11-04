<script>
  import Grid from './Grid.svelte';

  let { children, ...props } = $props();
</script>

<Grid item {...props}>
  {@render children?.()}
</Grid>
