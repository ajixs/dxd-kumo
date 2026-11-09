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
    useOptionalFlowDescendantsContext,
    useFlowStateContext,
    setFlowAnchorContext,
  } from './flow-state.svelte.js';

  let {
    id: idProp = undefined,
    render = undefined,
    children,
    disabled = false,
    ...rest
  } = $props();

  // The node's stable identity. When `idProp` is given it is used as the
  // data-node-id, otherwise a generated id is used (mirrors upstream useId).
  const nodeId = $derived(idProp ?? generateNodeId());
  const actualId = $derived(idProp ?? generatedNodeId);
  let generatedNodeId = generateNodeId();

  // This node registers in the enclosing descendants group.
  const group = useOptionalFlowDescendantsContext();
  const store = useFlowStateContext();

  let element = $state(null); // the rendered node element (native or custom)

  // Anchor refs that Flow.Anchor children write into; read by measurement so
  // anchor offsets are always included in the same reportNode call (avoids the
  // state-batching race upstream comments about).
  let startAnchorOffsetRef = $state(undefined);
  let endAnchorOffsetRef = $state(undefined);

  const reportSize = () => {
    if (!element) return;
    const { width, height } = element.getBoundingClientRect();
    store.reportNode(nodeId, {
      width,
      height,
      disabled,
      startAnchorOffset: startAnchorOffsetRef,
      endAnchorOffset: endAnchorOffsetRef,
    });
  };

  // Register in the descendants group on mount; unregister on destroy.
  let unregister = $state(null);
  onMount(() => {
    if (!group) return;
    const renderOrder = group.claimRenderOrder(nodeId);
    unregister = group.register(nodeId, renderOrder, { kind: 'node' }, element);
    return () => {
      unregister?.();
      store.removeNode(nodeId);
    };
  });

  // Observe size and re-report. Runs once element is bound.
  $effect(() => {
    if (!element) return;
    const observer = new ResizeObserver(reportSize);
    observer.observe(element);
    reportSize();
    return () => observer.disconnect();
  });

  // The `registerAnchor` callback Flow.Anchor children call to attach a
  // ResizeObserver + offset measurement against this node's element.
  const registerAnchor = (type, anchorEl) => {
    const writeOffsets = (offset) => {
      if (type === 'start' || type === 'both') startAnchorOffsetRef = offset;
      if (type === 'end' || type === 'both') endAnchorOffsetRef = offset;
    };

    if (!anchorEl) {
      writeOffsets(undefined);
      reportSize();
      return;
    }

    const measure = () => {
      if (!element) return;
      const anchorRect = anchorEl.getBoundingClientRect();
      const nodeRect = element.getBoundingClientRect();
      // Account for the node's margin when measuring its anchor.
      const marginTop = parseFloat(getComputedStyle(element).marginTop) || 0;
      writeOffsets(anchorRect.top - nodeRect.top + marginTop + anchorRect.height / 2);
      reportSize();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(anchorEl);
    return () => observer.disconnect();
  };

  setFlowAnchorContext(registerAnchor);

  const position = store.nodePositions?.[nodeId];
  const positionStyle = $derived(
    position
      ? { position: 'absolute', top: `${position.y}px`, left: `${position.x}px` }
      : { position: 'absolute', opacity: 0 },
  );

  const defaultProps = $derived({
    class:
      'absolute cursor-default rounded-md bg-kumo-base px-3 py-2 shadow ring ring-kumo-line',
    ...(elementStyle ?? positionStyle),
    'data-node-index': undefined,
    'data-node-id': nodeId,
    'data-testid': nodeId,
    'aria-hidden': position ? undefined : 'true',
  });
</script>

{#if render}
  {@render render({
    nodeId,
    disabled,
    renderProps: defaultProps,
    children,
    bind: (el) => (element = el),
  })}
{:else}
  <li
    bind:this={element}
    style={positionStyle}
    data-node-index={undefined}
    data-node-id={nodeId}
    data-testid={nodeId}
    aria-hidden={position ? undefined : 'true'}
    {...rest}
  >
    {#if children}
      {@render children()}
    {/if}
  </li>
{/if}
</script>
