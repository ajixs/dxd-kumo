<script>
  // Toolbar.Input — 1:1 port of upstream toolbar.tsx (Input component).
  // Simple text input shorthand for toolbar items that don't need addons.
  // The marker attribute lets the Toolbar root keep its rounded corners when
  // an inner input is focused (upstream: `[&>*_[data-kumo-toolbar-input]`]).
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import Input from './Input.svelte';
  import { TOOLBAR_CONTROL_STYLES } from './toolbar-variants.js';

  let {
    class: className = '',
    style = undefined,
    ...rest
  } = $props();

  const toolbar = getContext('toolbar');
  const size = $derived(toolbar?.size ?? 'base');
</script>

<Input
  {...rest}
  class={cn(className, TOOLBAR_CONTROL_STYLES)}
  {size}
  {style}
  data-kumo-toolbar-input=""
/>
