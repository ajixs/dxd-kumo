<script>
  // Host for the Toolbar audit: roving focus, disabled items, composition with
  // Select/Combobox, and shared borders.
  import { Select, Toolbar } from '../../src/lib/custom/index.js';

  let { mode = 'buttons' } = $props();
</script>

{#if mode === 'buttons'}
  <Toolbar aria-label="Actions">
    <Toolbar.Button icon="upload-simple" aria-label="Upload" />
    <Toolbar.Button icon="download-simple" aria-label="Download" />
    <Toolbar.Button icon="trash" aria-label="Delete" />
  </Toolbar>
{:else if mode === 'disabledFocusable'}
  <Toolbar aria-label="Actions">
    <Toolbar.Button icon="upload-simple" aria-label="Upload" />
    <Toolbar.Button icon="trash" aria-label="Delete" disabled />
    <Toolbar.Button icon="download-simple" aria-label="Download" />
  </Toolbar>
{:else if mode === 'disabledNotFocusable'}
  <Toolbar aria-label="Actions">
    <Toolbar.Button icon="upload-simple" aria-label="Upload" />
    <Toolbar.Button icon="trash" aria-label="Delete" disabled focusableWhenDisabled={false} />
    <Toolbar.Button icon="download-simple" aria-label="Download" />
  </Toolbar>
{:else if mode === 'withInput'}
  <Toolbar aria-label="Search">
    <Toolbar.Input aria-label="Search records" placeholder="Search" />
    <Toolbar.Button icon="magnifying-glass" aria-label="Search" />
  </Toolbar>
{:else if mode === 'selectComposition'}
  <Toolbar aria-label="Sort">
    <Select aria-label="Sort records" disabled items={{ name: 'Name' }} />
  </Toolbar>
{:else if mode === 'link'}
  <Toolbar aria-label="Docs">
    <Toolbar.Link href="/button" aria-label="Button docs" />
    <Toolbar.Button icon="download-simple" aria-label="Download" />
  </Toolbar>
{:else if mode === 'bareSelectMixed'}
  <Toolbar aria-label="Mixed">
    <Toolbar.Button icon="upload-simple" aria-label="Upload" />
    <Select aria-label="Sort records" items={{ name: 'Name' }} />
    <Toolbar.Button icon="download-simple" aria-label="Download" />
  </Toolbar>
{:else if mode === 'sized'}
  <Toolbar aria-label="Sized" size="lg">
    <Toolbar.Button icon="upload-simple" aria-label="Upload" />
  </Toolbar>
{/if}
