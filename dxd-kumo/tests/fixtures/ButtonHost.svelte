<script>
  // Host for the Button audit: loading, disabled, icon-only, sizes.
  import { Button, Icon } from '../../src/lib/custom/index.js';

  let {
    mode = 'loading',
    size = 'base',
    shape = 'base',
  } = $props();
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#if mode === 'loading'}
  <Button loading>Saving</Button>
{:else if mode === 'loadingIcon'}
  <Button loading icon={plusIcon}>Saving</Button>
{:else if mode === 'iconOnly'}
  <Button shape="square" icon={plusIcon} aria-label="Add item" />
{:else if mode === 'sized'}
  <Button {size}>Sized</Button>
{:else if mode === 'shaped'}
  <Button {shape} icon={plusIcon}>Label</Button>
{/if}
