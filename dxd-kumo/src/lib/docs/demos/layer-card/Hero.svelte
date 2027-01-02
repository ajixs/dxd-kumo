<script>
  import { LayerCard, LayerCardPrimary, LayerCardSecondary, Button, Icon } from "@dxd/kumo";
</script>

<LayerCard>
  <LayerCardSecondary class="flex items-center justify-between">
    <div>Next Steps</div>
    <Button variant="ghost" size="sm" shape="square" aria-label="Go to next steps">
      <Icon name="arrow-right" size={16} />
    </Button>
  </LayerCardSecondary>
  <LayerCardPrimary>Get started with Kumo</LayerCardPrimary>
</LayerCard>
