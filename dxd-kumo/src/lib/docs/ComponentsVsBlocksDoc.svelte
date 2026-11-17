<script>
  import Snippet from './Snippet.svelte';

  const importCode = `import { Button, Input, Dialog, Badge } from '@dxd/kumo';

// Or use granular imports for better tree-shaking
import { Button } from '@dxd/kumo/components/button';`;
  // Perintah CLI yang benar untuk paket ini. Sebelumnya snippet menulis
  // `npx @cloudflare/kumo init|blocks|add`, yaitu CLI upstream untuk library
  // React — perintah itu tidak ada di sini. CLI port ini bernama `kumo-svelte`
  // (bin di node_modules/.bin), dan ketiga perintah di bawah sudah dijalankan
  // sungguhan untuk memastikan outputnya.
  const installCode = `# Initialize config (first time only)
npx kumo-svelte init

# List available blocks
npx kumo-svelte blocks

# Install a block to your project
npx kumo-svelte add PageHeader`;
  const importBlockCode = `// Path depends on your kumo.json blocksDir setting
// Default: src/components/kumo/ (that is what \`kumo-svelte init\` writes)
import { PageHeader } from './components/kumo/page-header';`;
  const exampleCode = `<script>
  import { Button, Surface, Text } from '@dxd/kumo';

  // Product data — the block owns this, not the design system.
  const imgSrc = '/product.png';
  const imgAlt = 'Stoneware mug';
  const title = 'Stoneware Mug';
  const description = 'Hand-thrown stoneware, dishwasher safe.';
  const rating = 4.5;
<\/script>

<!-- This is a "block" or "recipe" — a specific composition
     of design system components for a particular pattern. -->
<Surface class="rounded-lg p-4">
  <img src={imgSrc} alt={imgAlt} class="rounded-md" />
  <div class="mt-3">
    <Text size="lg" weight="semibold">
      {title}
    </Text>
    <Text class="text-kumo-subtle">{description}</Text>
    <span class="text-sm text-kumo-subtle">★ {rating} / 5</span>
  </div>
  <div class="mt-4">
    <Button variant="primary">Add to cart</Button>
  </div>
</Surface>`;
</script>

<h1>Components vs Blocks</h1>
<p>
  Understanding how Kumo delivers different types of building blocks: versioned
  components you import, and copy-paste blocks you own.
</p>

<h2>The Building Block Spectrum</h2>
<p>
  Not everything belongs in a design system library. Kumo distinguishes between
  <strong>components</strong> (shared, versioned primitives) and
  <strong>blocks</strong> (patterns you copy and own). Understanding this
  distinction helps you build applications faster while maintaining the right level
  of ownership.
</p>
<p>
  This isn't just organizational preference — it's about responsibility. Components
  are primitives we maintain, test, and version. Blocks are helpful starting points
  that you extend and adapt to your needs.
</p>

<h2>Components</h2>
<p>
  Components are the atomic, reusable UI elements that form the foundation of your
  application. Button, Input, Dialog, Badge — these are content-agnostic,
  context-agnostic building blocks designed for maximum reuse across any product.
</p>

<h4>Characteristics</h4>
<ul>
  <li><strong>Versioned &amp; maintained</strong> — We own the API, fix bugs, and ship updates</li>
  <li><strong>Tree-shakeable</strong> — Import only what you use, no bloat</li>
  <li>
    <strong>Accessible by default</strong> — Built on Base UI primitives (bits-ui in
    this port) with proper ARIA support
  </li>
  <li>
    <strong>Design-system compliant</strong> — Semantic tokens, consistent variants,
    predictable APIs
  </li>
  <li><strong>Agnostic</strong> — No business logic, no product-specific assumptions</li>
</ul>

<h3>How to Use</h3>
<p>Import directly from the package:</p>
<Snippet code={importCode} lang="js" />
<p>
  When Kumo ships a new version, you get bug fixes and improvements automatically.
  Your code doesn't change — just bump the version.
</p>

<h2>Blocks</h2>
<p>
  Blocks are compositions of components that solve common patterns, but aren't
  agnostic enough to live in the core library. <code>PageHeader</code>,
  <code>ResourceList</code> — these are valuable, reusable patterns, but they may
  only apply to certain products or need product-specific customization.
</p>

<h4>Characteristics</h4>
<ul>
  <li><strong>You own it</strong> — Code lives in your project, you control the implementation</li>
  <li><strong>Fully customizable</strong> — Modify anything beyond what props allow</li>
  <li><strong>Composition-first</strong> — Built from Kumo components, not raw HTML</li>
  <li><strong>Starting points</strong> — Patterns to extend, not constraints to work around</li>
  <li>
    <strong>Product-aware</strong> — Can include business logic, layout assumptions,
    specific compositions
  </li>
</ul>

<h3>How to Use</h3>
<p>Install via CLI, then import from your project:</p>
<Snippet code={installCode} lang="bash" />
<p>After installation, import from your local path:</p>
<Snippet code={importBlockCode} lang="js" />
<p>
  The block code is now yours. Customize it, extend it, break it apart — whatever
  your product needs.
</p>

<!--
  Honesty note. In this port the three blocks are ALSO shipped inside the package
  and exported from the barrel (`PageHeader`, `ResourceList`, `DeleteResource` in
  src/lib/custom/index.js), so a reader who follows only this page would think
  the CLI is the only way in. Both work, and the per-block pages document the
  barrel route. Verified: `kumo-svelte blocks` lists 3 blocks, `kumo-svelte init`
  writes kumo.json with blocksDir src/components/kumo, and `kumo-svelte add
  PageHeader` writes page-header/page-header.svelte plus index.ts.
-->
<div class="my-6 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> the three blocks
  (<code>PageHeader</code>, <code>ResourceList</code>, <code>DeleteResource</code>) are also
  shipped <em>inside</em> <code>@dxd/kumo</code> and exported from the barrel, so you can import
  them directly without copying anything:
  <!-- Kurung kurawal WAJIB di-escape. `import { PageHeader }` di dalam <code>
       dibaca Svelte sebagai ekspresi objek shorthand: compile lolos, lalu
       render gagal dengan "PageHeader is not defined" dan seluruh halaman
       kosong. Pakai &#123; dan &#125;. -->
  <pre class="mt-3 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>import &#123; PageHeader &#125; from '@dxd/kumo';</code></pre>
  Use the CLI when you want to own and edit the source. Use the barrel import when you just want
  the pattern. The CLI really exists here — it is named <code>kumo-svelte</code>, not
  <code>@cloudflare/kumo</code> — and <code>kumo-svelte blocks</code> lists exactly three.
  <br /><br />
  One caveat: <code>kumo-svelte</code> is <strong>not</strong> installed by
  <code>@dxd/kumo</code>. Install it once where you want to install blocks:
  <code>npm install --save-dev kumo-svelte</code>.
</div>

<h2>A Practical Example</h2>
<p>
  Consider a <code>ProductCard</code>. It's a specific arrangement of components for
  a specific use case:
</p>
<Snippet code={exampleCode} lang="svelte" />
<p>
  All those components (<code>Surface</code>, <code>Text</code>,
  <code>Button</code>) come from Kumo. But the specific arrangement? That's a
  pattern you own and customize.
</p>

<h2>Decision Framework</h2>
<p>
  Asking "is this a component or a block?" really means asking about ownership and
  reuse:
</p>

<h4>Use a Component when...</h4>
<ul>
  <li>It's content-agnostic (works with any data)</li>
  <li>It's context-agnostic (works in any layout)</li>
  <li>Multiple products need the exact same thing</li>
  <li>Accessibility and consistency matter most</li>
  <li>You want automatic updates and maintenance</li>
</ul>

<h4>Use a Block when...</h4>
<ul>
  <li>You need to customize beyond props</li>
  <li>The pattern is product-specific</li>
  <li>It includes business logic or layout assumptions</li>
  <li>You want full control over implementation</li>
  <li>You prefer copy-paste over package dependency</li>
</ul>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Default to thinking "component first."</strong> Even when building something
  specific, ask yourself: "Can I build this from existing components?" The answer is
  usually yes. Components compose into blocks, and blocks can always be broken apart
  again.
</div>

<h2>Movement Between Levels</h2>
<p>
  Things can move between these categories. A pattern that starts as a one-off in
  your application might become widely used enough to warrant extraction into a
  block. A block that proves universally useful might graduate to a full component.
</p>
<p>
  <strong>The key principle:</strong> Things should move <em>down</em> into the design
  system rather than cluttering it with too-specific patterns that need to be weeded
  out later. Wait for reuse to prove itself before promoting something to a shared
  component.
</p>
<p>
  This is why blocks exist as a middle ground. They're patterns worth sharing, but
  without the commitment of maintaining a versioned API. You get the starting point;
  you own the evolution.
</p>

<h2>Summary</h2>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
      <th class="px-3 py-2 font-semibold"></th>
      <th class="px-3 py-2 font-semibold">Components</th>
      <th class="px-3 py-2 font-semibold">Blocks</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-semibold">Delivery</td><td class="px-3 py-2">NPM package import</td><td class="px-3 py-2">CLI copy to your project</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-semibold">Ownership</td><td class="px-3 py-2">Kumo maintains</td><td class="px-3 py-2">You own &amp; customize</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-semibold">Updates</td><td class="px-3 py-2">Automatic via version bump</td><td class="px-3 py-2">Manual (re-install or merge)</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-semibold">Customization</td><td class="px-3 py-2">Props &amp; className only</td><td class="px-3 py-2">Full source code access</td></tr>
    <tr class="last:border-0"><td class="px-3 py-2 font-semibold">Examples</td><td class="px-3 py-2">Button, Input, Dialog, Badge</td><td class="px-3 py-2">PageHeader, ResourceList</td></tr>
  </tbody>
</table>

<h2>Related</h2>
<ul>
  <li><a href="#installation">Installation</a> — Get started with Kumo</li>
  <li><a href="#cli">CLI</a> — Install blocks and access documentation</li>
  <li><a href="#contributing">Contributing</a> — Add new components and blocks</li>
</ul>
