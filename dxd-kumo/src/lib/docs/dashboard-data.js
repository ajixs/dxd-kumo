// Sample data for the edge operations dashboard pages (`/dashboard.html`,
// `/traffic.html`, `/deployments.html`). One source so the three views stay
// numerically consistent: the hourly series sums to the request metric, and
// the cache ratio is the volume-weighted average of the per-hour ratios.
//
// All values are simulated and labelled as sample data in the UI.

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// Diurnal traffic shape (share of the daily total per hour, low at night,
// afternoon peak) with deterministic wiggle so the chart looks like real
// traffic instead of a smooth curve.
const HOURLY_SHAPE = [
  0.0251, 0.0213, 0.0180, 0.0158, 0.0147, 0.0169, 0.0229, 0.0317,
  0.0404, 0.0481, 0.0541, 0.0579, 0.0612, 0.0645, 0.0677, 0.0694,
  0.0667, 0.0623, 0.0558, 0.0486, 0.0415, 0.0361, 0.0311, 0.0268,
];

const DAILY_TOTAL = 2481364;

export function buildHourlyRequests() {
  const random = mulberry32(hashString('edge-requests'));
  const weights = HOURLY_SHAPE.map((weight) => weight * (0.92 + random() * 0.16));
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight, hour) => {
    const total = Math.round((weight / weightSum) * DAILY_TOTAL);
    const cachedRatio = Math.min(0.972, Math.max(0.918, 0.946 + (random() * 2 - 1) * 0.028));
    return {
      hour,
      total,
      cachedRatio,
      cached: Math.round(total * cachedRatio),
      origin: total - Math.round(total * cachedRatio),
    };
  });
}

const hourlyRequests = buildHourlyRequests();
const totalRequests = hourlyRequests.reduce((sum, hour) => sum + hour.total, 0);
const cacheHitRatio =
  hourlyRequests.reduce((sum, hour) => sum + hour.cached, 0) / totalRequests;

function formatCompact(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
  return String(value);
}

export const TOTAL_REQUESTS = totalRequests;
export const TOTAL_REQUESTS_LABEL = formatCompact(totalRequests);
export const CACHE_HIT_RATIO_LABEL = `${(cacheHitRatio * 100).toFixed(1)}%`;
export const ORIGIN_SHARE_LABEL = `${(100 - cacheHitRatio * 100).toFixed(1)}%`;

export const OVERVIEW_METRICS = [
  { label: 'Requests', value: TOTAL_REQUESTS_LABEL, change: '+12.5%', trend: 'success' },
  { label: 'Error rate', value: '0.42%', change: '+0.4%', trend: 'error' },
  { label: 'P95 latency', value: '84 ms', change: '-8.2%', trend: 'success' },
];

export const TRAFFIC_METRICS = [
  { label: 'Requests', value: TOTAL_REQUESTS_LABEL, change: '+12.5%', trend: 'success' },
  { label: 'Cache hit ratio', value: CACHE_HIT_RATIO_LABEL, change: '+1.2%', trend: 'success' },
  { label: 'Origin requests', value: ORIGIN_SHARE_LABEL, change: '-1.2%', trend: 'success' },
];

export const DEPLOYMENT_METRICS = [
  { label: 'Success rate', value: '98.2%', change: '+0.6%', trend: 'success' },
  { label: 'Median build', value: '42 s', change: '-6 s', trend: 'success' },
  { label: 'Active projects', value: '12', change: '+1', trend: 'success' },
];

export const REGIONS = [
  { name: 'United States', value: 42 },
  { name: 'Europe', value: 28 },
  { name: 'Asia Pacific', value: 18 },
  { name: 'Other', value: 12 },
];

// Top five paths; the request counts sum to ~99% of the daily total, the
// remainder being long-tail paths.
export const TRAFFIC_PATHS = [
  { path: '/api/v1/events', requests: 1_124_302, cached: '96.2%', p95: '62 ms' },
  { path: '/assets/app.js', requests: 612_408, cached: '99.1%', p95: '18 ms' },
  { path: '/api/v1/session', requests: 384_156, cached: '0%', p95: '94 ms' },
  { path: '/', requests: 241_372, cached: '91.8%', p95: '36 ms' },
  { path: '/api/v1/search', requests: 132_908, cached: '12.4%', p95: '148 ms' },
];

export function formatPathRequests(value) {
  return formatCompact(value);
}

export const INITIAL_DEPLOYMENTS = [
  { project: 'edge-api', environment: 'Production', status: 'Live', statusVariant: 'success', commit: 'a19f3c2', time: '2 min ago' },
  { project: 'marketing-site', environment: 'Production', status: 'Live', statusVariant: 'success', commit: '7d51be0', time: '18 min ago' },
  { project: 'internal-tools', environment: 'Preview', status: 'Building', statusVariant: 'warning', commit: 'f2408ac', time: '34 min ago' },
  { project: 'image-worker', environment: 'Production', status: 'Failed', statusVariant: 'error', commit: 'c88d214', time: '1 hr ago' },
  { project: 'docs-site', environment: 'Preview', status: 'Live', statusVariant: 'success', commit: '5be92d1', time: '3 hr ago' },
  { project: 'checkout-api', environment: 'Production', status: 'Live', statusVariant: 'success', commit: 'e63b904', time: '5 hr ago' },
  { project: 'status-page', environment: 'Production', status: 'Live', statusVariant: 'success', commit: '1c7a2f9', time: '8 hr ago' },
];
