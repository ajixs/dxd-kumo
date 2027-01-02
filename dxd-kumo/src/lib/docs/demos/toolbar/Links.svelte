<script>
  import { Icon, Toolbar } from '@dxd/kumo';
</script>

<div class="w-full overflow-x-auto">
  <Toolbar>
  <Toolbar.Link href="/components/button">
    {#snippet icon()}<Icon name="book-open" />{/snippet}
    Button documentation
  </Toolbar.Link>
  <Toolbar.Button>
    {#snippet icon()}<Icon name="download-simple" />{/snippet}
    Download
  </Toolbar.Button>
</Toolbar>
</div>
