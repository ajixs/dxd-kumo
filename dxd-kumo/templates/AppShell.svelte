<script>
  import { Sidebar } from '@dxd/kumo/components/sidebar';
  import { Icon } from '@dxd/kumo/components/icon';
  import ShellMenu from './ShellMenu.svelte';
  let { title, items, current, brand, tools, children, footer, class: klass = '' } = $props();
</script>

<Sidebar.Provider mobileBreakpoint={896} class={klass}>
  <ShellMenu {title} {brand} {items} {current} {footer}/>
  <div class="workspace">
    <div class="top">
      <Sidebar.Trigger><Icon name="list" size={19}/></Sidebar.Trigger>
      <strong>{title}</strong>
      <div class="tools">{@render tools?.()}</div>
    </div>
    <main>{@render children()}</main>
  </div>
</Sidebar.Provider>

<style>
  .workspace { flex: 1; min-width: 0; }
  .top, .tools { display: flex; align-items: center; gap: 0.5rem; }
  .top { height: 58px; padding-inline: clamp(0.75rem, 2vw, 1.5rem); border-bottom: 1px solid var(--color-kumo-line); }
  .tools { margin-inline-start: auto; }
  strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.875rem; font-weight: 600; }
</style>
