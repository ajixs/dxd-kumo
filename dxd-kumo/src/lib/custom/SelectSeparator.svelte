<script>
  // SelectSeparator — 1:1 port of upstream Select.Separator
  // (select.tsx:740-755).
  //
  // LIVE PARITY NOTE (kumo-ui.com/components/select, Nov 6 2026):
  // the live separator is NOT role=separator but a div role=presentation
  // with classes my-1 h-px bg-kumo-hairline. bits-ui has no Select.Separator,
  // so we render our own div with the same attributes.
  import { cn } from '../../utils/cn.js';

  let { class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(cn('my-1 h-px bg-kumo-hairline', klass, className));
</script>

<div role="presentation" class={classes} {...rest}></div>
