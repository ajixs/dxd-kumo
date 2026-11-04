<script>
  import { cn } from '../../utils/cn.js';
  import { codeVariants } from './code-variants.js';

  let {
    code,
    lang = 'ts',
    class: klass = '',
    style,
    ...rest
  } = $props();
</script>

<pre
  data-kumo-component="Code"
  class={cn(codeVariants({ lang }), klass)}
  style={style}
  {...rest}
>{code}</pre>
