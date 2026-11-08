import { test, expect } from 'vitest';
import { createRawSnippet } from 'svelte';
import Badge from '../src/lib/custom/Badge.svelte';

test('probe snippet vs component shape', () => {
  const snippet = createRawSnippet(() => ({ render: () => '<svg></svg>' }));
  const obj = { snippet };
  console.log('snippet:', typeof snippet, snippet.length, snippet.prototype, Object.getOwnPropertyNames(snippet));
  // A Svelte 5 component function shape:
  console.log('Badge:', typeof Badge, Badge.length, Badge.prototype, Object.getOwnPropertyNames(Badge));
  console.log(Badge.toString().slice(0, 80));
  console.log(String(snippet).slice(0, 80));
});
