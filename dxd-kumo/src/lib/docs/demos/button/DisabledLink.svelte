<script>
  import { LinkButton } from '@dxd/kumo';
</script>

<div class="flex flex-wrap items-center gap-3">
  <LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
  <LinkButton
    href="/components/link"
    variant="secondary"
    disabled
    title="You need edit access to continue"
  >
    Disabled with tooltip
  </LinkButton>
</div>
