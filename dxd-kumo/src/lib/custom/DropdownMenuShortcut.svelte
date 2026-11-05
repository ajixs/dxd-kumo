<script>
  import { mergeProps } from 'svelte-toolbelt';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', ...rest } = $props();
</script>

<!-- DropdownMenu.Shortcut — presentational span for keyboard shortcut hints,
     matching upstream `DropdownMenuShortcut` (`ml-auto text-xs tracking-widest
     opacity-60`). It is presentation only: no interactive primitive. -->

<span {...mergeProps(rest, {
  'data-kumo-component': 'DropdownMenu',
  'data-kumo-part': 'shortcut',
  class: cn(
    'ml-auto text-xs tracking-widest opacity-60',
    klass,
  ),
})}>
  {@render children?.()}
</span>
