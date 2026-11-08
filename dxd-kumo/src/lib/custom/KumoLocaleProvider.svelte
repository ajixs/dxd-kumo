<script>
  // 1:1 port of upstream packages/kumo/src/utils/locale-provider.tsx
  // (KumoLocaleProvider + useKumoLocale). Consumed via Label.svelte
  // (getContext('kumo-locale')). Explicit component props still win
  // over translated values (optionalLabel / tooltipAriaLabel).
  import { setContext } from 'svelte';

  let { translations = {}, children } = $props();

  const defaultTranslations = {
    label: {
      optional: '(optional)',
      tooltip: 'More information',
    },
    layerDialog: {
      close: 'Close',
      cancel: 'Cancel',
    },
  };

  const locale = $derived({
    label: {
      ...defaultTranslations.label,
      ...translations?.label,
    },
    layerDialog: {
      ...defaultTranslations.layerDialog,
      ...translations?.layerDialog,
    },
  });

  // Delegating getter so consumers read the live value, not the initial snapshot.
  setContext('kumo-locale', {
    get label() { return locale.label; },
    get layerDialog() { return locale.layerDialog; },
  });
</script>

{@render children?.()}
