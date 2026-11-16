<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Horizontal divider line between sidebar sections.
   */
  let { class: klass = undefined, className = undefined, ...rest } = $props();
</script>

<div {...rest} data-sidebar="separator" class={cn('my-3 px-2', klass, className)}>
  <div class="border-b border-kumo-line"></div>
</div>
