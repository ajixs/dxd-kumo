<script>
  // AutocompleteItem — item opsi dropdown Autocomplete.
  // Props: value (string label), onSelect (fn(label)), className.
  import { cn } from '../../utils/cn.js';

  let { value, onSelect, className = '' } = $props();

  function handleClick(event) {
    event.stopPropagation();
    onSelect?.(value);
  }
</script>

<div
  role="option"
  aria-selected="false"
  data-kumo-component="Autocomplete"
  data-kumo-part="item"
  class={cn(
    'group mx-1.5 grid cursor-pointer grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5 text-base',
    'data-highlighted:bg-kumo-tint data-selected:font-medium',
    'hover:bg-kumo-tint transition-colors',
    className,
  )}
  onclick={handleClick}
>
  <div class="col-start-1 truncate">{String(value)}</div>
  <div class="col-start-2 flex items-center justify-center">
    {#if false}
      <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56A8,8,0,0,1,45.66,138.34L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
      </svg>
    {/if}
  </div>
</div>
