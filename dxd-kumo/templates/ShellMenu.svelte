<script>
  import { Sidebar, useSidebar } from '@dxd/kumo/components/sidebar';
  import { Icon } from '@dxd/kumo/components/icon';
  let { title, brand, items, current, footer } = $props();
  const sidebar = useSidebar();
  const expanded = $derived(sidebar.isMobile || sidebar.open);
</script>

<Sidebar class="kumo-shell-menu">
  <Sidebar.Header>
    {#if brand}{@render brand(expanded)}{:else if expanded}<strong>{title}</strong>{/if}
    {#if sidebar.isMobile}<div class="close"><Sidebar.Close /></div>{/if}
  </Sidebar.Header>
  <Sidebar.Content>
    <nav aria-label={title}>
      <Sidebar.Group>
        <Sidebar.Menu>
          {#each items as item (item.href)}
            {#snippet glyph()}<Icon name={item.icon ?? 'file-text'} size={18} />{/snippet}
            <Sidebar.MenuButton icon={glyph} href={item.href} tooltip={item.label}
              active={current === item.href} aria-current={current === item.href ? 'page' : undefined}
              onclick={() => { if (sidebar.isMobile) sidebar.setOpenMobile(false); }}>
              {item.label}
            </Sidebar.MenuButton>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </nav>
  </Sidebar.Content>
  {#if footer && expanded}<Sidebar.Footer>{@render footer()}</Sidebar.Footer>{/if}
</Sidebar>

<style>
  :global(aside.kumo-shell-menu) { position: sticky; top: 0; height: 100svh; }
  :global(.kumo-shell-menu [data-sidebar="viewport"]) { overflow-y: auto; }
  .close { margin-inline-start: auto; }
  nav :global([aria-current="page"]) { color: var(--text-color-kumo-link); background: var(--color-kumo-info-tint); }
  nav :global([aria-current="page"] svg) { opacity: 1; }
</style>
