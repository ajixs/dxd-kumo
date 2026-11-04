import JSON5 from 'json5';

function componentPattern() {
  return /<([A-Z][A-Za-z0-9_]*)\s*([^>]*?)(?:\/>|>([\s\S]*?)<\/\1>)/g;
}

function parseExpression(expression) {
  try {
    return { supported: true, value: JSON5.parse(expression.trim()) };
  } catch {
    return { supported: false, value: undefined };
  }
}

function parseAttributes(source) {
  const props = {};
  const unsupportedExpressions = [];
  let index = 0;

  while (index < source.length) {
    while (/\s/.test(source[index] ?? '')) index += 1;
    if (index >= source.length) break;

    const nameStart = index;
    while (/[\w:-]/.test(source[index] ?? '')) index += 1;
    const name = source.slice(nameStart, index);
    if (!name) break;

    while (/\s/.test(source[index] ?? '')) index += 1;
    if (source[index] !== '=') {
      props[name] = true;
      continue;
    }

    index += 1;
    while (/\s/.test(source[index] ?? '')) index += 1;
    const opener = source[index];

    if (opener === '"' || opener === "'") {
      index += 1;
      let value = '';
      while (index < source.length && source[index] !== opener) {
        if (source[index] === '\\' && index + 1 < source.length) {
          value += source[index + 1];
          index += 2;
        } else {
          value += source[index];
          index += 1;
        }
      }
      index += 1;
      props[name] = value;
      continue;
    }

    if (opener === '{') {
      const expressionStart = index + 1;
      let depth = 1;
      let quote = null;
      index += 1;

      while (index < source.length && depth > 0) {
        const char = source[index];
        if (quote) {
          if (char === '\\') index += 2;
          else {
            if (char === quote) quote = null;
            index += 1;
          }
          continue;
        }
        if (char === '"' || char === "'" || char === '`') quote = char;
        else if (char === '{') depth += 1;
        else if (char === '}') depth -= 1;
        index += 1;
      }

      const expression = source.slice(expressionStart, index - 1);
      const parsed = parseExpression(expression);
      if (parsed.supported) props[name] = parsed.value;
      else unsupportedExpressions.push({ name, expression });
      continue;
    }

    const valueStart = index;
    while (index < source.length && !/\s/.test(source[index])) index += 1;
    props[name] = source.slice(valueStart, index);
  }

  return { props, unsupportedExpressions };
}

export function parseSnippetComponents(source = '') {
  const components = [];

  for (const match of source.matchAll(componentPattern())) {
    const [, component, attributes, body = ''] = match;
    const { props, unsupportedExpressions } = parseAttributes(attributes);
    const parsed = { component, props, text: body.trim() };
    if (unsupportedExpressions.length > 0) {
      parsed.unsupportedExpressions = unsupportedExpressions;
    }
    components.push(parsed);
  }

  return components;
}

export function canRenderControlledSnippet(source, components, componentNames) {
  if (!source.trim() || components.length === 0 || source.includes('{#')) return false;
  if (
    components.some(
      ({ component, text, unsupportedExpressions }) =>
        !componentNames.has(component) ||
        unsupportedExpressions?.length > 0 ||
        /<[A-Z][A-Za-z0-9_]*/.test(text),
    )
  ) {
    return false;
  }

  const unmatched = source.replace(componentPattern(), '').trim();
  return unmatched === '';
}
