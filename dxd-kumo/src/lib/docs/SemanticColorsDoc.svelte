<script>
  import Icon from '../custom/Icon.svelte';
  import Snippet from './Snippet.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import ColorTokenReference from './ColorTokenReference.svelte';

  const correctCode = `<div class="bg-kumo-base text-kumo-default border-kumo-hairline">
  <button class="bg-kumo-brand text-white">Primary</button>
  <button class="bg-kumo-control text-kumo-default">Secondary</button>
</div>`;
  const incorrectCode = `<!-- Never use raw Tailwind colors -->
<div class="bg-white dark:bg-gray-900 text-black dark:text-white">
  <button class="bg-blue-500">Primary</button>
</div>`;
  const modeCode = `// Set mode on html or body
<html data-mode="light">  // Light mode
<html data-mode="dark">   // Dark mode

// Components automatically adapt - no dark: variants needed
<div class="bg-kumo-base text-kumo-default" />`;
  // Upstream ships a second theme (fedramp) generated from
  // scripts/theme-generator/config.ts. This port ships ONE theme, `kumo`, defined
  // in src/tokens.css. Measured: setting data-theme="fedramp" changes no computed
  // value at all, because no rule defines it. The snippet below therefore shows a
  // theme the reader defines themselves, which was verified to work.
  const themeCode = `<script>
  import { Button } from '@dxd/kumo';
<\/script>

<!-- Define the theme once, anywhere in your CSS: -->
<style>
  [data-theme='myTheme'] {
    --color-kumo-base: #f0f4f8;
    --text-color-kumo-default: #1a1f2e;
  }
</style>

<!-- Then apply it to a section or the whole app -->
<div data-theme="myTheme">
  <Button>Custom themed</Button>
</div>

<!-- Works in both modes; override inside a dark block:
     [data-mode='dark'][data-theme='myTheme'] { --color-kumo-base: #1a1f2e; } -->`;
  // There is no theme generator here: no `codegen:themes` script and no
  // scripts/theme-generator/. The replacement is the token list plus the freshness
  // check, both of which exist.
  const themeGenCode = `# List every token this package declares (64 of them)
node --input-type=module -e "
  import * as t from './src/lib/docs/color-tokens.js';
  for (const [name, v] of Object.entries(t)) {
    if (Array.isArray(v)) console.log(name, v.length);
  }
"

# Which tokens exist, per group, as JSON
node --input-type=module -e "
  import * as t from './src/lib/docs/color-tokens.js';
  console.log(JSON.stringify({ text: t.TEXT_COLOR_TOKENS, core: t.CORE_COLOR_TOKENS,
    primitive: t.PRIMITIVE_COLOR_TOKENS, component: t.COMPONENT_COLOR_GROUPS }, null, 2));
"

# After editing src/tokens.css, regenerate the list and check it is fresh
npm run catalog:tokens
npm run check:tokens`;
  // Upstream drives themes from a typed config file that a generator turns into
  // CSS. This port has no generator, so a theme is plain CSS. The shape below
  // mirrors upstream's intent (only override what changes) without inventing a
  // config file that does not exist.
  const newThemeCode = `/* src/themes/my-theme.css — a theme is just an override block.
   Only override the tokens that need to change; everything else
   inherits from the base kumo theme in src/tokens.css. */

:root,
[data-theme='kumo'] {
  --color-kumo-base: var(--color-white, #fff);
}

[data-theme='myTheme'] {
  --color-kumo-base: #f0f4f8;
  --text-color-kumo-default: #1a1f2e;
  --color-kumo-elevated: #ffffff;
}

[data-mode='dark'][data-theme='myTheme'] {
  --color-kumo-base: #1a1f2e;
  --text-color-kumo-default: #f0f4f8;
  --color-kumo-elevated: #232a3d;
}

/* Then import it once, after @dxd/kumo/styles:
   @import './themes/my-theme.css'; */`;
  // Upstream ColorsDemo.tsx `StatusBannerDemo`.
  const statusBannerCode = `<script>
  import { Icon } from '@dxd/kumo';
<\/script>

<div class="flex items-center gap-2 rounded-lg bg-kumo-danger-tint/70 p-4">
  <Icon name="warning-fill" size="1em" class="fill-kumo-danger" />
  <span class="text-sm text-kumo-danger">Something went wrong.</span>
</div>`;

  const surfaces = [
    ['bg-kumo-canvas', 'The outermost page background — sits behind everything'],
    ['bg-kumo-base', 'Default component background'],
    ['bg-kumo-elevated', 'Slightly elevated surface, e.g. LayerCard.Secondary'],
    ['bg-kumo-recessed', 'Recessed surface with a subtly darker fill, e.g. segmented Tabs background'],
    ['bg-kumo-tint', 'Subtle tinted background for tables or hover states'],
    ['bg-kumo-contrast', 'High-contrast, inverted background'],
  ];
  const brands = [
    ['bg-kumo-brand', 'Primary brand background'],
    ['bg-kumo-brand-hover', 'Hover state for brand backgrounds'],
  ];
  const statuses = [
    ['bg-kumo-info', 'Info indicator'],
    ['bg-kumo-success', 'Success indicator'],
    ['bg-kumo-warning', 'Warning indicator'],
    ['bg-kumo-danger', 'Error/destructive indicator'],
  ];
  const texts = [
    ['text-kumo-default', 'Primary body text'],
    ['text-kumo-strong', 'Stronger text contrast than default for headers and important labels'],
    ['text-kumo-subtle', 'Muted text for descriptions, captions, or secondary labels'],
    ['text-kumo-inactive', 'Disabled or inactive text'],
    ['text-kumo-placeholder', 'Placeholder text in inputs'],
    ['text-kumo-inverse', 'Text intended for use on high-contrast or inverted backgrounds'],
    ['text-kumo-link', 'Link text'],
    ['text-kumo-info', 'Info-colored text'],
    ['text-kumo-success', 'Success-colored text'],
    ['text-kumo-warning', 'Warning-colored text'],
    ['text-kumo-danger', 'Error/destructive text'],
  ];
  const borders = [
    ['kumo-hairline', 'A border/ring color to distinguish between flat surfaces where no shadow is present (i.e. LayerCard).'],
    ['kumo-line', 'A thicker border/ring color that defines the edge of an elevated surface alongside a shadow.'],
  ];
</script>

{#snippet tokenTable(rows)}
  <div class="overflow-x-auto">
    <table class="w-full text-sm border-collapse">
      <thead>
        <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
          <th class="px-3 py-2 font-semibold w-[22ch]">Token</th>
          <th class="px-3 py-2 font-semibold">Purpose</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as [token, purpose] (token)}
          <tr class="border-b border-kumo-hairline last:border-0">
            <td class="px-3 py-2"><code>{token}</code></td>
            <td class="px-3 py-2">{purpose}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/snippet}

<h1>Colors</h1>
<p>
  Kumo uses semantic color tokens that automatically adapt to light and dark mode.
  Use these classes in your Tailwind CSS instead of raw color values.
</p>

<h2>Usage</h2>
<p>
  Always use semantic tokens instead of raw Tailwind colors. This ensures your UI
  automatically adapts to light and dark mode, and that your components remain
  consistent across themes.
</p>

<h4>Correct</h4>
<Snippet code={correctCode} lang="svelte" />

<h4>Incorrect</h4>
<Snippet code={incorrectCode} lang="svelte" />

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Lint rules enforce this:</strong> The <code>no-primitive-colors</code> rule
  will flag any raw Tailwind colors like <code>bg-blue-500</code>.
</div>

<h2>Mode</h2>
<p>
  Set <code>data-mode</code> on a parent element to control light/dark mode. Never
  use Tailwind's <code>dark:</code> variant — semantic tokens handle dark mode
  automatically via CSS <code>light-dark()</code>.
</p>
<Snippet code={modeCode} lang="svelte" />

<h2>Themes</h2>
<p>
  Themes override semantic token values while preserving the same token names. Set
  <code>data-theme</code> on a parent element to apply a theme.
</p>

<h3>Available Themes</h3>
<ul>
  <li><code>kumo</code> — Default theme (no attribute needed)</li>
</ul>
<!--
  The second bullet used to be `<code>fedramp</code> — Government compliance
  styling`. It does not exist here. Measured in the browser: setting
  data-theme="fedramp" changed no computed value, because src/tokens.css defines
  only [data-theme='kumo'] while upstream ships a separate theme-fedramp.css. The
  theme attribute itself works — verified by defining [data-theme='myTheme'] in a
  stylesheet and watching bg-kumo-base and text-kumo-default change — so the
  mechanism is fine and only the theme is missing. Say that, rather than listing a
  theme that silently does nothing.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Only one theme ships here.</strong> Upstream also
  ships <code>fedramp</code>, generated from a theme config. This package defines
  <code>[data-theme='kumo']</code> in <code>src/tokens.css</code> and nothing else, so
  <code>data-theme="fedramp"</code> <strong>has no effect</strong>. The attribute
  mechanism itself works fine — define your own block and it applies:
  <!-- Kurung kurawal di <code> WAJIB di-escape: Svelte membacanya sebagai
       ekspresi. Compile lolos, lalu render gagal. Pakai &#123; / &#125;. -->
  <pre class="mt-2 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>[data-theme='myTheme'] &#123; --color-kumo-base: #f0f4f8; &#125;</code></pre>
</div>
<Snippet code={themeCode} lang="svelte" />

<h3>Theme Generator</h3>
<p>
  Themes are defined in a centralized config and generated as CSS files. The theme
  generator ensures consistency across all themes.
</p>
<Snippet code={themeGenCode} lang="bash" />
<p>
  Theme config: <code>packages/kumo/scripts/theme-generator/config.ts</code>
</p>
<!--
  That path is upstream's and does not exist here — no packages/ directory, no
  scripts/theme-generator/, no codegen:themes script. The paragraph and the snippet
  above it are kept for parity; the note below says what to do instead.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Not in this package:</strong> there is no theme
  generator, no <code>scripts/theme-generator/config.ts</code>, and no
  <code>codegen:themes</code> script. A theme is plain CSS: add an override block to
  your own stylesheet and import it after <code>@dxd/kumo/styles</code>. The token
  list is generated from <code>src/tokens.css</code> by
  <code>npm run catalog:tokens</code>, and <code>npm run check:tokens</code> fails if
  it is stale.
</div>

<h3>Creating a New Theme</h3>
<p>
  Add theme overrides in the config file. Only override tokens that need to change —
  all other tokens inherit from the base kumo theme.
</p>
<Snippet code={newThemeCode} lang="ts" />
<p>Then run <code>pnpm codegen:themes</code> to generate the CSS.</p>
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Here instead:</strong> there is no
  <code>codegen:themes</code>. Write the CSS block directly, then run
  <code>npm run catalog:tokens</code> if you added a token to
  <code>src/tokens.css</code>, and <code>npm run check:tokens</code> to verify.
</div>

<h2>Semantic Tokens</h2>
<p>
  We use semantic tokens to group colors by purpose. Use the token that matches the
  role of the element, not the color you want to achieve.
</p>
<p>
  Semantic tokens are named by <strong>role</strong>, not by hue. A token like
  <code>bg-kumo-danger</code> communicates intent — it doesn't imply a specific shade
  of red, and its exact value can change per theme or color mode without touching
  your component code.
</p>

<h3>Surface Hierarchy</h3>
<p>
  Surfaces establish depth and layering in the UI. Use them in order from the
  outermost background inward.
</p>
{@render tokenTable(surfaces)}

<h3>Brand</h3>
{@render tokenTable(brands)}

<h3>Semantic Status Colors</h3>
<p>
  Each status color comes in two variants: a solid color for icons and indicators,
  and a <code>-tint</code> variant for background fills behind content (i.e.
  <code>Badge</code> or <code>Banner</code>).
</p>
{@render tokenTable(statuses)}
<p>
  Use the solid token <code>bg-kumo-*</code> for status dots, <code>fill-kumo-*</code>
  for icons, and <code>border-kumo-*</code>, <code>ring-kumo-*</code> for borders and
  rings. Banners and badges use the <code>-tint</code> variant with varying opacity
  values.
</p>

<!-- Upstream wraps this demo in <ComponentExample demo="StatusBannerDemo">,
     which is what gives it the framed preview box. -->
<ComponentExample code={statusBannerCode}>
  <div class="flex items-center gap-2 rounded-lg bg-kumo-danger-tint/70 p-4">
    <Icon name="warning-fill" size="1em" class="fill-kumo-danger" />
    <span class="text-sm text-kumo-danger">Something went wrong.</span>
  </div>
</ComponentExample>

<h3>Text Colors</h3>
{@render tokenTable(texts)}

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  Semantic text colors (i.e. <code>text-kumo-success</code>) are darker by default to
  provide better contrast and readability against <code>tint-*</code> backgrounds.
</div>

<h3>Borders &amp; Rings</h3>
{@render tokenTable(borders)}

<h2>Token Reference</h2>
<p>
  Toggle the theme in the header to see how tokens adapt. Tokens marked as "global"
  are explicit opt-in classes available regardless of theme.
</p>

<ColorTokenReference />
