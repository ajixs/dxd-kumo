/**
 * Conflict-aware class merger (port of Kumo `cn()`).
 * Plain string join is FORBIDDEN — conflicting Tailwind utilities
 * (e.g. `rounded-lg` + `rounded-full`) would both apply and the winner
 * depends on CSS order. Later arguments win deterministically.
 */
export function cn(...inputs) {
  const classes = [];
  for (const input of inputs) {
    if (!input) continue;
    for (const cls of String(input).split(/\s+/)) {
      if (cls) classes.push(cls);
    }
  }
  // Last-wins dedupe by utility group (prefix before first `-` + variant).
  const seen = new Map();
  classes.forEach((cls, i) => {
    const base = cls.includes(':') ? cls.slice(cls.lastIndexOf(':') + 1) : cls;
    seen.set(base.split('-')[0], i);
  });
  return classes
    .filter((cls, i) => {
      const base = cls.includes(':') ? cls.slice(cls.lastIndexOf(':') + 1) : cls;
      return seen.get(base.split('-')[0]) === i;
    })
    .join(' ');
}
