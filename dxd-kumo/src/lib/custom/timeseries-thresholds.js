// Port of kumo/src/components/chart/timeseries-thresholds.ts (pure functions).

/**
 * A horizontal threshold line rendered on the value axis.
 * @typedef {object} TimeseriesThreshold
 * @property {number} value Y-axis value where the threshold line is rendered.
 * @property {string} [label] Optional label shown on/near the threshold line.
 * @property {string} color Threshold line and label color.
 */

export function buildTimeseriesThresholdAnnotations(thresholds) {
  if (!thresholds?.length) return undefined;

  return {
    markLine: {
      symbol: "none",
      silent: true,
      animation: false,
      z: 9,
      lineStyle: {
        type: "dashed",
        width: 1,
      },
      blur: {
        lineStyle: { opacity: 1 },
        label: { opacity: 1 },
      },
      label: {
        show: true,
        position: "insideEndTop",
        formatter: (params) => params.name ?? "",
      },
      data: thresholds.map((threshold) => ({
        name: threshold.label,
        yAxis: threshold.value,
        lineStyle: {
          color: threshold.color,
          width: 1,
          type: "dashed",
        },
        blur: {
          lineStyle: { opacity: 1 },
          label: { opacity: 1 },
        },
        label: {
          show: Boolean(threshold.label),
          color: threshold.color,
        },
      })),
    },
  };
}

export function getThresholdValueExtent(thresholds) {
  if (!thresholds?.length) return undefined;

  const values = thresholds.map((threshold) => threshold.value);
  return {
    min: Math.min(...values),
    max: Math.max(...values),
  };
}
