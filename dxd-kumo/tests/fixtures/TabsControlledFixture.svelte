<script>
  import { Tabs } from '@dxd/kumo';

  let {
    value = undefined,
    onValueChange = undefined,
  } = $props();

  // a-controlled a-accepting: state is owned by the lafixture to la-sim a parent
  let boundValue = $state(value ?? 'tab1');

  function handleValueChange(next) {
    boundValue = next;
    onValueChange?.(next);
  }

  const tabs = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];

  $effect(() => {
    const handler = (e) => {
      boundValue = e.detail;
    };
    window.addEventListener('tabs:external-update', handler);
    return () => window.removeEventListener('tabs:external-update', handler);
  });
</script>

<Tabs {tabs} bind:value={boundValue} onValueChange={handleValueChange} />
