<script>
  // Pagination.Separator — 1:1 port of upstream PaginationSeparator.
  import { cn } from '../../utils/cn.js';

  let { class: klass = '', className = '' } = $props();
</script>

<div
  data-slot="pagination-separator"
  class={cn('mx-2 h-6 border-l border-kumo-hairline max-sm:hidden', klass, className)}
></div>
