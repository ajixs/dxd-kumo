// Safe, deliberately limited parser for editable documentation snippets.
// It reads component tags and primitive attributes only; it never evaluates code.
const COMPONENT_RE = /<([A-Z][A-Za-z0-9]*)\b([^>]*?)(?:\/>|>([^]*?)<\/\1>)/g;
const ATTR_RE = /([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*(true|false)\s*\}))?/g;

const ALLOWED = new Set([
  'variant', 'size', 'shape', 'disabled', 'loading', 'title', 'icon',
  'external', 'showOptional', 'required', 'placeholder', 'type', 'value',
  'name', 'rows', 'cols', 'aria-label'
]);

export function parseSnippetComponents(source = '') {
  if (typeof source !== 'string') return [];
  const componentRe = /<([A-Z][A-Za-z0-9]*)\b([^>]*?)(?:\/>|>([^]*?)<\/\1>)/g;
  const result = [];
  let match;
  while ((match = componentRe.exec(source))) {
    const [, component, rawAttrs, rawText = ''] = match;
    const props = {};
    const attrRe = /([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*(true|false)\s*\}))?/g;
    let attr;
    while ((attr = attrRe.exec(rawAttrs))) {
      const [, key, doubleValue, singleValue, booleanValue] = attr;
      if (!ALLOWED.has(key)) continue;
      props[key] = booleanValue !== undefined
        ? booleanValue === 'true'
        : (doubleValue ?? singleValue ?? true);
    }
    result.push({ component, props, text: rawText.replace(/\s+/g, ' ').trim() });
  }
  return result;
}
