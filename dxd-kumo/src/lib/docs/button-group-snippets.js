/**
 * Single source of truth for the ButtonGroup split-button demo.
 *
 * The docs page renders this snippet live AND shows it as copyable code, so
 * the copied snippet can never drift away from the rendered demo — both read
 * the same string. Upstream parity: button-group.tsx @example + ButtonGroupDemo.tsx.
 */
export const demoSnippet = `<ButtonGroup aria-label="Deploy">
  <Button variant="primary">Deploy</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
          <Icon name="caret-down" size={18} />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
      <DropdownMenu.Item>Deploy and tail logs</DropdownMenu.Item>
      <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup>`;
