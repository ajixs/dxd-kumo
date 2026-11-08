<script>
  // SelectGroup — 1:1 port of upstream Select.Group
  // (select.tsx:663-688). Wrapper over bits-ui Select.Group that renders
  // a div role=group + aria-labelledby from the heading inside it.
  import { Select as BitsSelect } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(cn(klass, className));
</script>

<BitsSelect.Group class={classes} {...rest}>
  {@render children?.()}
</BitsSelect.Group>
