<script>
  import Collapsible from '../../src/lib/custom/Collapsible.svelte';
  import CollapsibleTrigger from '../../src/lib/custom/CollapsibleTrigger.svelte';
  import CollapsiblePanel from '../../src/lib/custom/CollapsiblePanel.svelte';
  import CollapsibleContent from '../../src/lib/custom/CollapsiblePanel.svelte';
  import CollapsibleDefaultTrigger from '../../src/lib/custom/CollapsibleDefaultTrigger.svelte';
  import CollapsibleDefaultPanel from '../../src/lib/custom/CollapsibleDefaultPanel.svelte';

  let {
    mode = 'default',
    open = undefined,
    onOpenChange = undefined,
    defaultOpen = false,
    disabled = false,
    keepMounted = false,
    onTriggerClick = undefined,
  } = $props();
</script>

{#if mode === 'default'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleDefaultTrigger>Show details</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel {keepMounted}>Panel content</CollapsibleDefaultPanel>
  </Collapsible>
{:else if mode === 'input'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleDefaultTrigger>Edit details</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel {keepMounted}>
      <input data-testid="panel-input" placeholder="Type here…" />
    </CollapsibleDefaultPanel>
  </Collapsible>
{:else if mode === 'render'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleTrigger render={customRenderContent}>
      {#snippet customRenderContent(props)}
        <button data-testid="custom-trigger" {...props}>Custom label</button>
      {/snippet}
    </CollapsibleTrigger>
    <CollapsiblePanel {keepMounted}>Raw panel content</CollapsiblePanel>
  </Collapsible>
{:else if mode === 'conflict'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleTrigger
      aria-expanded="caller"
      data-state="caller"
      type="submit"
      data-caller="yes"
      onclick={() => {}}
    >
      Toggle
    </CollapsibleTrigger>
    <CollapsiblePanel data-state="caller" data-caller="yes" hidden={false}>
      Raw panel content
    </CollapsiblePanel>
  </Collapsible>
{:else if mode === 'compose-raw'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleTrigger onclick={() => onTriggerClick?.('raw')}>Toggle</CollapsibleTrigger>
    <CollapsiblePanel {keepMounted}>Raw panel content</CollapsiblePanel>
  </Collapsible>
{:else if mode === 'compose-default'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleDefaultTrigger onclick={() => onTriggerClick?.('default')}>
      Show details
    </CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel {keepMounted}>Panel content</CollapsibleDefaultPanel>
  </Collapsible>
{:else if mode === 'compose-render'}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleTrigger
      onclick={() => onTriggerClick?.('render')}
      render={composeRenderContent}
    >
      {#snippet composeRenderContent(props)}
        <button data-testid="composed-trigger" {...props}>Custom label</button>
      {/snippet}
    </CollapsibleTrigger>
    <CollapsiblePanel {keepMounted}>Raw panel content</CollapsiblePanel>
  </Collapsible>
{:else}
  <Collapsible {open} {onOpenChange} {defaultOpen} {disabled}>
    <CollapsibleTrigger>Toggle</CollapsibleTrigger>
    <CollapsiblePanel {keepMounted}>Raw panel content</CollapsiblePanel>
  </Collapsible>
{/if}
