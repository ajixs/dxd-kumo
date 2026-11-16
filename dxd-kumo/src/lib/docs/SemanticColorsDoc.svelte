<script>
  import Snippet from './Snippet.svelte';
  import Badge from '../custom/Badge.svelte';
  import Banner from '../custom/Banner.svelte';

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
  const themeCode = `// Apply a theme to a section or the whole app
<div data-theme="fedramp">
  <!-- All Kumo components inside use fedramp token overrides -->
  <Button>FedRAMP Styled</Button>
</div>

// Themes work with both light and dark mode
<html data-mode="dark" data-theme="fedramp">`;
  const themeGenCode = `# List all tokens and their theme overrides
pnpm --filter @cloudflare/kumo codegen:themes --list

# Generate theme CSS files
pnpm --filter @cloudflare/kumo codegen:themes

# Preview changes without writing files
pnpm --filter @cloudflare/kumo codegen:themes --dry-run`;
  const newThemeCode = `// In scripts/theme-generator/config.ts
export const THEME_CONFIG: ThemeConfig = {
  color: {
    "kumo-base": {
      newName: "",
      theme: {
        kumo: {
          light: "var(--color-white, #fff)",
          dark: "var(--color-black, #000)",
        },
        // Add your theme override
        myTheme: {
          light: "#f0f4f8",
          dark: "#1a1f2e",
        },
      },
    },
    // ... other tokens
  },
};

// Add to available themes
export const AVAILABLE_THEMES = ["kumo", "fedramp", "myTheme"] as const;`;
  const statusDemoCode = `<div class="flex flex-col gap-3">
  <Banner variant="default">Default banner</Banner>
  <Banner variant="info">Info banner</Banner>
  <Banner variant="success">Success banner</Banner>
  <Banner variant="warning">Warning banner</Banner>
  <Banner variant="error">Error banner</Banner>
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
  <li><code>fedramp</code> — Government compliance styling</li>
</ul>
<Snippet code={themeCode} lang="svelte" />

<h3>Theme Generator</h3>
<p>
  Themes are defined in a centralized config and generated as CSS files. The theme
  generator ensures consistency across all themes.
</p>
<Snippet code={themeGenCode} lang="bash" />
<p>Theme config: <code>packages/kumo/scripts/theme-generator/config.ts</code></p>

<h3>Creating a New Theme</h3>
<p>
  Add theme overrides in the config file. Only override tokens that need to change —
  all other tokens inherit from the base kumo theme.
</p>
<Snippet code={newThemeCode} lang="ts" />
<p>Then run <code>pnpm codegen:themes</code> to generate the CSS.</p>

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

<!-- Live demo of the status tokens. Banner variants here are default/alert/error/
     secondary; Badge carries the hue-named set. -->
<div class="my-6 flex flex-col gap-3">
  <Banner variant="default">Default banner</Banner>
  <Banner variant="alert">Alert banner</Banner>
  <Banner variant="error">Error banner</Banner>
  <Banner variant="secondary">Secondary banner</Banner>
  <div class="flex flex-wrap gap-2">
    <Badge variant="info">Info</Badge>
    <Badge variant="success">Success</Badge>
    <Badge variant="warning">Warning</Badge>
    <Badge variant="error">Error</Badge>
    <Badge variant="neutral">Neutral</Badge>
  </div>
</div>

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

<div class="my-6 overflow-x-auto rounded-lg ring ring-kumo-hairline">
  <table class="w-full text-sm border-collapse">
    <thead class="bg-kumo-elevated">
      <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
        <th class="px-3 py-2 font-semibold">Token</th>
        <th class="px-3 py-2 font-semibold">Sample</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-canvas</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-canvas ring ring-kumo-hairline"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-base</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-base ring ring-kumo-hairline"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-elevated</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-elevated ring ring-kumo-hairline"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-recessed</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-recessed ring ring-kumo-hairline"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-tint</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-tint ring ring-kumo-hairline"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-contrast</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-contrast"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-brand</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-brand"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-info</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-info"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-success</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-success"></span></td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-3 py-2"><code>bg-kumo-warning</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-warning"></span></td>
      </tr>
      <tr class="last:border-0">
        <td class="px-3 py-2"><code>bg-kumo-danger</code></td>
        <td class="px-3 py-2"><span class="inline-block h-6 w-16 rounded bg-kumo-danger"></span></td>
      </tr>
    </tbody>
  </table>
</div>
