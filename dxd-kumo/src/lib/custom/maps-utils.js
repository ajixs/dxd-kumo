// Maps — 1:1 port of upstream packages/kumo/src/components/chart/Maps.tsx
// (shared helpers, module-level logic only; component parts live in
// BubbleMap.svelte / ChoroplethMap.svelte, re-exported from Maps.svelte).
import { geoMercator } from 'd3-geo';

// ===========================================================================
// Accessors — a key of `T`, or a function of the row.
// ===========================================================================

/** Resolve a `MapAccessor` against a data row. */
export function resolve(row, accessor) {
  return typeof accessor === 'function' ? accessor(row) : row[accessor];
}

/** Resolve a per-datum style value: a constant, or a function of the row. */
export function resolveStyle(row, style) {
  return typeof style === 'function' ? style(row) : style;
}

// ===========================================================================
// Projection
// ===========================================================================

/**
 * Mercator's latitude cutoff. It stretches toward ±90° to infinity, so we clamp
 * at ±85.0511° — otherwise Antarctica projects to an unbounded height and the
 * whole map shrinks to fit. Renders the poles as a flat edge, like web maps do.
 */
const MERCATOR_MAX_LAT = 85.0511;

/**
 * Default projection for all maps: latitude-clamped Mercator. A single shared
 * instance is fine - `project`/`unproject` are pure (no per-chart state).
 */
const mercatorProjection = geoMercator();
export const DEFAULT_PROJECTION = {
  project: (point) => {
    const lat = Math.max(
      -MERCATOR_MAX_LAT,
      Math.min(MERCATOR_MAX_LAT, point[1]),
    );
    return mercatorProjection([point[0], lat]) ?? [0, 0];
  },
  unproject: (point) =>
    mercatorProjection.invert?.(point) ?? [0, 0],
};

/**
 * Default displayed window as ECharts `boundingCoords`
 * (`[[west, north], [east, south]]`). Crops the empty Arctic and most of
 * Antarctica so the populated landmasses fill the container.
 */
export const DEFAULT_BOUNDING_COORDS = [
  [-180, 80],
  [180, -58],
];

/**
 * Resolve the effective projection: `undefined` → the Mercator default,
 * `null` → none (raw plotting), otherwise the caller's projection.
 */
export function resolveProjection(projection) {
  if (projection === null) return undefined;
  return projection ?? DEFAULT_PROJECTION;
}

/**
 * Aspect ratio (`width / height`) of the projected window, used to size the
 * container so the map fills it (ECharts contain-fits the map, so a mismatched
 * container letterboxes it).
 *
 * Measures width at the equator and height down the central meridian - exact
 * for cylindrical projections (Mercator/equirectangular/raw), close enough for
 * curved ones (at worst a small letterbox).
 */
export function projectedAspect(projection, [[west, north], [east, south]]) {
  const project = projection ? projection.project : (p) => p;
  const midLat = Math.min(north, Math.max(south, 0));
  const w = Math.abs(project([east, midLat])[0] - project([west, midLat])[0]);
  const h = Math.abs(project([0, north])[1] - project([0, south])[1]);
  return w > 0 && h > 0 ? w / h : 16 / 9;
}

/** Furthest `roam` zoom-in, as a multiple of the auto-fit scale. */
export const MAX_ZOOM_FACTOR = 8;

const geoJsonMapNames = new WeakMap();

function sanitizeMapName(name) {
  return name.replace(/[^a-zA-Z0-9_-]/g, '-');
}

function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = Math.imul(31, hash) + value.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

export function getMapName(geoJson, mapName) {
  if (mapName) return sanitizeMapName(mapName);

  const existing = geoJsonMapNames.get(geoJson);
  if (existing) return existing;

  const generated = `kumo-map-${hashString(JSON.stringify(geoJson))}`;
  geoJsonMapNames.set(geoJson, generated);
  return generated;
}

/** Build the `geo` coordinate-system config (land base for the bubbles). */
export function buildGeo(opts) {
  return {
    map: opts.mapName,
    nameProperty: 'name',
    roam: opts.roam,
    // Prevent zooming far out into empty space while still allowing users to
    // zoom back to the lesser of ECharts' base scale and the configured zoom.
    ...(opts.roam
      ? {
          scaleLimit: {
            min: Math.min(1, opts.zoom),
            max: opts.zoom * MAX_ZOOM_FACTOR,
          },
        }
      : {}),
    center: opts.center,
    zoom: opts.zoom,
    // Crop empty poles / Antarctica so land fills the container.
    boundingCoords: DEFAULT_BOUNDING_COORDS,
    ...(opts.projection ? { projection: opts.projection } : { aspectScale: 1 }),
    silent: true,
    itemStyle: {
      areaColor: opts.areaColor,
      borderColor: opts.areaColor,
      borderWidth: 0.5,
    },
    emphasis: { disabled: true },
  };
}
