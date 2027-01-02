<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
</script>

<Grid variant="2up" gap="base">
  <Grid item variant="2up">
    <LayerCard class="rounded-lg p-4 overflow-visible">
      <Text bold>Item 1</Text>
      <Text variant="secondary">First grid item</Text>
    </LayerCard>
  </Grid>
  <Grid item variant="2up">
    <LayerCard class="rounded-lg p-4 overflow-visible">
      <Text bold>Item 2</Text>
      <Text variant="secondary">Second grid item</Text>
    </LayerCard>
  </Grid>
</Grid>
