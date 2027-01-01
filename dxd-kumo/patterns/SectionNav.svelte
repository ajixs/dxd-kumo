<script>
  import { Link } from '@dxd/kumo/components/link';
  import { DropdownMenu } from '@dxd/kumo/components/dropdown';
  import { Button } from '@dxd/kumo/components/button';

  let { items, current, label = 'Navigasi', class: klass = '' } = $props();
  const active = $derived(items.find(item => item.href === current));
</script>

{#if items.length}
  <nav aria-label={label} class={klass}>
    {#if items.length <= 4}
      <div class="links">
        {#each items as item (item.href)}
          <Link variant="plain" href={item.href} aria-current={item === active ? 'page' : undefined}>
            {item.label}
          </Link>
        {/each}
      </div>
    {/if}
    <div class:compact={items.length <= 4}>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet render(props)}
            <Button {...props} variant="ghost" aria-label={active ? label + ': ' + active.label : label}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M2 4h14M2 9h14M2 14h14"/>
              </svg>
              <span class="current">{active?.label ?? label}</span>
            </Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="start" aria-label={label}>
          {#each items as item (item.href)}
            <DropdownMenu.LinkItem href={item.href} aria-current={item === active ? 'page' : undefined}>
              <span class="entry">{item.label}</span>
              {#if item === active}<span aria-hidden="true">✓</span>{/if}
            </DropdownMenu.LinkItem>
          {/each}
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </div>
  </nav>
{/if}

<style>
  nav { container: route-nav / inline-size; min-width: 0; }
  .links { display: none; }
  .links :global([data-kumo-component="Link"]) {
    min-height: 2.5rem;
    border-bottom: 2px solid transparent;
    color: var(--text-color-kumo-subtle);
    font-size: 0.875rem;
    text-decoration: none;
    overflow-wrap: anywhere;
    min-width: 0;
  }
  .links :global([data-kumo-component="Link"]:hover) { color: var(--text-color-kumo-default); }
  .links :global([aria-current="page"]) {
    color: var(--text-color-kumo-default);
    font-weight: 600;
    border-bottom-color: var(--text-color-kumo-link);
  }
  nav :global(button) { max-width: 100%; padding-inline: 0.25rem; }
  .current { min-width: 0; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; }
  .entry { max-width: min(18rem, 65vw); overflow-wrap: anywhere; white-space: normal; flex: 1; }
  @container route-nav (min-width: 32rem) {
    .links { display: flex; flex-wrap: wrap; gap: 0 1.5rem; }
    .compact { display: none; }
  }
</style>
