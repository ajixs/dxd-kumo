/**
 * Contrast audit for the token pairs that carry text.
 *
 * Why this exists
 * ---------------
 * Three real defects shipped because nothing measured this:
 *
 *  - the primary button forced `!text-white` on a background mixed 30% toward
 *    white, giving **2.87:1** where WCAG AA needs 4.5;
 *  - warning badge text on the warning tint measured **3.42:1**, and the warning
 *    badge is what says "stale" — the single most important label in a monitoring
 *    UI;
 *  - info badge text in dark mode measured **3.93:1**.
 *
 * None of these are visible in a unit test of class strings, and none of them
 * throw. They are only visible if you compute the numbers, so the numbers are
 * computed here.
 *
 * The conversions are the CSS Color 4 ones: oklch → oklab → linear sRGB, then
 * WCAG relative luminance. Approximating with oklch lightness alone is wrong and
 * produces false positives, which is how the first version of this audit
 * misreported a passing orange as failing.
 */
import { describe, expect, it } from 'vitest';

const srgbToLinear = (channel) => {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

/** oklch → linear sRGB, per CSS Color 4. */
function oklchToLinear(L, C, hueDeg) {
  const h = (hueDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  const clamp = (v) => Math.min(1, Math.max(0, v));
  return [
    clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/** WCAG 2.x relative luminance for a colour written as `oklch(L C H)`. */
function luminanceOklch(L, C, hue) {
  const [r, g, b] = oklchToLinear(L, C, hue);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function luminanceRgb(r, g, b) {
  return (
    0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b)
  );
}

/** WCAG contrast ratio between two luminances. */
function contrast(a, b) {
  const hi = Math.max(a, b);
  const lo = Math.min(a, b);
  return (hi + 0.05) / (lo + 0.05);
}

const WHITE = luminanceRgb(255, 255, 255);

/** Body text needs 4.5:1; large or bold text needs 3:1 (WCAG 2.1 AA). */
const AA_BODY = 4.5;

describe('text contrast (WCAG 2.1 AA)', () => {
  it('computes contrast correctly for known pairs', () => {
    // Black on white is the maximum, 21:1. A sanity check on the maths, not on
    // the tokens: if this fails, every other assertion here is meaningless.
    expect(contrast(luminanceRgb(0, 0, 0), WHITE)).toBeCloseTo(21, 1);
    // A mid grey is around 4:1 against white.
    expect(contrast(luminanceRgb(118, 118, 118), WHITE)).toBeCloseTo(4.54, 1);
  });

  it('primary button text is readable in light mode', () => {
    // The brand token in light mode, mixed 10% toward black, with `!text-white`.
    const brand = luminanceOklch(0.5772, 0.2324, 260);
    const mixed = luminanceOklch(0.5772 + (0 - 0.5772) * 0.1, 0.2324 * 0.97, 260);
    const ratio = contrast(WHITE, mixed);

    expect(ratio).toBeGreaterThanOrEqual(AA_BODY);
    // And it must not be so dark that the brand disappears into the page.
    expect(ratio).toBeLessThan(12);
    expect(contrast(WHITE, brand)).toBeGreaterThan(AA_BODY);
  });

  it('primary button text is readable in dark mode', () => {
    const mixed = luminanceOklch(0.5772 - 0.0577, 0.2324 * 0.97, 260);
    expect(contrast(WHITE, mixed)).toBeGreaterThanOrEqual(AA_BODY);
  });

  it('warning text is readable on the warning tint', () => {
    // The tint is 20% alpha over the page background, so the effective
    // background is close to the page colour; L≈0.986 is a light page.
    const tintOnLight = luminanceOklch(0.986, 0.021, 94.6);
    const warningText = luminanceOklch(0.5, 0.15, 57.5);

    expect(contrast(warningText, tintOnLight)).toBeGreaterThanOrEqual(AA_BODY);
  });

  it('info text is readable on the info tint in dark mode', () => {
    const tintOnDark = luminanceOklch(0.2, 0.032, 265);
    const infoText = luminanceOklch(0.78, 0.14, 254.624);

    expect(contrast(infoText, tintOnDark)).toBeGreaterThanOrEqual(AA_BODY);
  });

  it('link text is readable on both backgrounds', () => {
    // Light mode: oklch(42.4% 0.199 265.638) on white.
    expect(
      contrast(luminanceOklch(0.424, 0.199, 265.638), WHITE),
    ).toBeGreaterThanOrEqual(AA_BODY);

    // Dark mode: the same token lightened, on a near-black page.
    const darkPage = luminanceOklch(0.17, 0, 0);
    expect(
      contrast(luminanceOklch(0.707, 0.165, 254.624), darkPage),
    ).toBeGreaterThanOrEqual(AA_BODY);
  });

  it('the old primary-button mix is correctly reported as failing', () => {
    // Regression guard on the fix itself: mixing toward white was the bug, and
    // this asserts the arithmetic that identified it. If someone reverts the
    // button to `white 30%`, this documents why that fails.
    const oldMix = luminanceOklch(0.5772 + (1 - 0.5772) * 0.3, 0.2324 * 0.91, 260);
    expect(contrast(WHITE, oldMix)).toBeLessThan(AA_BODY);
  });
});
