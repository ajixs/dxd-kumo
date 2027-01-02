<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
  import { Text } from '@dxd/kumo';
</script>

<Banner title="Custom content supported">
  {#snippet icon()}<Icon name="info" />{/snippet}
  {#snippet description()}
    <Text class="text-inherit">
      This banner supports <strong>custom content</strong> with Text.
    </Text>
  {/snippet}
</Banner>
