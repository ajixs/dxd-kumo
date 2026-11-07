<script>
  // SelectGroupLabel — 1:1 port dari upstream Select.GroupLabel
  // (select.tsx:696-721). bits-ui GroupHeading otomatis menyambungkan
  // aria-labelledby ke parent group.
  import { Select as BitsSelect } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(
    cn('px-3.5 py-1.5 text-sm font-semibold text-kumo-subtle', klass, className),
  );
</script>

<BitsSelect.GroupHeading class={classes} {...rest}>
  {@render children?.()}
</BitsSelect.GroupHeading>
