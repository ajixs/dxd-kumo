<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `type Options = {
  enabled: boolean;
  target: string;
};

const options = {
  enabled: true,
  target: '#preview',
} satisfies Options;`;
</script>

<div class="grid w-full gap-2 rounded-md border border-kumo-hairline p-2 md:grid-cols-2">
  <CodeHighlighted {code} lang="ts" variant="plain" showLineNumbers />
  <CodeHighlighted {code} lang="ts" variant="plain" highlightLines={[6, 7]} showCopyButton />
</div>
