<script>
  import { cn } from '../../utils/cn.js';
  import { KUMO_BUTTON_GROUP_STYLING } from './button-group-variants.js';

  let {
    class: klass = '',
    children,
    // The group must always report role="group" to assistive technology —
    // mixing independent controls into one group is a semantic error.
    role: _ignoredRole,
    ...rest
  } = $props();

  const groupClasses = $derived(
    cn(KUMO_BUTTON_GROUP_STYLING.baseClasses, klass)
  );
</script>

<div
  role="group"
  data-kumo-component="ButtonGroup"
  class={groupClasses}
  {...rest}
>
  {@render children?.()}
</div>
