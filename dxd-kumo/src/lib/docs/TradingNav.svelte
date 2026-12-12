<script>
  // Section navigation for the trading page. The sections are real anchors in
  // the same document, and the mobile sheet closes after a destination is
  // chosen.
  import Sidebar from '../custom/sidebar-compound.js';
  import Icon from '../custom/Icon.svelte';
  import { useSidebar } from '../custom/sidebar-context.svelte.js';

  let { active = 'overview', onNavigate = () => {} } = $props();

  const sidebar = useSidebar();

  function go(id) {
    onNavigate(id);
    if (sidebar.isMobile) sidebar.setOpenMobile(false);
  }
</script>

{#snippet overviewIcon()}<Icon name="grid-four" size={16} />{/snippet}
{#snippet marketsIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet tradeIcon()}<Icon name="sliders-horizontal" size={16} />{/snippet}
{#snippet portfolioIcon()}<Icon name="package" size={16} />{/snippet}
{#snippet ordersIcon()}<Icon name="list" size={16} />{/snippet}

<Sidebar.Group>
  <Sidebar.GroupLabel>Trading</Sidebar.GroupLabel>
  <Sidebar.Menu>
    <Sidebar.MenuButton
      icon={overviewIcon}
      active={active === 'overview'}
      aria-current={active === 'overview' ? 'location' : undefined}
      onclick={() => go('overview')}
    >
      Overview
    </Sidebar.MenuButton>
    <Sidebar.MenuButton
      icon={marketsIcon}
      active={active === 'markets'}
      aria-current={active === 'markets' ? 'location' : undefined}
      onclick={() => go('markets')}
    >
      Markets
    </Sidebar.MenuButton>
    <Sidebar.MenuButton
      icon={tradeIcon}
      active={active === 'trade'}
      aria-current={active === 'trade' ? 'location' : undefined}
      onclick={() => go('trade')}
    >
      Trade
    </Sidebar.MenuButton>
    <Sidebar.MenuButton
      icon={portfolioIcon}
      active={active === 'portfolio'}
      aria-current={active === 'portfolio' ? 'location' : undefined}
      onclick={() => go('portfolio')}
    >
      Portfolio
    </Sidebar.MenuButton>
    <Sidebar.MenuButton
      icon={ordersIcon}
      active={active === 'orders'}
      aria-current={active === 'orders' ? 'location' : undefined}
      onclick={() => go('orders')}
    >
      Orders
    </Sidebar.MenuButton>
  </Sidebar.Menu>
</Sidebar.Group>