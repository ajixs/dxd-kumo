<script>
  import Collapsible from '../../src/lib/custom/Collapsible.svelte';
  import CollapsibleTrigger from '../../src/lib/custom/CollapsibleTrigger.svelte';
  import CollapsibleContent from '../../src/lib/custom/CollapsibleContent.svelte';
  import CollapsibleDefaultTrigger from '../../src/lib/custom/CollapsibleDefaultTrigger.svelte';
  import CollapsibleDefaultPanel from '../../src/lib/custom/CollapsibleDefaultPanel.svelte';

  let {
    mode = 'default',
    open = undefined,
    onOpenChange = undefined,
    defaultOpen = false,
    disabled = false,
    forceMount = false,
  } = $props();
</script>

{#if mode === 'default'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleDefaultTrigger>Show details</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel {forceMount}>Panel content</CollapsibleDefaultPanel>
  </Collapsible>
{:else}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleTrigger>Toggle</CollapsibleTrigger>
    <CollapsibleContent {forceMount}>Raw panel content</CollapsibleContent>
  </Collapsible>
{/if}
