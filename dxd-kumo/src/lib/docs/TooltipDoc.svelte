<script>
  import Tooltip from '../custom/Tooltip.svelte';
  import Loader from '../custom/Loader.svelte';
</script>

<h1>Tooltip</h1>
<p>Popup info saat hover/focus. Pakai <code>render</code> pattern di React, di Svelte pakai snippet children.</p>

<h2>Basic</h2>
<Tooltip content="Add new item">
  <button type="button">Hover saya</button>
</Tooltip>

<h2>Sides</h2>
<Tooltip content="Di atas" side="top"><button type="button">Top</button></Tooltip>
<Tooltip content="Di bawah" side="bottom"><button type="button">Bottom</button></Tooltip>
<Tooltip content="Kiri" side="left"><button type="button">Left</button></Tooltip>
<Tooltip content="Kanan" side="right"><button type="button">Right</button></Tooltip>

<h2>Multiple</h2>
<Tooltip content="Pertama"><button type="button">Satu</button></Tooltip>
<Tooltip content="Kedua"><button type="button">Dua</button></Tooltip>

<h2>Long Content</h2>
<Tooltip content="Ini tooltip dengan konten yang cukup panjang untuk melihat wrapping dan tampilan multi-baris.">
  <button type="button">Hover untuk teks panjang</button>
</Tooltip>

<h2>Delay Control</h2>
<Tooltip content="Muncul cepat" delay={100}><button type="button">Delay 100ms</button></Tooltip>

<h2>Installation</h2>
<pre><code>import &#123; Tooltip &#125; from '@dxd/kumo';</code></pre>

<h2>API Reference</h2>
<ul>
  <li><code>content*</code> — isi popup (required)</li>
  <li><code>side</code> — top (default) | bottom | left | right</li>
  <li><code>align</code> — start | center (default) | end</li>
  <li><code>delay</code> — default 600ms</li>
  <li><code>closeDelay</code> — default 0ms</li>
  <li><code>disabled</code> — render children tanpa tooltip</li>
</ul>

<h2>Loader (sebelumnya)</h2>
<Loader size="sm" />
