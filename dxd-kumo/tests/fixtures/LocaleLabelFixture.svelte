<script>
  import KumoLocaleProvider from '../../src/lib/custom/KumoLocaleProvider.svelte';
  import Label from '../../src/lib/custom/Label.svelte';

  let { translations = undefined } = $props();
</script>

<KumoLocaleProvider {translations}>
  <Label showOptional data-testid="optional">Field</Label>
  <Label tooltip="Tip" data-testid="tooltip">Field</Label>
</KumoLocaleProvider>
