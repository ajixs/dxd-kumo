<script module>
  let instanceCount = 0;
</script>

<script>
  // GlobeMap — 1:1 port of upstream packages/kumo/src/components/chart/GlobeMap.tsx.
  // An SVG orthographic globe with hatched land and geographic markers.
  // Rendering is SVG-only and does not use WebGL (no echarts-gl dependency).
  import {
    geoDistance,
    geoGraticule10,
    geoOrthographic,
    geoPath,
  } from 'd3-geo';
  import { untrack } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { ChartPalette } from './Color.js';
  import { isCanonicalLand } from './globe-land-mask.js';

  let {
    landColor,
    landHatchSpacing = 10,
    oceanColor = 'var(--color-kumo-base)',
    markers = [],
    markerColor,
    markerRadius = 7,
    onMarkerClick,
    defaultRotation = [-10, -20, 0],
    draggable = true,
    autoRotate = false,
    autoRotateSpeed = 4,
    showGraticule = false,
    showTooltip = true,
    onUserRotationChange,
    'aria-label': ariaLabel = 'Interactive globe map',
    height,
    className = '',
    class: klass = '',
    isDarkMode = false,
  } = $props();

// Name for the sr-only marker list. Avoids "… locations locations" when the
// caller's label already ends with that word.
const listLabel = $derived(
  ariaLabel.trim().toLowerCase().endsWith('locations')
    ? ariaLabel
    : `${ariaLabel} locations`,
);

  const GLOBE_VIEWBOX_SIZE = 640;
  const GLOBE_PADDING = 18;
  const GLOBE_RADIUS = GLOBE_VIEWBOX_SIZE / 2 - GLOBE_PADDING;
  const MARKER_EDGE_FADE_DISTANCE = 24;
  const AUTO_ROTATE_INTERVAL = 1000 / 30;

  function finiteNumber(value, fallback) {
    return Number.isFinite(value) ? value : fallback;
  }

  function normalizeRotation(rotation) {
    return [
      finiteNumber(rotation[0], -10),
      Math.max(-90, Math.min(90, finiteNumber(rotation[1], -20))),
      finiteNumber(rotation[2], 0),
    ];
  }

  function createLandHatchPath(projection, spacing) {
    if (spacing <= 0) return undefined;
    if (!projection.invert) return undefined;

    const commands = [];
    const sampleStep = 3;
    for (
      let offset = -GLOBE_VIEWBOX_SIZE;
      offset < GLOBE_VIEWBOX_SIZE * 2;
      offset += spacing
    ) {
      let drawing = false;
      for (let y = 0; y <= GLOBE_VIEWBOX_SIZE; y += sampleStep) {
        const x = y + offset;
        const coordinates =
          x >= 0 && x <= GLOBE_VIEWBOX_SIZE
            ? projection.invert?.([x, y])
            : null;
        const onLand =
          coordinates !== null &&
          isCanonicalLand(coordinates[0], coordinates[1]);

        if (onLand && !drawing) {
          commands.push(`M${x.toFixed(1)},${y.toFixed(1)}`);
          drawing = true;
        } else if (onLand) {
          commands.push(`L${x.toFixed(1)},${y.toFixed(1)}`);
        } else {
          drawing = false;
        }
      }
    }
    return commands.join('') || undefined;
  }

  // `untrack` silences the intentional "initial value only" warning for the
  // ref mirrors below — upstream reads these once in useState too.
  let rotation = $state(normalizeRotation(untrack(() => defaultRotation)));
  let tooltip = $state(null);
  const instanceId = untrack(() => ++instanceCount);
  const sphereClipId = `globe-sphere-clip-${instanceId}`;
  // Mirrors upstream refs — mutable holders, intentionally non-reactive.
  let rotationRef = untrack(() => rotation);
  let svgElement = null;
  let dragRef = null;
  let isFocusedRef = false;
  let pointerMoveFrameRef = null;
  let pendingPointerMoveRef = null;
  const instructionsId = `globe-instructions-${instanceId}`;

  const palette = $derived(ChartPalette.mapColors(isDarkMode));
  const resolvedLandColor = $derived(landColor ?? palette.area);
  const resolvedMarkerColor = $derived(markerColor ?? palette.bubble);
  const safeHatchSpacing = $derived(
    Math.max(3, finiteNumber(landHatchSpacing, 10)),
  );
  const safeMarkerRadius = $derived(Math.max(0, finiteNumber(markerRadius, 7)));
  const safeAutoRotateSpeed = $derived(
    Math.max(-60, Math.min(60, finiteNumber(autoRotateSpeed, 4))),
  );

  const projection = $derived(
    geoOrthographic()
      .translate([GLOBE_VIEWBOX_SIZE / 2, GLOBE_VIEWBOX_SIZE / 2])
      .scale(GLOBE_RADIUS)
      .clipAngle(90)
      .rotate(rotation),
  );
  const path = $derived(geoPath(projection));
  const spherePath = $derived(path({ type: 'Sphere' }) ?? undefined);
  const graticulePath = $derived(path(geoGraticule10()) ?? undefined);
  const landHatchPath = $derived(
    createLandHatchPath(projection, safeHatchSpacing),
  );
  const center = $derived(
    projection.invert?.([GLOBE_VIEWBOX_SIZE / 2, GLOBE_VIEWBOX_SIZE / 2]),
  );

  function updateRotation(nextRotation, notify = false) {
    rotationRef = nextRotation;
    rotation = nextRotation;
    if (notify) onUserRotationChange?.(nextRotation);
  }

  $effect(() => {
    if (!autoRotate) return;
    void safeAutoRotateSpeed;
    if (
      typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frame = null;
    let previousTime = null;
    const rotate = (time) => {
      if (dragRef || isFocusedRef) {
        previousTime = time;
      } else if (
        previousTime !== null &&
        time - previousTime >= AUTO_ROTATE_INTERVAL
      ) {
        const deltaSeconds = Math.min((time - previousTime) / 1000, 0.1);
        const current = rotationRef;
          updateRotation([
            current[0] + safeAutoRotateSpeed * deltaSeconds,
            current[1],
            current[2],
          ]);
          previousTime = time;
        }
      if (previousTime === null) previousTime = time;
      frame = requestAnimationFrame(rotate);
    };
    const start = () => {
      if (frame === null) frame = requestAnimationFrame(rotate);
    };
    const stop = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previousTime = null;
    };
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            if (entry?.isIntersecting) start();
            else stop();
          });

    if (observer && svgElement) observer.observe(svgElement);
    else start();
    return () => {
      observer?.disconnect();
      stop();
    };
  });

  function moveTooltip(event, marker) {
    if (!showTooltip) return;
    const bounds = event.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (!bounds) return;
    tooltip = {
      name: marker.name,
      detail:
        marker.description ??
        `${marker.latitude.toFixed(2)}, ${marker.longitude.toFixed(2)}`,
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };
  }

  function handlePointerDown(event) {
    if (!draggable) return;
    if (event.isPrimary === false || event.button !== 0) return;
    if (
      event.target instanceof Element &&
      event.target.closest('[data-globe-marker-interactive="true"]')
    ) {
      return;
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      rotation: rotationRef,
    };
    tooltip = null;
  }
  function applyPointerMove(pointerId, x, y) {
    const drag = dragRef;
    if (!drag || drag.pointerId !== pointerId) return;
    const deltaX = x - drag.x;
    const deltaY = y - drag.y;
    updateRotation(
      [
        drag.rotation[0] + deltaX * 0.3,
        Math.max(-90, Math.min(90, drag.rotation[1] - deltaY * 0.3)),
        drag.rotation[2],
      ],
      true,
    );
  }
  function handlePointerMove(event) {
    const drag = dragRef;
    if (!drag || drag.pointerId !== event.pointerId) return;
    pendingPointerMoveRef = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    if (pointerMoveFrameRef !== null) return;
    pointerMoveFrameRef = requestAnimationFrame(() => {
      pointerMoveFrameRef = null;
      const pending = pendingPointerMoveRef;
      pendingPointerMoveRef = null;
      if (pending) applyPointerMove(pending.pointerId, pending.x, pending.y);
    });
  }
  function finishPointerDrag(event) {
    if (dragRef?.pointerId !== event.pointerId) return;
    if (pointerMoveFrameRef !== null) {
      cancelAnimationFrame(pointerMoveFrameRef);
      pointerMoveFrameRef = null;
    }
    const pending = pendingPointerMoveRef;
    pendingPointerMoveRef = null;
    if (pending) applyPointerMove(pending.pointerId, pending.x, pending.y);
    dragRef = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  $effect(() => {
    return () => {
      if (pointerMoveFrameRef !== null) {
        cancelAnimationFrame(pointerMoveFrameRef);
      }
    };
  });

  function handleKeydown(event) {
    if (!draggable || event.target !== event.currentTarget) return;
    if (
      event.key !== 'ArrowLeft' &&
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowUp' &&
      event.key !== 'ArrowDown'
    ) {
      return;
    }
    event.preventDefault();
    const [longitude, latitude, roll] = rotationRef;
    const nextRotation =
      event.key === 'ArrowLeft'
        ? [longitude - 10, latitude, roll]
        : event.key === 'ArrowRight'
          ? [longitude + 10, latitude, roll]
          : event.key === 'ArrowUp'
            ? [longitude, Math.min(90, latitude + 10), roll]
            : event.key === 'ArrowDown'
              ? [longitude, Math.max(-90, latitude - 10), roll]
              : [longitude, latitude, roll];
    if (nextRotation[0] === longitude && nextRotation[1] === latitude) {
      return;
    }
    updateRotation(nextRotation, true);
  }

  function handleMarkerFocus(event, marker) {
    if (!showTooltip) return;
    const svgBounds = event.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (!svgBounds) return;
    const markerBounds = event.currentTarget.getBoundingClientRect();
    tooltip = {
      name: marker.name,
      detail:
        marker.description ??
        `${marker.latitude.toFixed(2)}, ${marker.longitude.toFixed(2)}`,
      x: markerBounds.left + markerBounds.width / 2 - svgBounds.left,
      y: markerBounds.top - svgBounds.top,
    };
  }

  function activateMarker(marker) {
    onMarkerClick?.(marker);
  }
</script>

<div
  class={cn('relative w-full overflow-hidden', className, klass)}
  style={height === undefined ? { aspectRatio: '1' } : { height }}
  onfocusin={() => {
    isFocusedRef = true;
  }}
  onfocusout={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      isFocusedRef = false;
    }
  }}
>
  {#if draggable}
    <span id={instructionsId} class="sr-only">
      Use the arrow keys to rotate the globe.
    </span>
  {/if}
  <!-- a11y: the SVG is the interactive globe surface (drag/keyboard rotation). -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <svg
    bind:this={svgElement}
    role="group"
    aria-label={ariaLabel}
    aria-describedby={draggable ? instructionsId : undefined}
    tabindex={draggable ? 0 : undefined}
    viewBox={`0 0 ${GLOBE_VIEWBOX_SIZE} ${GLOBE_VIEWBOX_SIZE}`}
    class={cn(
      'block size-full touch-none select-none',
      draggable && 'cursor-grab active:cursor-grabbing',
    )}
    onpointerdown={handlePointerDown}
    onpointermove={handlePointerMove}
    onpointerup={finishPointerDrag}
    onpointercancel={finishPointerDrag}
    onlostpointercapture={(event) => {
      if (dragRef?.pointerId === event.pointerId) {
        dragRef = null;
      }
    }}
    onkeydown={handleKeydown}
    onpointerleave={() => {
      if (!dragRef) tooltip = null;
    }}
  >
    <defs>
      <clipPath id={sphereClipId}>
        <path d={spherePath} />
      </clipPath>
    </defs>
    <path
      d={spherePath}
      fill={oceanColor}
      class="stroke-kumo-line"
      stroke-width="1.5"
    />
    {#if showGraticule}
      <path
        d={graticulePath}
        fill="none"
        class="stroke-kumo-line"
        stroke-width="0.75"
      />
    {/if}
    <path
      data-land-style="hatched"
      d={landHatchPath}
      fill="none"
      stroke={resolvedLandColor}
      stroke-width="1.25"
      stroke-linecap="round"
      stroke-linejoin="round"
      clip-path={`url(#${sphereClipId})`}
      class="pointer-events-none"
    ></path>
    <path
      data-globe-outline=""
      d={spherePath}
      fill="none"
      class="pointer-events-none stroke-kumo-line"
      stroke-width="2"
    ></path>
    {#each markers as marker, index (marker.name + '-' + index)}
      {@const position = projection([marker.longitude, marker.latitude])}
      {@const isVisible =
        center &&
        geoDistance(center, [marker.longitude, marker.latitude]) <= Math.PI / 2}
      {@const detail =
        marker.description ??
        `${marker.latitude.toFixed(2)}, ${marker.longitude.toFixed(2)}`}
      {@const isInteractive = onMarkerClick !== undefined}
      {#if position && isVisible}
        {@const distanceFromCenter = Math.hypot(
          position[0] - GLOBE_VIEWBOX_SIZE / 2,
          position[1] - GLOBE_VIEWBOX_SIZE / 2,
        )}
        {@const edgeOpacity = Math.max(
          0,
          Math.min(
            1,
            (GLOBE_RADIUS - distanceFromCenter) / MARKER_EDGE_FADE_DISTANCE,
          ),
        )}
        <circle
          cx={position[0]}
          cy={position[1]}
          r={Math.max(
            0,
            finiteNumber(marker.radius ?? safeMarkerRadius, safeMarkerRadius),
          )}
          fill={marker.color ?? resolvedMarkerColor}
          opacity={edgeOpacity}
          class="stroke-kumo-base transition-opacity outline-none"
          stroke-width="2"
          data-globe-marker=""
          data-globe-marker-interactive={isInteractive}
          role={isInteractive ? 'button' : undefined}
          aria-label={isInteractive ? `${marker.name}: ${detail}` : undefined}
          aria-hidden={isInteractive ? undefined : true}
          tabindex={isInteractive ? 0 : undefined}
          onpointerenter={(event) => moveTooltip(event, marker)}
          onpointermove={(event) => {
            if (!dragRef) moveTooltip(event, marker);
          }}
          onpointerleave={() => (tooltip = null)}
          onfocus={(event) => handleMarkerFocus(event, marker)}
          onblur={() => (tooltip = null)}
          onclick={isInteractive ? () => activateMarker(marker) : undefined}
          onkeydown={isInteractive ? (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            activateMarker(marker);
          } : undefined}
        ></circle>
      {/if}
    {/each}
  </svg>
  {#if onMarkerClick === undefined && markers.length > 0}
    <!--
      The list name used to be `${ariaLabel} locations` unconditionally. With the
      label this page passes — "Cloudflare availability locations" — that produced
      "Cloudflare availability locations locations", which is what a screen reader
      actually announces. Upstream has the same composition (GlobeMap.tsx:570), so
      it is a faithful port of an upstream wart, but it is still wrong output.

      Made idempotent: append " locations" only when the label does not already end
      with it. The default label ("Interactive globe map") still yields
      "Interactive globe map locations".
    -->
    <ul class="sr-only" aria-label={listLabel}>
      {#each markers as marker, index (marker.name + '-' + index)}
        <li>
          {marker.name}: {marker.description ??
            `${marker.latitude.toFixed(2)}, ${marker.longitude.toFixed(2)}`}
        </li>
      {/each}
    </ul>
  {/if}
  {#if tooltip}
    <div
      role="tooltip"
      class="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col gap-0.5 rounded-lg border border-kumo-line bg-kumo-base px-2 py-1.5 text-xs text-kumo-default shadow-lg"
      style="left: {tooltip.x}px; top: {tooltip.y - 8}px"
    >
      <strong>{tooltip.name}</strong>
      <span class="text-kumo-subtle">{tooltip.detail}</span>
    </div>
  {/if}
</div>
