<script>
  import LinkProvider from '../../src/lib/custom/LinkProvider.svelte';
  import Link from '../../src/lib/custom/Link.svelte';
  import CustomLink from './CustomLinkFixture.svelte';

  let { component = CustomLink, href = '/dashboard', label = 'Dashboard' } = $props();
</script>

<LinkProvider {component}>
  <Link {href}>{label}</Link>
</LinkProvider>
