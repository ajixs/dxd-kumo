<script>
  import { Tabs } from '@dxd/kumo';

  let {
    value = undefined,
    onValueChange = undefined,
  } = $props();

  // Accept changes from the child: when onValueChange fires, write back into
  // boundValue so the binding propagates and the tab becomes active.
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

  // External parent update: simulate the parent writing into the bound prop.
  $effect(() => {
    const handler = (e) => {
      boundValue = e.detail;
    };
    window.addEventListener('tabs:external-update', handler);
    return () => window.removeEventListener('tabs:external-update', handler);
  });
</script>

<Tabs {tabs} bind:value={boundValue} onValueChange={handleValueChange} />

<div data-testid="tab-panels">
  <Tabs.Root bind:value={boundValue}>
    <Tabs.List>
      <Tabs.Trigger value="tab1">T1</Tabs.Trigger>
      <Tabs.Trigger value="tab2">T2</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="tab1">Panel 1</Tabs.Content>
    <Tabs.Content value="tab2">Panel 2</Tabs.Content>
  </Tabs.Root>
</div>
