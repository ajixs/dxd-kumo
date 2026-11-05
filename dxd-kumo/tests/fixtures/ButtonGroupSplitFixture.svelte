<script>
  import Icon from '../../src/lib/custom/Icon.svelte';
  import Button from '../../src/lib/custom/Button.svelte';
  import ButtonGroup from '../../src/lib/custom/ButtonGroup.svelte';
</script>

<ButtonGroup aria-label="Deploy">
  <Button variant="primary">Deploy</Button>
  <Button variant="primary" shape="square" aria-label="More deploy options">
    <Icon name="caret-down" size={18} />
  </Button>
</ButtonGroup>
