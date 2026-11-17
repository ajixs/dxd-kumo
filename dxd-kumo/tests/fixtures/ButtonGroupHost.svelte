<script>
  // Host for the ButtonGroup audit: a real split button with a dropdown.
  import { Button, ButtonGroup, DropdownMenu, Icon } from '../../src/lib/custom/index.js';

  let { labelled = true, size = 'base' } = $props();
</script>

{#snippet chevron()}
  <Icon name="caret-down" size={16} />
{/snippet}

<ButtonGroup aria-label={labelled ? 'Deploy' : undefined}>
  <Button variant="primary" {size}>Deploy</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button
          variant="primary"
          {size}
          icon={chevron}
          aria-label="More deploy options"
          {...props}
        />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  </DropdownMenu.Root>
</ButtonGroup>
