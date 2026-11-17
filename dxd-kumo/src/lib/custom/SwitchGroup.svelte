<script>
  import { cn } from '../../utils/cn.js';
  import { setContext, untrack } from 'svelte';
  import { uniqueId } from './field-variants.js';

  const SWITCH_GROUP_CONTEXT = 'kumo-switch-group-context';

  let {
    legend,
    children,
    error,
    description,
    disabled = false,
    controlFirst = true,
    className,
  } = $props();

  const legendId = uniqueId('switch-legend');
  const errorId = uniqueId('switch-error');
  const descriptionId = uniqueId('switch-description');

  // `<Switch.Legend>` renders inside the items container, which makes it a
  // grandchild of the fieldset. HTML only treats a <legend> that is a DIRECT
  // child of <fieldset> as the caption, so a composed legend names nothing on
  // its own. Each legend therefore registers its id here and the fieldset
  // points at the first one through aria-labelledby.
  let legends = $state([]);
  function registerLegend(entry) {
    legends = [...legends, entry];
    return () => {
      legends = legends.filter((item) => item !== entry);
    };
  }

  const labelledByLegend = $derived(legend ? legendId : (legends[0]?.id ?? undefined));

  // Init-time snapshot only — untrack keeps the prop out of the reactive graph.
  untrack(() =>
    setContext(SWITCH_GROUP_CONTEXT, { controlFirst, registerLegend, get legends() { return legends; } })
  );
</script>

<fieldset
  class={cn('flex flex-col gap-4', className)}
  {disabled}
  aria-labelledby={labelledByLegend}
  aria-describedby={error ? errorId : description ? descriptionId : undefined}
>
  {#if legend}
    <legend id={legendId} class="text-base font-medium text-kumo-default">{legend}</legend>
  {/if}
  <div class="flex flex-col gap-2">
    {@render children?.()}
  </div>
  {#if error}
    <p id={errorId} class="text-sm text-kumo-danger">{error}</p>
  {/if}
  {#if description}
    <p id={descriptionId} class="text-sm text-kumo-subtle">{description}</p>
  {/if}
</fieldset>
