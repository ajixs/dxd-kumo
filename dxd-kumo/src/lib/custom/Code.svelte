<script>
  import { cn } from '../../utils/cn.js';
  import { codeVariants } from './code-variants.js';

  let {
    code,
    lang = 'ts',
    values = undefined,
    class: klass = '',
    style,
    ...rest
  } = $props();

  // Split the source on {{key}} template placeholders. Matching keys are
  // replaced by their `values` entry; unknown keys are left untouched so the
  // raw template text stays visible, mirroring upstream's documented contract.
  const segments = $derived.by(() => {
    if (!values) return [{ key: null, text: code }];
    const parts = [];
    const pattern = /\{\{(\w+)\}\}/g;
    let lastIndex = 0;
    let match;
    while ((match = pattern.exec(code)) !== null) {
      if (match.index > lastIndex) parts.push({ key: null, text: code.slice(lastIndex, match.index) });
      const entry = values[match[1]];
      if (entry) {
        parts.push({ key: match[1], text: entry.value, highlight: entry.highlight === true });
      } else {
        parts.push({ key: null, text: match[0] });
      }
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < code.length) parts.push({ key: null, text: code.slice(lastIndex) });
    return parts;
  });
</script>

<pre
  data-kumo-component="Code"
  class={cn(codeVariants({ lang }), klass)}
  style={style}
  {...rest}
>{#each segments as segment, index (index)}{#if segment.key && segment.highlight}<span class="code-value-highlight">{segment.text}</span>{:else}{segment.text}{/if}{/each}</pre>

<style>
  /* Mirrors the markdown inline-code token styling from app.css (.kumo-prose code). */
  .code-value-highlight {
    font-weight: 500;
    font-size: 0.875em;
    background-color: var(--color-kumo-base);
    border: 1px solid var(--color-kumo-hairline);
    border-radius: 0.25rem;
    padding: 0.125rem 0.375rem;
  }
</style>
