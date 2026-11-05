// Compound (namespace) surface for the Link family, so both entry points
// expose the Svelte-idiomatic API used throughout the docs:
//
//   <Link href="/docs">Learn more</Link>
//   <Link href="https://example.com" target="_blank" rel="noopener noreferrer">
//     Visit Example <Link.ExternalIcon />
//   </Link>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (callable / renderable as `<Link …>`), with the parts attached as static
// members. Member access in markup (`<Link.ExternalIcon>`) resolves to those
// members at compile time.
import LinkRoot from './Link.svelte';
import LinkExternalIcon from './LinkExternalIcon.svelte';

const Link = Object.assign(LinkRoot, {
  ExternalIcon: LinkExternalIcon,
});

export default Link;
export { Link, LinkExternalIcon };
