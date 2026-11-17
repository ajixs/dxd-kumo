<script>
  import Dialog from './dialog-compound.js';
  import Button from './Button.svelte';
  import Input from './Input.svelte';
  import Banner from './Banner.svelte';
  import Icon from './Icon.svelte';
  import { cn } from '../../utils/cn.js';
  import { useCopyFeedback } from './use-copy-feedback.svelte.js';
  import { copyText } from './clipboard.js';
  import { KUMO_DELETE_RESOURCE_DEFAULT_VARIANTS } from './delete-resource-variants.js';

  /**
   * Confirmation dialog for deleting a resource: the user must type the
   * resource name (optionally case-sensitively) before the delete button
   * activates. Port of the upstream `blocks/delete-resource` block.
   */
  let {
    open,
    onOpenChange,
    resourceType,
    resourceName,
    onDelete,
    isDeleting = false,
    caseSensitive = true,
    deleteButtonText = undefined,
    size = KUMO_DELETE_RESOURCE_DEFAULT_VARIANTS.size,
    errorMessage = undefined,
    class: className = '',
    ...rest
  } = $props();

  let confirmationInput = $state('');
  const copyFeedback = useCopyFeedback(1500);

  // Clear the confirmation text when the dialog closes, and drop any copy
  // feedback so a stale "Copied!" tick cannot survive a reopen (upstream runs
  // the same reset in its `[open]` effect).
  $effect(() => {
    if (!open) {
      confirmationInput = '';
      copyFeedback.reset();
    }
  });

  function normalizeForComparison(str) {
    return caseSensitive ? str : str.toLowerCase();
  }

  const isConfirmed = $derived(
    normalizeForComparison(confirmationInput) ===
      normalizeForComparison(resourceName)
  );

  async function handleDelete() {
    if (!isConfirmed || isDeleting) return;
    await onDelete();
  }

  async function handleCopy() {
    if (!open) return;
    await copyFeedback.runCopy(
      () => copyText(resourceName),
      (error) => console.warn('Clipboard copy failed', error)
    );
  }
</script>

<Dialog.Root {open} onOpenChange={onOpenChange}>
  <Dialog {size} class={cn('p-0', className)}>
    <div class="flex items-center justify-between border-b border-kumo-line px-6 py-4">
      <Dialog.Title class="text-lg font-semibold">
        Delete {resourceName}
      </Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button
            {...props}
            variant="ghost"
            shape="square"
            size="sm"
            aria-label="Close"
            disabled={isDeleting}
          >
            <Icon name="x" size={18} />
          </Button>
        {/snippet}
      </Dialog.Close>
    </div>

    <div class="flex flex-col gap-4 p-6">
      <div class="flex flex-col gap-2">
        {#if errorMessage}
          <!--
            role="alert" is a deliberate addition. Upstream renders a plain
            <Banner variant="error"> and stops there, and Banner carries no role
            of its own — so when a delete fails, the message appears silently: a
            screen reader user is told nothing and may retry a destructive action
            blind. Measured in the browser before this change: the dialog had no
            [role="alert"] and no [aria-live]. This is the same class of gap as
            Empty's copy button and Pagination.Info, but worse, because it hides
            a failure rather than a confirmation.
          -->
          <div role="alert">
            {#snippet errorChildren()}
              {errorMessage}
            {/snippet}
            <Banner variant="error" children={errorChildren}>
              {#snippet icon()}
                <Icon name="warning-circle" />
              {/snippet}
            </Banner>
          </div>
        {/if}
        <p class="max-w-prose text-base text-pretty text-kumo-subtle">
          This action cannot be undone. This will permanently delete the
          <span class="font-medium text-kumo-default">{resourceName}</span>
          {resourceType.toLowerCase()}.
        </p>
      </div>

      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-1.5 text-base">
          <span>
            Type
            <button
              class="group inline rounded-md bg-kumo-tint px-2 py-1 font-mono text-sm font-semibold hover:cursor-pointer hover:bg-kumo-fill"
              onclick={handleCopy}
              aria-label={`Copy ${resourceName} to clipboard`}
            >
              {resourceName}

              {#if copyFeedback.copied}
                <Icon
                  name="check"
                  size={12}
                  class="ml-1.5 inline"
                  style="font-weight: bold"
                />
              {:else}
                <Icon
                  name="copy"
                  size={12}
                  class="ml-1.5 inline text-kumo-subtle group-hover:text-kumo-default"
                  style="font-weight: bold"
                />
              {/if}
            </button>
            to confirm:
          </span>
        </div>
        <Input
          placeholder={resourceName}
          bind:value={confirmationInput}
          disabled={isDeleting}
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck={false}
          aria-label={`Type ${resourceName} to confirm deletion`}
          class="w-full"
        />
      </div>
    </div>

    <div class="flex justify-end gap-3 border-t border-kumo-line px-6 py-4">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button {...props} variant="secondary" disabled={isDeleting}>
            Cancel
          </Button>
        {/snippet}
      </Dialog.Close>
      <Button
        variant="destructive"
        onclick={handleDelete}
        disabled={!isConfirmed || isDeleting}
        loading={isDeleting}
      >
        {deleteButtonText || `Delete ${resourceType}`}
      </Button>
    </div>
  </Dialog>
</Dialog.Root>
