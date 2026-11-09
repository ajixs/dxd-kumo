<script>
  // `LayerDialog.Separator` — a full-width divider between sections of
  // `LayerDialog.Body` (upstream `LayerDialogSeparator`).
  import { cn } from '../../utils/cn.js';

  let { class: className = '', ...rest } = $props();
</script>

<hr class={cn('-mx-4 my-4 h-px border-0 bg-kumo-hairline sm:-mx-4.5', className)} {...rest} />
