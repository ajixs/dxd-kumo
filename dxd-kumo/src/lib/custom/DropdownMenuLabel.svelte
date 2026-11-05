<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { DROPDOWN_AUTO_INSET_CLASS } from './dropdown-variants.js';

  let { children, inset = false, class: klass = '', ...rest } = $props();
</script>

<BitsMenu.GroupHeading {...rest} class={cn('px-2 py-1.5 text-base font-semibold', DROPDOWN_AUTO_INSET_CLASS, inset && 'pl-8', klass)}>
  {@render children?.()}
</BitsMenu.GroupHeading>
