<script>
  import Loader from '../custom/Loader.svelte';
</script>

<h1>Loader</h1>
<p>Animated circular spinner for indicating loading states.</p>

<h2>Default</h2>
<Loader />

<h2>Sizes</h2>
<Loader size="sm" />
<Loader size="base" />
<Loader size="lg" />
<Loader size={45} />

<h2>Installation</h2>
<pre><code>import &#123; Loader &#125; from '@dxd/kumo';</code></pre>

<h2>API Reference</h2>
<ul>
  <li><code>size</code> — "sm" (16px) | "base" (24px, default) | "lg" (32px) | number (custom px)</li>
  <li><code>aria-label</code> — default "Loading"</li>
  <li><code>className</code> — additional CSS classes</li>
</ul>
