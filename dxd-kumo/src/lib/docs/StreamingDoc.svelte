<script>
  import Snippet from './Snippet.svelte';

  const overviewCode = `import {
  createKumoCatalog,
  initCatalog,
  resolveProps,
  evaluateVisibility,
} from '@cloudflare/kumo/catalog';`;
  const createCode = `import { createKumoCatalog, initCatalog } from '@cloudflare/kumo/catalog';

// Create a catalog with optional actions
const catalog = createKumoCatalog({
  actions: {
    submit_form: { description: 'Submit the current form' },
    delete_item: { description: 'Delete the selected item' },
  },
});

// Initialize schemas (required before sync validation)
await initCatalog(catalog);

// Validate AI-generated JSON
const result = catalog.validateTree(aiGeneratedJson);
if (result.success) {
  // Render the validated tree
  renderTree(result.data);
}`;
  const treeCode = `{
  "root": "card-1",
  "elements": {
    "card-1": {
      "key": "card-1",
      "type": "Surface",
      "props": { "className": "p-4" },
      "children": ["heading-1", "text-1", "button-1"]
    },
    "heading-1": {
      "key": "heading-1",
      "type": "Text",
      "props": {
        "variant": "heading2",
        "children": "Welcome"
      },
      "parentKey": "card-1"
    },
    "text-1": {
      "key": "text-1",
      "type": "Text",
      "props": {
        "children": { "path": "/user/name" }
      },
      "parentKey": "card-1"
    },
    "button-1": {
      "key": "button-1",
      "type": "Button",
      "props": {
        "variant": "primary",
        "children": "Get Started"
      },
      "parentKey": "card-1",
      "action": {
        "name": "submit_form"
      }
    }
  }
}`;
  const dynamicCode = `import { resolveProps, resolveDynamicValue } from '@cloudflare/kumo/catalog';

// Data model backing the UI
const dataModel = {
  user: {
    name: 'Alice',
    isAdmin: true,
  },
  items: [
    { id: 1, title: 'First Item' },
    { id: 2, title: 'Second Item' },
  ],
};

// AI-generated props with dynamic references
const props = {
  children: { path: '/user/name' },
  disabled: false,
};

// Resolve all dynamic values
const resolved = resolveProps(props, dataModel);
// { children: 'Alice', disabled: false }

// Or resolve individual values
const name = resolveDynamicValue({ path: '/user/name' }, dataModel);
// 'Alice'`;
  const visibilityCode = `import {
  evaluateVisibility,
  createVisibilityContext,
} from '@cloudflare/kumo/catalog';

const ctx = createVisibilityContext(
  // Data model
  { user: { isAdmin: true, role: 'editor' } },
  // Auth state
  { isSignedIn: true },
);

// Simple boolean
evaluateVisibility(true, ctx); // true

// Path check (truthy test)
evaluateVisibility({ path: '/user/isAdmin' }, ctx); // true

// Auth check
evaluateVisibility({ auth: 'signedIn' }, ctx); // true
evaluateVisibility({ auth: 'signedOut' }, ctx); // false

// Equality check
evaluateVisibility(
  {
    eq: [{ path: '/user/role' }, 'editor'],
  },
  ctx,
); // true

// Complex logic
evaluateVisibility(
  {
    and: [
      { path: '/user/isAdmin' },
      { auth: 'signedIn' },
      { gt: [{ path: '/items/length' }, 0] },
    ],
  },
  ctx,
);`;
  const actionsCode = `// In your UI tree element
{
  "key": "delete-btn",
  "type": "Button",
  "props": {
    "variant": "destructive",
    "children": "Delete"
  },
  "action": {
    "name": "delete_item",
    "params": {
      "itemId": { "path": "/selected/id" }
    },
    "confirm": {
      "title": "Delete Item",
      "message": "Are you sure you want to delete this item?",
      "variant": "danger",
      "confirmLabel": "Delete",
      "cancelLabel": "Cancel"
    },
    "onSuccess": {
      "set": { "/selected": null }
    }
  }
}

// Register actions when creating the catalog
const catalog = createKumoCatalog({
  actions: {
    delete_item: {
      description: 'Delete an item by ID',
      params: {
        itemId: { type: 'string', description: 'Item ID to delete' }
      }
    }
  }
});`;
  const validationCode = `// Validate a complete tree
const result = catalog.validateTree(aiJson);

if (result.success) {
  console.log('Valid tree:', result.data);
} else {
  console.error('Validation errors:', result.error);
  // [{ message: 'Invalid enum value', path: ['elements', 'btn-1', 'props', 'variant'] }]
}

// Validate a single element
const elementResult = catalog.validateElement({
  key: 'btn-1',
  type: 'Button',
  props: { variant: 'primary' },
});

// Check available components
catalog.hasComponent('Button'); // true
catalog.hasComponent('Foobar'); // false

// List all component names
console.log(catalog.componentNames);
// ['Badge', 'Banner', 'Button', ...]`;
  const promptCode = `const prompt = catalog.generatePrompt();

// Returns markdown describing:
// - Available components
// - Available actions (if any)
// - Output format (UITree schema)
// - Dynamic value syntax

// Use in your LLM prompt
const systemPrompt = \`
You are a UI generation assistant.

\${catalog.generatePrompt()}

Generate UI based on the user's request.
\`;`;
  const typesCode = `import type {
  // Core types
  UIElement,
  UITree,
  DynamicValue,
  DynamicString,
  DynamicNumber,
  DynamicBoolean,

  // Visibility
  VisibilityCondition,
  LogicExpression,

  // Actions
  Action,
  ActionConfirm,
  ActionHandler,
  ActionHandlers,
  ActionDefinition,

  // Auth & Data
  AuthState,
  DataModel,

  // Catalog
  KumoCatalog,
  CatalogConfig,
  ValidationResult,
} from '@cloudflare/kumo/catalog';`;
  const fullCode = `import {
  createKumoCatalog,
  initCatalog,
  resolveProps,
  evaluateVisibility,
  createVisibilityContext,
} from '@cloudflare/kumo/catalog';
import { Button, Text, Surface } from '@cloudflare/kumo';

// 1. Create and initialize catalog
const catalog = createKumoCatalog({
  actions: {
    greet: { description: 'Show a greeting' },
  },
});
await initCatalog(catalog);

// 2. Validate AI-generated JSON
const aiJson = {
  root: 'container',
  elements: {
    container: {
      key: 'container',
      type: 'Surface',
      props: { className: 'p-4 space-y-4' },
      children: ['greeting', 'action-btn'],
    },
    greeting: {
      key: 'greeting',
      type: 'Text',
      props: {
        variant: 'heading2',
        children: { path: '/user/name' },
      },
      parentKey: 'container',
      visible: { auth: 'signedIn' },
    },
    'action-btn': {
      key: 'action-btn',
      type: 'Button',
      props: {
        variant: 'primary',
        children: 'Say Hello',
      },
      parentKey: 'container',
      action: { name: 'greet' },
    },
  },
};

const result = catalog.validateTree(aiJson);
if (!result.success) {
  throw new Error('Invalid UI tree');
}

// 3. Set up rendering context
const dataModel = {
  user: { name: 'Alice', preferences: { theme: 'dark' } },
};
const visibilityCtx = createVisibilityContext(dataModel, { isSignedIn: true });

// 4. Render function
function renderElement(element, elements) {
  // Check visibility
  if (!evaluateVisibility(element.visible, visibilityCtx)) {
    return null;
  }

  // Resolve dynamic props
  const props = resolveProps(element.props, dataModel);

  // Render children
  const children = element.children?.map((key) =>
    renderElement(elements[key], elements),
  );

  // Map to components
  const Component = { Surface, Text, Button }[element.type];
  return <Component {...props}>{children}</Component>;
}

// 5. Render the tree
const tree = result.data;
const ui = renderElement(tree.elements[tree.root], tree.elements);`;
</script>

<h1>Streaming UI</h1>
<p>
  Render AI-generated UI from JSON using Kumo's auto-generated schemas. Enable
  progressive rendering as LLM responses stream in.
</p>

<!-- Callout (upstream Callout.astro) -->
<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Port status.</strong> The <code>catalog</code> module described on this
  page is an upstream <code>@cloudflare/kumo/catalog</code> feature. It is not
  included in <code>@dxd/kumo</code> yet, so the code samples below stay
  upstream-verbatim and are reference material rather than runnable here.
</div>

<!--
  The callout above was already here and is accurate. Made it specific, because
  "not included yet" leaves three things unsaid that a reader will otherwise trip on:

  1. `./catalog` is not merely unimplemented, it is absent from package.json
     `exports`. Imports fail at resolve time, not at runtime.
  2. Eight of the ten snippets need it. Only the two pure-JSON ones (the UI tree
     format and the Actions element shape) are valid as written.
  3. The Full Example is TSX with `className` — React, not Svelte. The page never
     said so, and the repo's own React-syntax guard missed it because its pattern
     only caught the arrow-function JSX form, not `return <Component ...>`.
     That guard is now widened.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">What that means concretely:</strong>
  <ul class="mt-2 list-disc space-y-1 pl-5">
    <li>
      <code>@dxd/kumo/catalog</code> does not exist. There is no
      <code>catalog</code> entry in <code>package.json</code> <code>exports</code>, so the
      import fails to resolve rather than failing at runtime.
    </li>
    <li>
      <strong>Eight of the ten snippets below need it</strong> and cannot run here. Two are
      plain JSON — <em>UI Tree Format</em> and the element shape in <em>Actions</em> — and
      those are valid as written.
    </li>
    <li>
      The <em>Full Example</em> is TSX, not Svelte: it ends in
      <code>return &lt;Component &#123;...props&#125;&gt;&#123;children&#125;&lt;/Component&gt;</code> and uses
      <code>className</code>. Treat it as a description of the algorithm, then write the
      Svelte equivalent yourself.
    </li>
    <li>
      If you want this module ported, it is roughly 970 lines of pure TypeScript with no
      React in it, plus a schema generator and a <code>zod</code> dependency. That is a
      feature, not a bug fix.
    </li>
  </ul>
</div>

<h2>Overview</h2>
<p>
  The Kumo catalog module enables rendering UI from JSON structures, designed
  specifically for AI-generated interfaces. It provides runtime validation, data
  binding, conditional rendering, and action handling for JSON-based UI trees.
</p>

<h4>Schemas Derived from Your Codebase</h4>
<p>
  Unlike approaches that require maintaining separate schema definitions, Kumo
  automatically derives validation schemas from your actual component TypeScript
  types. When you update a component's props, the validation schemas update
  automatically via the component registry codegen process. No manual
  synchronization required — your schemas are always in sync with your components.
</p>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  Schemas are auto-generated in <code>@cloudflare/kumo/ai/schemas</code> from
  component TypeScript types. Run <code>pnpm codegen:registry</code> after
  modifying component props to regenerate.
</div>

<h2>How It Works</h2>
<p>
  The catalog module uses a pipeline that extracts component metadata from your
  TypeScript source code:
</p>
<p><code>Component TSX</code> → <code>TypeScript Types</code> → <code>Codegen Script</code> → <code>Zod Schemas</code></p>
<p>The generated schemas in <code>ai/schemas.ts</code> include:</p>
<ul>
  <li>Props schemas for each component (e.g., <code>ButtonPropsSchema</code>)</li>
  <li>Enum values for variant props</li>
  <li>UI element and tree structure schemas</li>
  <li>Dynamic value, visibility, and action schemas</li>
</ul>

<h2>Installation</h2>
<Snippet code={overviewCode} lang="ts" />

<h2>Creating a Catalog</h2>
<p>
  Create a catalog instance that validates AI-generated JSON against the
  auto-generated schemas:
</p>
<Snippet code={createCode} lang="ts" />

<h2>UI Tree Format</h2>
<p>
  The UI tree uses a flat structure optimized for LLM generation and streaming.
  Elements reference each other by key rather than nesting, enabling progressive
  rendering as elements stream in.
</p>
<Snippet code={treeCode} lang="json" />

<h4>Why a flat structure?</h4>
<ul>
  <li>Elements can be rendered as soon as they arrive (streaming)</li>
  <li>Easy updates without deep tree traversal</li>
  <li>Simple serialization/deserialization</li>
  <li>Natural fit for how LLMs generate token-by-token</li>
</ul>

<h2>Dynamic Values (Data Binding)</h2>
<p>
  Props can reference values from a data model using JSON Pointer paths. This
  allows the AI to declare data bindings that your application resolves at render
  time.
</p>
<Snippet code={dynamicCode} lang="ts" />

<h2>Visibility Conditions</h2>
<p>
  Elements can be conditionally rendered based on data values, authentication
  state, or complex logic expressions.
</p>
<Snippet code={visibilityCode} lang="ts" />

<h3>Available Operators</h3>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
      <th class="px-3 py-2 font-semibold">Operator</th>
      <th class="px-3 py-2 font-semibold">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px]">path</td><td class="px-3 py-2">Truthy check on data path</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px]">auth</td><td class="px-3 py-2">"signedIn" or "signedOut"</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px]">eq / neq</td><td class="px-3 py-2">Equality / inequality comparison</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px]">gt / gte</td><td class="px-3 py-2">Greater than / greater than or equal</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px]">lt / lte</td><td class="px-3 py-2">Less than / less than or equal</td></tr>
    <tr class="last:border-0"><td class="px-3 py-2 font-mono text-[13px]">and / or / not</td><td class="px-3 py-2">Boolean logic combinators</td></tr>
  </tbody>
</table>

<h2>Actions</h2>
<p>
  Elements can declare actions that your application handles. The AI describes
  the intent, and your handlers execute the logic.
</p>
<Snippet code={actionsCode} lang="ts" />

<h2>Validation</h2>
<p>
  The catalog validates AI-generated JSON against auto-generated Zod schemas
  derived from component TypeScript types.
</p>
<Snippet code={validationCode} lang="ts" />

<h2>AI Prompt Generation</h2>
<p>Generate prompts describing the catalog for AI models:</p>
<Snippet code={promptCode} lang="ts" />

<h2>Type Exports</h2>
<p>All types are exported for TypeScript integration:</p>
<Snippet code={typesCode} lang="ts" />

<h2>Full Example</h2>
<p>A complete example showing catalog creation, validation, and rendering:</p>
<Snippet code={fullCode} lang="tsx" />

<h2>Key Benefits</h2>
<p>
  <strong>Auto-Generated Schemas</strong> — Validation schemas are derived directly
  from component TypeScript types. No separate schema definitions to maintain.
</p>
<p>
  <strong>Always in Sync</strong> — When you update component props, the schemas
  update automatically via the component registry codegen process.
</p>
<p>
  <strong>Streaming-Friendly</strong> — Flat tree structure enables progressive
  rendering as LLM responses stream in token-by-token.
</p>
<p>
  <strong>Type Safety</strong> — Full TypeScript support with exported types for
  UIElement, UITree, DynamicValue, and more.
</p>
