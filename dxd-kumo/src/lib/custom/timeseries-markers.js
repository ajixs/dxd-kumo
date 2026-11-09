// Port of kumo/src/components/chart/timeseries-markers.ts (pure functions).

/**
 * A single reference marker rendered as a vertical line on the time axis.
 * @typedef {object} TimeseriesMarker
 * @property {number} timestamp Unix timestamp in milliseconds.
 * @property {string} [label] Short label shown on/near the marker.
 * @property {string} [description] Optional longer tooltip/body text.
 * @property {string} [color] Optional marker color. Defaults to a neutral/subtle chart color.
 * @property {"solid"|"dashed"|"dotted"} [lineStyle] Optional line style. Defaults to dashed.
 */

/**
 * A group of markers clustered together by proximity on the time axis.
 * @typedef {object} TimeseriesMarkerCluster
 * @property {number} timestamp
 * @property {string} [label]
 * @property {string} [color]
 * @property {"solid"|"dashed"|"dotted"} [lineStyle]
 * @property {TimeseriesMarker[]} markers
 */

export function buildTimeseriesMarkerAnnotations(clusters, style) {
  if (clusters.length === 0) return undefined;

  const labelStyle = {
    backgroundColor: style.labelBackgroundColor,
    padding: [2, 4],
    borderRadius: 6,
    shadowBlur: 8,
    shadowColor: style.labelBackgroundColor,
  };

  return {
    markLine: {
      symbol: "none",
      silent: false,
      animation: false,
      z: 10,
      lineStyle: {
        type: "dashed",
        color: style.color,
        width: 1,
      },
      emphasis: {
        lineStyle: { width: 2 },
      },
      blur: {
        lineStyle: { opacity: 1 },
        label: { opacity: 1 },
      },
      label: {
        show: true,
        formatter: (params) => params.name ?? "",
        position: "insideEndTop",
        color: style.color,
        ...labelStyle,
      },
      data: clusters.map((cluster) => ({
        name: cluster.label,
        xAxis: cluster.timestamp,
        lineStyle: {
          type: cluster.lineStyle ?? "dashed",
          color: cluster.color ?? style.color,
          width: 1,
        },
        emphasis: {
          lineStyle: { width: 2 },
        },
        blur: {
          lineStyle: { opacity: 1 },
          label: { opacity: 1 },
        },
        label: {
          show: Boolean(cluster.label),
          color: cluster.color ?? style.color,
          ...labelStyle,
        },
        tooltip: { marker: cluster },
      })),
    },
  };
}

export function clusterTimeseriesMarkers(markers, interval) {
  if (!markers?.length) return [];

  const sorted = [...markers].sort((a, b) => a.timestamp - b.timestamp);
  const clusters = [];

  for (const marker of sorted) {
    const previous = clusters.at(-1);
    if (
      previous &&
      marker.timestamp - previous[previous.length - 1].timestamp <= interval
    ) {
      previous.push(marker);
    } else {
      clusters.push([marker]);
    }
  }

  return clusters.map((cluster) => {
    const first = cluster[0];
    return {
      timestamp: first.timestamp,
      label: cluster.length === 1 ? first.label : `${cluster.length} changes`,
      color: first.color,
      lineStyle: first.lineStyle,
      markers: cluster,
    };
  });
}

export function getApproximateMarkerClusterInterval(timestamps, tickCount) {
  // A loop rather than Math.max(...timestamps): spreading large datasets into
  // a call exceeds the engine's argument limit.
  let min = Infinity;
  let max = -Infinity;
  let count = 0;
  for (const timestamp of timestamps) {
    if (timestamp < min) min = timestamp;
    if (timestamp > max) max = timestamp;
    count++;
  }
  if (count < 2) return 0;
  return (max - min) / tickCount;
}

export function getTimeseriesMarkerFromEvent(params) {
  if (params.componentType !== "markLine") {
    return undefined;
  }
  return params.data?.tooltip?.marker;
}
