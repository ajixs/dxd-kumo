<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let { class: klass = '', ...rest } = $props();
</script>

<BitsMenu.Separator {...rest} class={cn('-mx-1 my-1 h-px bg-kumo-hairline', klass)} />
