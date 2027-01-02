#!/usr/bin/env node
// Generate KUMO-COMPONENTS.md — the component catalog agents read to discover
// what exists and how to use it.
//
// Source of truth:
//   - component-registry.js: descriptions + props (one key per component/part).
//   - nav-data.js: the authority for what counts as a top-level component
//     (47 components + 5 charts + 3 blocks).
//   - each <Name>Doc.svelte's `usageCode` const: a ready-to-run example.
//
// Regenerate after a component or registry change:  npm run catalog

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = join(root, 'src/lib/docs');
const componentsDir = join(root, 'src/lib/components');

// Dynamic import needs a URL, not a filesystem path: on Windows `join()` yields
// `D:\...`, which the ESM loader rejects with ERR_UNSUPPORTED_ESM_URL_SCHEME.
const { COMPONENT_REGISTRY } = await import(
  pathToFileURL(join(root, 'src/lib/docs/component-registry.js')).href
);
const { NAV_COMPONENTS, NAV_CHARTS, NAV_BLOCKS } = await import(
  pathToFileURL(join(root, 'src/lib/docs/nav-data.js')).href
);

// ---- Granular entry points ------------------------------------------------
// Map a PascalCase component name to its kebab-case granular slug by reading
// what `../components/<slug>.js` re-exports. A compound family is importable
// as @dxd/kumo/components/<kebab>; simple components too.
const entryFiles = readdirSync(componentsDir).filter((f) => f.endsWith('.js'));
const entrySlugs = new Map();
for (const file of entryFiles) {
  const src = readFileSync(join(componentsDir, file), 'utf8');
  const slug = file.replace(/\.js$/, '');
  for (const m of src.matchAll(/export\s*\{[^}]*?\bas\s+([A-Za-z0-9_]+)/g)) {
    if (!entrySlugs.has(m[1])) entrySlugs.set(m[1], slug);
  }
}

// ---- Doc pages ------------------------------------------------------------
// Each page's `usageCode` const is the canonical first example. Values are
// template literals, so pull the raw text between the backticks and undo the
// `<\/script>` escape Svelte requires.
function readUsageCode(pagePath) {
  const src = readFileSync(pagePath, 'utf8');
  const m = src.match(/const\s+usageCode\s*=\s*`([\s\S]*?)`;/);
  if (m) return m[1].replace(/<\\\//g, '</').trim();
  const raw = src.match(/import\s+usageCode\s+from\s+['"](\.[^'"]+\.svelte)\?raw['"]/);
  if (!raw) return null;
  return readFileSync(join(dirname(pagePath), raw[1]), 'utf8').trim();
}

const docFiles = readdirSync(docsDir).filter((f) => f.endsWith('Doc.svelte'));
const usageByName = new Map();
for (const file of docFiles) {
  const componentName = file.replace(/Doc\.svelte$/, '');
  const code = readUsageCode(join(docsDir, file));
  if (code) usageByName.set(componentName, code);
}

// ---- Top-level families (from nav-data, the authority) ---------------------
const pascal = (slug) =>
  slug.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('');
const slugOf = (entry) => (typeof entry === 'string' ? entry : entry.slug);

// Registry keys that belong to a nav component with a different name.
const ALIASES = {
  Dropdown: 'DropdownMenu',
  Charts: 'Chart',
};

const topLevel = [
  ...NAV_COMPONENTS.map(slugOf).map((s) => ({ name: pascal(s), slug: s, group: 'Component' })),
  ...(NAV_CHARTS ?? []).map(slugOf).map((s) => ({ name: pascal(s.split('/').pop()), slug: s, group: 'Chart' })),
  ...(NAV_BLOCKS ?? []).map(slugOf).map((s) => ({ name: pascal(s.split('/').pop()), slug: s, group: 'Block' })),
].filter((comp) => {
  // Blocks can be documentation templates (Dashboard) rather than package
  // exports. Emitting an import for one invents a component that does not
  // exist, so a block must also have a registry entry or a granular barrel.
  if (comp.group !== 'Block') return true;
  const registryName = ALIASES[comp.name] ?? comp.name;
  const hasRegistry =
    registryName in COMPONENT_REGISTRY ||
    Object.keys(COMPONENT_REGISTRY).some((key) => key.startsWith(`${registryName}.`));
  return hasRegistry || entrySlugs.has(comp.name);
});

// Assign every registry key to a family. Dotted keys go to their prefix
// ("Popover.Positioner" → Popover). Bare keys match the longest top-level name
// they begin with ("CollapsibleTrigger" → Collapsible, "DropdownMenuItem" →
// Dropdown, but "ButtonGroup" stays its own entry).
const claimed = new Set();
for (const comp of topLevel) {
  comp.entry = COMPONENT_REGISTRY[ALIASES[comp.name] ?? comp.name] ?? null;
  if (comp.entry) claimed.add(ALIASES[comp.name] ?? comp.name);
  comp.parts = [];
}

const byNameLength = [...topLevel].sort((a, b) => b.name.length - a.name.length);
for (const key of Object.keys(COMPONENT_REGISTRY)) {
  if (claimed.has(key)) continue;
  const owner = byNameLength.find(
    (c) => (key.startsWith(`${c.name}.`) || key.startsWith(c.name)) && key !== c.name
  );
  if (owner) {
    // Strip the owner's registry prefix, which may differ from its nav name
    // (Dropdown emits "DropdownMenu" keys → part name "Trigger", not
    // "DropdownMenuTrigger").
    const regPrefix = ALIASES[owner.name] ?? owner.name;
    let partName;
    if (key.startsWith(`${regPrefix}.`)) partName = key.slice(regPrefix.length + 1);
    else if (key.startsWith(regPrefix)) partName = key.slice(regPrefix.length);
    else partName = key;
    owner.parts.push({ key, value: COMPONENT_REGISTRY[key], partName });
    claimed.add(key);
  }
}

const orphans = Object.keys(COMPONENT_REGISTRY).filter((k) => !claimed.has(k));
const families = [...topLevel];
if (orphans.length) {
  families.push({
    name: 'Related parts',
    slug: '-',
    group: 'Other',
    entry: null,
    parts: orphans.map((k) => ({ key: k, value: COMPONENT_REGISTRY[k], partName: k })),
  });
}

// ---- Formatting helpers ---------------------------------------------------
const slugify = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

function propLine(prop) {
  const req = prop.name.endsWith('*');
  const name = prop.name.replace(/\*$/, '');
  const type = prop.type ?? '—';
  const def = prop.default && prop.default !== '—' ? ` = ${prop.default}` : '';
  return `${name}${req ? ' (required)' : ''}: ${type}${def}`;
}

// ---- Emit -----------------------------------------------------------------
const out = [];
out.push('# KUMO-COMPONENTS.md — catalog of `@dxd/kumo`');
out.push('');
out.push('Generated by `npm run catalog` from `src/lib/docs/component-registry.js`,');
out.push('`src/lib/docs/nav-data.js`, and each `*Doc.svelte` `usageCode`. Do not edit by hand;');
out.push('regenerate instead.');
out.push('');
out.push('Every component is importable two ways:');
out.push('');
out.push('```js');
out.push("import { Button, Select } from '@dxd/kumo';            // barrel");
out.push("import Button from '@dxd/kumo/components/button';       // granular");
out.push('```');
out.push('');
out.push('Pattern differences from React Kumo: see `KUMO-PORT.md`.');
out.push('Internal conventions: see `AGENTS.md`.');
out.push('');
out.push('---');
out.push('');

// Compact index first: agents scanning for "does X exist" stop here.
out.push('## Index');
out.push('');
out.push('| Component | Parts | Type | Description |');
out.push('| --- | --- | --- | --- |');
for (const comp of families.filter((c) => c.group !== 'Other')) {
  const desc = comp.entry?.description ?? '';
  const short = desc.length > 90 ? `${desc.slice(0, 87)}...` : desc;
  const type = comp.group;
  out.push(`| [${comp.name}](#${comp.name.toLowerCase()}) | ${comp.parts.length} | ${type} | ${short} |`);
}
out.push('');
out.push('---');
out.push('');

for (const comp of families) {
  const { name, group } = comp;
  const desc = comp.entry?.description;
  const isOther = group === 'Other';
  const slug = isOther ? 'related' : entrySlugs.get(name) ?? slugify(name);

  if (isOther) {
    out.push(`## Related parts (registry-only)`);
    out.push('');
    out.push('Registry keys that are not a top-level nav component. Mostly deprecated or');
    out.push('chart internals. Import from the barrel with the exact name below.');
    out.push('');
    for (const part of comp.parts) {
      const pprops = (part.value.props ?? []).map(propLine).join(' · ');
      out.push(`- **\`${part.key}\`** — ${part.value.description ?? ''}${pprops ? `\n  - ${pprops}` : ''}`);
    }
    out.push('');
    out.push('---');
    out.push('');
    continue;
  }

  out.push(`## ${name}`);
  out.push('');
  if (desc) {
    out.push(desc);
    out.push('');
  }

  const granularPath = `@dxd/kumo/components/${slug}`;
  out.push('```js');
  out.push(`import { ${name} } from '@dxd/kumo';`);
  out.push(`import ${name} from '${granularPath}';`);
  out.push('```');
  out.push('');

  const usage = usageByName.get(name);
  if (usage) {
    out.push('```svelte');
    out.push(usage);
    out.push('```');
    out.push('');
  }

  const rootProps = comp.entry?.props ?? [];
  if (rootProps.length) {
    out.push('**Props:** ' + rootProps.map(propLine).join(' · '));
    out.push('');
  }

  if (comp.parts.length) {
    const stripOwner = (partName) => (partName.startsWith('.') ? partName : `.${partName.replace(/^Menu/, '')}`);
    out.push(`**Parts:** ${comp.parts.map((p) => `${name}${stripOwner(p.partName)}`).join(', ')}`);
    out.push('');
    const withProps = comp.parts.filter((p) => (p.value.props ?? []).length > 0);
    if (withProps.length) {
      out.push('<details><summary>Part props</summary>');
      out.push('');
      for (const part of withProps) {
        const displayName = `${name}${stripOwner(part.partName)}`;
        out.push(`- **\`${displayName}\`** — ${part.value.description ?? ''}`);
        out.push(`  - ${part.value.props.map(propLine).join(' · ')}`);
      }
      out.push('');
      out.push('</details>');
      out.push('');
    }
  }
  out.push('---');
  out.push('');
}

const target = join(root, 'KUMO-COMPONENTS.md');
writeFileSync(target, out.join('\n'));

const topCount = families.filter((c) => c.group !== 'Other').length;
const withUsage = families.filter((c) => usageByName.has(c.name)).length;
console.log(
  `KUMO-COMPONENTS.md written: ${topCount} top-level components, ` +
    `${Object.keys(COMPONENT_REGISTRY).length} registry keys, ${withUsage} with usage examples, ` +
    `${orphans.length} registry-only parts.`
);
