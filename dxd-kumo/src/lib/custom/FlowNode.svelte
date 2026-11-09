<script>
  // Flow.Node — 1:1 port of upstream `flow/node.tsx`.
  // Registers itself in the enclosing list/parallel descendants group, measures
  // its size via ResizeObserver + getBoundingClientRect, reports it to the
  // FlowState store, and renders either the default styled <li> or the caller's
  // custom element via the `render` snippet.
  import { onMount } from 'svelte';
  import {
    generateNodeId,
    useFlowDescendantsContext,
    useFlowStateContext,
    setFlowAnchorContext,
  } from './flow-state.svelte.js';

  let {
    id: idProp = undefined,
    render = undefined,
    children,
    disabled = false,
  } = $props();

  // Stable identity for this node instance (stands in for React's useId).
  const generatedId = generateNodeId();
  const nodeId = $derived(idProp ?? generatedId);

  const group = useFlowDescendantsContext();
  const store = useFlowStateContext();

  // The rendered node element (default <li> or the render snippet's element).
  let element = $state(null);

  // Anchor offsets that Flow.Anchor children write into, read by measurement
  // so offsets are always included in the same reportNode call — avoiding the
  // state-batching race the upstream comments describe.
  let startAnchorOffset = $state(undefined);
  let endAnchorOffset = $state(undefined);

  const reportSize = () => {
    const el = element;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    store.reportNode(nodeId, {
      width,
      height,
      disabled,
      startAnchorOffset,
      endAnchorOffset,
    });
  };

  // Register in the descendants group on mount; unregister on destroy.
  onMount(() => {
    const renderOrder = group.claimRenderOrder(nodeId);
    const unregister = group.register(nodeId, renderOrder, { kind: 'node' }, element);
    return () => {
      unregister();
      store.removeNode(nodeId);
    };
  });

  // Observe size and re-report. Re-arms when the element binding changes.
  $effect(() => {
    if (!element) return;
    group.updateElement(nodeId, element);
    const observer = new ResizeObserver(reportSize);
    observer.observe(element);
    reportSize();
    return () => observer.disconnect();
  });

  // The `registerAnchor` callback Flow.Anchor children invoke to measure their
  // offset against this node (type: "start" | "end" | "both").
  const registerAnchor = (type, anchorEl) => {
    const writeOffsets = (offset) => {
      if (type === 'start' || type === 'both') startAnchorOffset = offset;
      if (type === 'end' || type === 'both') endAnchorOffset = offset;
    };

    if (!anchorEl) {
      writeOffsets(undefined);
      reportSize();
      return;
    }

    const measure = () => {
      const el = element;
      if (!el) return;
      const anchorRect = anchorEl.getBoundingClientRect();
      const nodeRect = el.getBoundingClientRect();
      // Account for the node's margin when measuring its anchor.
      const marginTop = parseFloat(getComputedStyle(el).marginTop) || 0;
      writeOffsets(anchorRect.top - nodeRect.top + marginTop + anchorRect.height / 2);
      reportSize();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(anchorEl);
    return () => observer.disconnect();
  };

  setFlowAnchorContext(registerAnchor);

  const index = $derived(group.descendants.findIndex((d) => d.id === nodeId));
  const position = $derived(store.nodePositions?.[nodeId]);

  // Unpositioned nodes stay absolute so they are measured at their
  // shrink-to-fit size. Custom `render` elements would otherwise sit in normal
  // flow, stretch to the container width, and lay out from that width for a
  // frame before the ResizeObserver corrects it (1:1 with upstream).
  const positionStyle = $derived(
    position
      ? `position: absolute; top: ${position.y}px; left: ${position.x}px;`
      : 'position: absolute; opacity: 0;',
  );

  // Props handed to the render snippet: spread onto the custom element.
  // `style` already contains the position style plus the upstream
  // `cursor: default` — set your own `style` attr after the spread to override.
  const renderProps = $derived({
    style: `${positionStyle} cursor: default;`,
    'data-node-index': index,
    'data-node-id': nodeId,
    'data-testid': nodeId,
    'aria-hidden': position ? undefined : 'true',
  });

  // Svelte action receiving the custom element for measurement.
  const ref = (el) => {
    element = el;
  };
</script>

{#if render}
  {@render render({ props: renderProps, children, ref })}
{:else}
  <li
    bind:this={element}
    class="absolute cursor-default rounded-md bg-kumo-base px-3 py-2 shadow ring ring-kumo-line"
    style={positionStyle}
    data-node-index={index}
    data-node-id={nodeId}
    data-testid={nodeId}
    aria-hidden={position ? undefined : 'true'}
  >
    {#if children}
      {@render children()}
    {/if}
  </li>
{/if}
