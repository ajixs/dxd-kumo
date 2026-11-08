<script>
  // AutocompleteGroupLabel — port dari upstream Autocomplete.GroupLabel.
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const classes = $derived(
    cn(
      'mx-1.5 px-2 py-1.5 text-sm text-kumo-strong',
      klass,
      className,
    ),
  );
</script>

<BitsCombobox.GroupHeading
  class={classes}
  data-kumo-component="Autocomplete"
  data-kumo-part="group-heading"
  {...rest}
>
  {#if children}
    {@render children()}
  {/if}
</BitsCombobox.GroupHeading>
