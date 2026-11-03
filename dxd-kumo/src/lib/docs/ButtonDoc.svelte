<script>
  import Button from '../custom/Button.svelte';
  import LinkButton from '../custom/LinkButton.svelte';
  import RefreshButton from '../custom/RefreshButton.svelte';
  import Snippet from './Snippet.svelte';

  const installCode = `import { Button } from '@dxd/kumo';`;
  const usageCode = `<Button variant="primary" onclick={handleSave}>Save</Button>
<Button variant="destructive" loading>Deleting...</Button>
<Button shape="square" icon="+" aria-label="Add" />`;
  const linkCode = `<LinkButton href="/components/link" variant="secondary">Docs</LinkButton>
<LinkButton href="https://example.com" external>Visit Site</LinkButton>`;
  const disabledLinkCode = `<LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
<LinkButton href="/components/link" variant="secondary" disabled title="You need edit access to continue">Disabled with tooltip</LinkButton>`;
  const refreshCode = `<RefreshButton loading={isRefreshing} onclick={refresh} />`;
</script>

<h1>Button</h1>
<p>Tombol aksi utama. Mendukung banyak varian, ukuran, bentuk, ikon, dan state loading.</p>

<h2>Variants</h2>
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="secondary-destructive">Secondary Destructive</Button>
<Button variant="outline">Outline</Button>

<h2>Sizes</h2>
<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="base">Base</Button>
<Button size="lg">Large</Button>

<h2>Shapes</h2>
<Button shape="base">Base</Button>
<Button shape="square" aria-label="Square">S</Button>
<Button shape="circle" aria-label="Circle">C</Button>

<h2>Loading</h2>
<Button loading>Loading...</Button>
<Button variant="primary" loading>Menyimpan...</Button>

<h2>Disabled</h2>
<Button disabled>Disabled</Button>
<Button variant="primary" disabled>Disabled Primary</Button>

<h2>Icon</h2>
<Button icon="+">Dengan Icon</Button>

<h2>Title (Tooltip)</h2>
<Button title="Tooltip info" variant="secondary">Hover saya</Button>

<h2>Link as Button</h2>
<LinkButton href="/components/link" variant="secondary">Docs</LinkButton>
<LinkButton href="https://example.com" external>Visit Site</LinkButton>
<Snippet code={linkCode} lang="svelte" />

<h2>Disabled Link</h2>
<LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
<LinkButton href="/components/link" variant="secondary" disabled title="You need edit access to continue">Disabled with tooltip</LinkButton>
<Snippet code={disabledLinkCode} lang="svelte" />

<h2>Refresh Button</h2>
<RefreshButton />
<RefreshButton loading />
<Snippet code={refreshCode} lang="svelte" />

<h2>Installation</h2>
<Snippet code={installCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>API Reference</h2>
<ul>
  <li><code>children</code> — konten di dalam tombol (snippet)</li>
  <li><code>icon</code> — string HTML atau snippet, dirender sebelum children</li>
  <li><code>class</code> — class tambahan, digabung via <code>cn()</code></li>
  <li><code>disabled</code> — nonaktifkan interaksi</li>
  <li><code>loading</code> — tampilkan spinner dan nonaktifkan interaksi</li>
  <li><code>shape</code> — base (default) | square | circle</li>
  <li><code>size</code> — xs | sm | base (default) | lg</li>
  <li><code>variant</code> — primary | secondary (default) | ghost | destructive | secondary-destructive | outline</li>
  <li><code>title</code> — string; membungkus tombol dalam Tooltip</li>
  <li><code>type</code> — button (default) | submit | reset</li>
  <li><code>onclick</code> — handler klik</li>
  <li><code>...rest</code> — atribut button lain (aria-*, data-*, dll)</li>
</ul>
