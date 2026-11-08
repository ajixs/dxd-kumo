<script>
  import { Autocomplete } from '../custom/index.js';
  import Button from '../custom/Button.svelte';
  import Snippet from './Snippet.svelte';

  // 9 contoh data
  const fruits = ['Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry', 'Cantaloupe', 'Cherry', 'Coconut'];
  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'es', label: 'Español', emoji: '🇪🇸' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
    { value: 'it', label: 'Italiano', emoji: '🇮🇹' },
    { value: 'pt-BR', label: 'Português (Brasil)', emoji: '🇧🇷' },
    { value: 'pt-PT', label: 'Português (Portugal)', emoji: '🇵🇹' },
  ];

  let appleValue = $state('');
  let langValue = $state('');
  let errorValue = $state('');
  let disabledValue = $state('');
</script>

<h1>Autocomplete</h1>
<p>A free-form text input dengan filtered suggestion list. Dapat digunakan sebagai controlled/uncontrolled component.</p>

<h2>Ukuran input (xs / sm / base / lg)</h2>
<Autocomplete size="xs" items={fruits} bind:value={appleValue} placeholder="xs" />
<Autocomplete size="sm" items={fruits} bind:value={appleValue} placeholder="sm" />
<Autocomplete size="base" items={fruits} bind:value={appleValue} placeholder="base (default)" />
<Autocomplete size="lg" items={fruits} bind:value={appleValue} placeholder="lg" />

<hr />

<h2>Error state</h2>
<Autocomplete
  items={fruits}
  bind:value={errorValue}
  label="Error"
  error={{ message: 'Silakan pilih item', match: true }}
  placeholder="error state"
/>

<hr />

<h2>Items dengan filter</h2>
<Autocomplete
  items={languages}
  bind:value={langValue}
  placeholder="Cari bahasa..."
/>

<hr />

<h2>Disabled</h2>
<Autocomplete
  items={fruits}
  bind:value={disabledValue}
  label="Disabled"
  disabled
  placeholder="tidak dapat dipilih"
/>

<hr />

<h2>Compact binding</h2>
<p>Kombinasi <code>AutocompleteInputGroup</code> + <code>AutocompleteContent/List/Item</code> untuk kasus penggunaan khusus.</p>

<hr />

<h2>API Ringkasan</h2>
<ul>
  <li><code>items</code> — array string atau array &#123; value, label &#125;</li>
  <li><code>value / bind:value</code> — teks bebas, round-trip</li>
  <li><code>size</code> — xs, sm, base (default), lg</li>
  <li><code>error</code> — &#123; message, match &#125; untuk ring merah</li>
  <li><code>label, description, required</code> — Field wrapper</li>
  <li><code>disabled</code> — blok interaksi</li>
  <li><code>onValueChange</code> — callback saat value berubah</li>
  <li><code>onOpenChange</code> — callback saat dropdown terbuka/tutup</li>
</ul>

<hr />

<h2>Compound parts</h2>
<p>Import granular: <code>Autocomplete.InputGroup</code>, <code>Autocomplete.Content</code>, <code>Autocomplete.List</code>, <code>Autocomplete.Item</code>.</p>

<hr />

<h2>Installation</h2>
<Snippet code={`import { Autocomplete } from '@dxd/kumo';`} lang="js" />