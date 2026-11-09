<script>
  // Fixture exercising the Toolbar compound surface for the vitest suite.
  import { Toolbar } from '@dxd/kumo/components/toolbar';
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupSuffix,
  } from '@dxd/kumo/components/input-group';

  let clicks = $state(0);
</script>

<div>
  <Toolbar data-testid="toolbar">
    <Toolbar.InputGroup aria-label="Search DNS records" data-testid="group">
      <InputGroupAddon>
        <svg data-testid="group-icon" />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search DNS records" />
    </Toolbar.InputGroup>
    <Toolbar.Button aria-label="Filter" data-testid="filter">
      {#snippet icon()}<svg />{/snippet}
    </Toolbar.Button>
    <Toolbar.Button data-testid="plain">Apply</Toolbar.Button>
  </Toolbar>

  <Toolbar data-testid="toolbar-links">
    <Toolbar.Button data-testid="before">Before</Toolbar.Button>
    <Toolbar.Link href="#docs" data-testid="docs-link">Documentation</Toolbar.Link>
    <Toolbar.Button data-testid="after">After</Toolbar.Button>
  </Toolbar>

  <Toolbar data-testid="toolbar-disabled">
    <Toolbar.Button data-testid="enabled" onclick={() => clicks++}>Enabled</Toolbar.Button>
    <Toolbar.Button disabled data-testid="disabled">Disabled</Toolbar.Button>
    <Toolbar.Button loading data-testid="loading">Loading</Toolbar.Button>
    <Toolbar.Button disabled focusableWhenDisabled={false} data-testid="unfocusable">
      Skipped
    </Toolbar.Button>
    <Toolbar.Button data-testid="last">Last</Toolbar.Button>
  </Toolbar>

  <Toolbar data-testid="toolbar-input">
    <Toolbar.Input aria-label="Search records" data-testid="input" placeholder="Search" />
  </Toolbar>

  <Toolbar size="xs" data-testid="toolbar-xs">
    <Toolbar.Button data-testid="xs-button">Apply</Toolbar.Button>
  </Toolbar>

  <span data-testid="click-count">{clicks}</span>
</div>
