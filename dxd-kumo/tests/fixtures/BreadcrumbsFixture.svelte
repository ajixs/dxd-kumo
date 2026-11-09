<script>
  // Fixture exercising the Breadcrumbs compound surface for the vitest suite.
  import { Breadcrumbs } from '@dxd/kumo/components/breadcrumbs';
  import { Icon } from '@dxd/kumo/components/icon';
</script>

<div>
  <div data-testid="basic">
    <Breadcrumbs>
      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
    </Breadcrumbs>
  </div>

  <div data-testid="with-icons">
    <Breadcrumbs>
      <Breadcrumbs.Link href="#">
      {#snippet icon()}<Icon name="house" />{/snippet}Home</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Current>Current Project</Breadcrumbs.Current>
    </Breadcrumbs>
  </div>

  <div data-testid="loading">
    <Breadcrumbs>
      <Breadcrumbs.Link href="#">
      {#snippet icon()}<Icon name="house" />{/snippet}Home</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Current loading />
    </Breadcrumbs>
  </div>

  <div data-testid="root">
    <Breadcrumbs>
      <Breadcrumbs.Current>
      {#snippet icon()}<Icon name="house" />{/snippet}Worker Analytics</Breadcrumbs.Current>
    </Breadcrumbs>
  </div>

  <div data-testid="clipboard">
    <Breadcrumbs>
      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
      <Breadcrumbs.Clipboard text="https://example.com/docs/breadcrumbs" />
    </Breadcrumbs>
  </div>

  <div data-testid="sm">
    <Breadcrumbs size="sm">
      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Link href="#">Components</Breadcrumbs.Link>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
    </Breadcrumbs>
  </div>
</div>
