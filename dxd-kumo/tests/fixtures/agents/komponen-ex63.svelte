<script>
  import { Toasty } from '@dxd/kumo';

  let { children } = $props();
</script>

<Toasty>
  {@render children?.()}
</Toasty>
