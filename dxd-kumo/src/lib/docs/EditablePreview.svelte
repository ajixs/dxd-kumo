<script>
  import Button from '../custom/Button.svelte';
  import Loader from '../custom/Loader.svelte';
  import Label from '../custom/Label.svelte';
  import Input from '../custom/Input.svelte';
  import Text from '../custom/Text.svelte';
  import Icon from '../custom/Icon.svelte';
  import Badge from '../custom/Badge.svelte';
  import Meter from '../custom/Meter.svelte';

  const COMPONENTS = { Button, Loader, Label, Input, Text, Icon, Badge, Meter };
  let { items = [] } = $props();
</script>

{#each items as item (item.component + item.text + JSON.stringify(item.props))}
  {@const DemoComponent = COMPONENTS[item.component]}
  <DemoComponent {...item.props}>{item.text}</DemoComponent>
{/each}
