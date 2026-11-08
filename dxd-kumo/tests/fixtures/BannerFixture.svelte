<script>
  // Fixture exercising the Banner compound surface for the vitest suite.
  import { Banner } from '@dxd/kumo/components/banner';
  import { Link } from '@dxd/kumo/components/link';

  let dismissed = $state(0);
</script>

<div>
  <Banner
    data-testid="base-banner"
    title="System status"
    description="All systems operational."
  >
    {#snippet icon()}<svg data-testid="base-icon" />{/snippet}
  </Banner>

  <Banner
    data-testid="secondary-banner"
    variant="secondary"
    title="Maintenance scheduled"
    description="This service will be unavailable for 10 minutes."
  />

  <Banner
    data-testid="action-banner"
    variant="error"
    title="Save failed"
    description="We couldn't save your changes. Please try again."
  >
    {#snippet action()}
      <Banner.Action data-testid="cta">Retry</Banner.Action>
      <Banner.Action variant="ghost" data-testid="dismiss" aria-label="Dismiss" onclick={() => dismissed++}>
        {#snippet icon()}<svg data-testid="dismiss-icon" />{/snippet}
      </Banner.Action>
    {/snippet}
  </Banner>

  <Banner
    data-testid="sm-banner"
    size="sm"
    description="A DNS record for puppies.cloudflare.dev already exists in this zone."
  >
    {#snippet action()}
      <Link href="#manage" data-testid="sm-action">Manage DNS</Link>
    {/snippet}
  </Banner>

  <Banner
    data-testid="sm-cta-banner"
    size="sm"
    description="A DNS record for puppies.cloudflare.dev already exists in this zone."
  >
    {#snippet action()}
      <Banner.Action data-testid="sm-cta">Manage DNS</Banner.Action>
    {/snippet}
  </Banner>

  <Banner data-testid="legacy-banner" text="Legacy text banner" />
  <span data-testid="dismiss-count">{dismissed}</span>
</div>
