<script>
  // Port 1:1 dari upstream packages/kumo/src/utils/locale-provider.tsx
  // (KumoLocaleProvider + useKumoLocale). Konsumsi via Label.svelte
  // (getContext('kumo-locale')). Explicit props komponen tetap menang
  // atas nilai terjemahan (optionalLabel / tooltipAriaLabel).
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

  // Getter delegasi agar konsumen membaca nilai reaktif, bukan snapshot awal.
  setContext('kumo-locale', {
    get label() { return locale.label; },
    get layerDialog() { return locale.layerDialog; },
  });
</script>

{@render children?.()}
