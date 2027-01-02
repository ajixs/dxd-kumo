<script>
  import { Icon, Toolbar } from '@dxd/kumo';
</script>

<Toolbar>
  <Toolbar.Button>
    {#snippet icon()}<Icon name="upload-simple" />{/snippet}
    Upload
  </Toolbar.Button>
  <Toolbar.Button>
    {#snippet icon()}<Icon name="download-simple" />{/snippet}
    Download
  </Toolbar.Button>
</Toolbar>
