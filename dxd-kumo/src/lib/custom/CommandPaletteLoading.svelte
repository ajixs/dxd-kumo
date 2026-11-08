<script>
  // CommandPaletteLoading — spinner Loader di tengah (consumer menampilkan kondisional).
  import { cn } from '../../utils/cn.js';
  import Loader from './Loader.svelte';

  let { children, class: klass = '', className = '' } = $props();

  const classes = $derived(cn('flex items-center justify-center p-8', klass, className));
</script>

<div
  class={classes}
  data-kumo-component="CommandPalette"
  data-kumo-part="loading"
>
  {#if children}
    {@render children()}
  {:else}
    <Loader size={24} />
  {/if}
</div>
