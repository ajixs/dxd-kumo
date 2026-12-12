<script>
  // Sidebar navigation for the dashboard pages. Each destination is a real
  // page, so the browser owns navigation and the active item comes from the
  // host page.
  //
  // Icons are literal, not decorative: house = overview, globe = traffic,
  // cloud-arrow-up = deployments. The failure panel uses warning/check states.
  import Sidebar from '../custom/sidebar-compound.js';
  import Icon from '../custom/Icon.svelte';

  let { active = 'overview' } = $props();
</script>

{#snippet overviewIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet trafficIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet deploymentsIcon()}<Icon name="cloud-arrow-up" size={16} />{/snippet}

<Sidebar.Group>
  <Sidebar.GroupLabel>Monitor</Sidebar.GroupLabel>
  <Sidebar.Menu>
    <Sidebar.MenuButton
      href="/dashboard.html"
      icon={overviewIcon}
      active={active === 'overview'}
      aria-current={active === 'overview' ? 'page' : undefined}
    >
      Overview
    </Sidebar.MenuButton>
    <Sidebar.MenuButton
      href="/traffic.html"
      icon={trafficIcon}
      active={active === 'traffic'}
      aria-current={active === 'traffic' ? 'page' : undefined}
    >
      Traffic
    </Sidebar.MenuButton>
    <Sidebar.MenuButton
      href="/deployments.html"
      icon={deploymentsIcon}
      active={active === 'deployments'}
      aria-current={active === 'deployments' ? 'page' : undefined}
    >
      Deployments
    </Sidebar.MenuButton>
  </Sidebar.Menu>
</Sidebar.Group>