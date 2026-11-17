<script>
  // Host for the Text audit: variant/size/bold matrix, `as`, and truncate.
  import { Text } from '../../src/lib/custom/index.js';

  let { mode = 'matrix' } = $props();
</script>

{#if mode === 'matrix'}
  <Text variant="heading">Heading</Text>
  <Text variant="heading" size="lg" as="h2">Heading large</Text>
  <Text>Body</Text>
  <Text bold>Body bold</Text>
  <Text size="lg">Body lg</Text>
  <Text size="sm">Body sm</Text>
  <Text size="xs">Body xs</Text>
  <Text variant="secondary">Body secondary</Text>
  <Text variant="mono">Monospace</Text>
  <Text variant="mono" size="lg">Monospace lg</Text>
  <Text variant="mono-secondary">Monospace secondary</Text>
  <Text variant="success">Success</Text>
  <Text variant="error">Error</Text>
{:else if mode === 'as'}
  <Text variant="heading1">No as</Text>
  <Text variant="heading1" as="h1">Page Title</Text>
  <Text variant="heading1" as="span">Card label</Text>
  <Text variant="heading1" as="h3">Visually large, h3</Text>
  <Text as="h4">Body as h4</Text>
  <Text variant="mono" as="p">Mono as p</Text>
{:else if mode === 'boldOnHeading'}
  <Text variant="heading" bold>Heading bold</Text>
  <Text variant="mono" bold>Mono bold</Text>
{:else if mode === 'truncate'}
  <div class="w-64">
    <Text truncate>This is a long piece of text that will be truncated with an ellipsis when it overflows its container.</Text>
  </div>
{:else if mode === 'noTruncate'}
  <div class="w-64">
    <Text>This is a long piece of text that will be truncated with an ellipsis when it overflows its container.</Text>
  </div>
{/if}
