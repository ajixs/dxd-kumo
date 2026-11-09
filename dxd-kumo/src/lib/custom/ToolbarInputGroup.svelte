<script>
  // Toolbar.InputGroup — 1:1 port of upstream toolbar.tsx (InputGroupRoot).
  // One toolbar item rendered as an InputGroup (inline addon/suffix support).
  //
  // Divergence: upstream clones `InputGroup.Input` children into base-ui
  // Toolbar.Input to register them in the roving focus order and to forward
  // the group's aria-label/aria-labelledby. The Svelte port resolves toolbar
  // items from the rendered DOM instead (see Toolbar.svelte), so the inner
  // input participates in the roving focus order without cloning; aria
  // attributes are spread onto the group container via props, matching the
  // InputGroup port's rest-spread behavior.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import InputGroup from './InputGroup.svelte';
  import { TOOLBAR_CONTROL_STYLES } from './toolbar-variants.js';

  let {
    children,
    class: className = '',
    ...rest
  } = $props();

  const toolbar = getContext('toolbar');
  const size = $derived(toolbar?.size ?? 'base');
</script>

<InputGroup class={cn(TOOLBAR_CONTROL_STYLES, className)} {size} {...rest}>
  {@render children?.()}
</InputGroup>
