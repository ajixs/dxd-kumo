<script>
  // Host for the Breadcrumbs audit: the Clipboard member on its own.
  import Breadcrumbs from '../../src/lib/custom/breadcrumbs-compound.js';

  let { text = '#' } = $props();
</script>

<Breadcrumbs>
  <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
  <Breadcrumbs.Clipboard {text} />
</Breadcrumbs>
