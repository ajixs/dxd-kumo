<script>
  // Host for the Grid audit: every variant, every gap, mobileDivider and the
  // GridItem wrapper form.
  import { Grid, GridItem } from '../../src/lib/custom/index.js';

  let { mode = 'variant', variant = '2up', gap = 'base', mobileDivider = false } = $props();
</script>

{#if mode === 'variant'}
  <Grid {variant} {gap} {mobileDivider}>
    <Grid item><div>1</div></Grid>
    <Grid item><div>2</div></Grid>
    <Grid item><div>3</div></Grid>
  </Grid>
{:else if mode === 'gridItem'}
  <Grid variant="2up" gap="sm">
    <GridItem><div>a</div></GridItem>
    <GridItem><div>b</div></GridItem>
  </Grid>
{:else if mode === 'divider'}
  <Grid variant="4up" gap="sm" {mobileDivider}>
    <Grid item><div>1</div></Grid>
    <Grid item><div>2</div></Grid>
    <Grid item><div>3</div></Grid>
    <Grid item><div>4</div></Grid>
  </Grid>
{:else if mode === 'noVariant'}
  <Grid><Grid item><div>x</div></Grid></Grid>
{:else if mode === 'nested'}
  <Grid variant="2up">
    <Grid item>
      <Grid variant="3up" gap="sm">
        <Grid item><div>n1</div></Grid>
        <Grid item><div>n2</div></Grid>
      </Grid>
    </Grid>
    <Grid item><div>outer</div></Grid>
  </Grid>
{:else if mode === 'classPassthrough'}
  <Grid variant="2up" class="max-w-lg">
    <Grid item class="col-span-2"><div>wide</div></Grid>
  </Grid>
{/if}
