<script>
  import Button from '../custom/Button.svelte';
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

<h2>Installation</h2>
<pre><code>import &#123; Button &#125; from '@dxd/kumo';</code></pre>

<h2>Usage</h2>
<pre><code>&lt;Button variant="primary" onclick=&#123;handleSave&#125;&gt;Save&lt;/Button&gt;
&lt;Button variant="destructive" loading&gt;Deleting...&lt;/Button&gt;
&lt;Button shape="square" icon="+" aria-label="Add" /&gt;</code></pre>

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
