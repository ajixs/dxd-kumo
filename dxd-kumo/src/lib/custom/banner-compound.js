// Compound (namespace) surface for the Banner family:
//
//   <Banner title="Update available" description="..." />
//   <Banner.Action variant="ghost" icon={xIcon} aria-label="Dismiss" />
//
// `Object.assign` onto the root component is the compiler-safe way to build a
// member namespace in Svelte 5 — the same object stays renderable, with the
// parts attached as static members.
import BannerRoot from './Banner.svelte';
import BannerAction from './BannerAction.svelte';

const Banner = Object.assign(BannerRoot, {
  Action: BannerAction,
});

export default Banner;
export { BannerRoot, BannerAction };
