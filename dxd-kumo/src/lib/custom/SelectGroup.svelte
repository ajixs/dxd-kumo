<script>
  // SelectGroup — 1:1 port dari upstream Select.Group
  // (select.tsx:663-688). Wrapper di atas bits-ui Select.Group yang
  // merender div role=group + aria-labelledby dari heading di dalamnya.
  import { Select as BitsSelect } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(cn(klass, className));
</script>

<BitsSelect.Group class={classes} {...rest}>
  {@render children?.()}
</BitsSelect.Group>
