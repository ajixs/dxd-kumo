<script>
  import { cn } from '../../utils/cn.js';
  import Code from './Code.svelte';

  let {
    code,
    lang = 'ts',
    class: klass = '',
    ...rest
  } = $props();
</script>

<div
  data-kumo-component="Code"
  data-kumo-part="block"
  class={cn(
    'min-w-0 rounded-md border border-kumo-fill bg-kumo-base [&>pre]:p-2.5!',
    klass
  )}
  {...rest}
>
  <Code {code} {lang} />
</div>
