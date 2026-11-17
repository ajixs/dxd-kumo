<script>
  import Snippet from './Snippet.svelte';

  const setupCode = `pnpm install
pnpm build`;
  const cloneCode = `git clone https://github.com/cloudflare/kumo.git
git switch -c <branch-name>
git push -u origin <branch-name>`;
  const scaffoldCode = `pnpm --filter @cloudflare/kumo new:component`;
  const devLoopCode = `# Terminal 1: watch Kumo package output
pnpm --filter @cloudflare/kumo dev

# Terminal 2: docs site
pnpm dev`;
  const validationCode = `pnpm lint
pnpm typecheck
pnpm --filter @cloudflare/kumo test`;
  const buildCode = `pnpm --filter @cloudflare/kumo build`;
  const optionalCode = `pnpm format
pnpm --filter @cloudflare/kumo test:run`;
  const changesetCode = `pnpm changeset`;
</script>

<h1>Contributing</h1>
<p>
  Learn how to contribute to Kumo, from setup and workflows to PR and release
  guidelines. Everything you need for setup, development, quality checks, and PR
  process is documented here.
</p>

<!--
  THE NOTE BELOW IS THE POINT OF THIS PAGE IN THIS PACKAGE.

  Every command on this page belongs to the upstream monorepo
  (cloudflare/kumo: pnpm workspaces, packages/kumo, packages/kumo-docs-astro,
  changesets, pkg.pr.new). None of it exists here. Measured against this repo:
  `pnpm lint`, `pnpm typecheck`, `pnpm format`, `pnpm changeset`,
  `pnpm --filter @cloudflare/kumo test` and `pnpm --filter @cloudflare/kumo
  new:component` are all absent from package.json, there is no pnpm-workspace.yaml,
  and the package is named @dxd/kumo with packageManager npm.

  The prose is kept verbatim for parity, and this table maps each upstream command
  to the one that actually works here. A contributor following the page blindly
  would otherwise run six commands that fail and one scaffolder that does not exist.
-->
<div class="my-6 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> this page describes
  contributing to the upstream monorepo (<code>cloudflare/kumo</code>, pnpm workspaces,
  changesets). This package is a single-repo Svelte port named <code>@dxd/kumo</code> that
  uses <strong>npm</strong>, not pnpm. Here is the mapping:
  <table class="mt-3 w-full text-xs">
    <thead>
      <tr class="border-b border-kumo-hairline">
        <th class="py-1.5 pr-3 text-left font-semibold">On this page</th>
        <th class="py-1.5 text-left font-semibold">Actually works here</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-b border-kumo-hairline/50">
        <td class="py-1.5 pr-3"><code>pnpm install</code> + <code>pnpm build</code></td>
        <td class="py-1.5"><code>npm install</code> + <code>npm run build</code></td>
      </tr>
      <tr class="border-b border-kumo-hairline/50">
        <td class="py-1.5 pr-3"><code>pnpm --filter @cloudflare/kumo dev</code> + <code>pnpm dev</code></td>
        <td class="py-1.5">Satu proses saja: <code>npm run dev</code></td>
      </tr>
      <tr class="border-b border-kumo-hairline/50">
        <td class="py-1.5 pr-3"><code>pnpm --filter @cloudflare/kumo new:component</code></td>
        <td class="py-1.5">Tidak ada scaffolder. Buat file manual (lihat di bawah)</td>
      </tr>
      <tr class="border-b border-kumo-hairline/50">
        <td class="py-1.5 pr-3"><code>pnpm lint</code> / <code>pnpm typecheck</code> / <code>pnpm format</code></td>
        <td class="py-1.5">Tidak ada. Tidak ada ESLint, tsc, atau Prettier di repo ini</td>
      </tr>
      <tr class="border-b border-kumo-hairline/50">
        <td class="py-1.5 pr-3"><code>pnpm --filter @cloudflare/kumo test</code></td>
        <td class="py-1.5"><code>npx vitest run</code></td>
      </tr>
      <tr class="border-b border-kumo-hairline/50">
        <td class="py-1.5 pr-3"><code>pnpm changeset</code></td>
        <td class="py-1.5">Tidak ada changesets. Versi dipegang manual</td>
      </tr>
      <tr>
        <td class="py-1.5 pr-3">PR preview via <code>pkg.pr.new</code></td>
        <td class="py-1.5">Tidak ada. Tidak ada CI preview di repo ini</td>
      </tr>
    </tbody>
  </table>
  <p class="mt-3">
    <strong class="text-kumo-default">Checklist yang benar-benar harus lulus sebelum PR:</strong>
  </p>
  <pre class="mt-2 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>npx vitest run          # seluruh suite
npm run build           # build paket + style
npm run check:tokens    # gagal kalau daftar token basi
npm run check:styles    # gagal kalau bundle style basi
npm run test:layout     # browser nyata: overflow + error runtime</code></pre>
  <p class="mt-2">
    Struktur direktori juga berbeda: di sini komponen ada di
    <code>src/lib/custom/</code>, halaman dokumen di <code>src/lib/docs/</code>, dan test di
    <code>tests/</code>. Tidak ada <code>packages/kumo/src/components/</code>.
  </p>
</div>

<h2>Before You Start</h2>
<p>For non-trivial changes, start with alignment before coding:</p>
<ul>
  <li>Comment on an existing issue or open one first.</li>
  <li>Confirm scope, API direction, and migration impact.</li>
  <li>For small fixes/docs tweaks, you can go straight to a PR.</li>
</ul>

<hr />

<h2>1. Get Set Up Once</h2>
<p>From repo root:</p>
<Snippet code={setupCode} lang="bash" />
<p>Requirements:</p>
<ul>
  <li>Node <code>^24.12.0</code></li>
  <li>pnpm <code>&gt;=10.26.0</code></li>
</ul>
<p>Recommended local setup:</p>
<ul>
  <li>Use a Node version manager (<code>nvm</code>, <code>fnm</code>, etc.).</li>
  <li>Use VS Code and select the workspace TypeScript version.</li>
  <li>If dependencies changed after rebase, run <code>pnpm install</code> again.</li>
</ul>

<h3>Repository Access and Branching</h3>
<p>
  Internal contributors normally clone and push directly to
  <code>cloudflare/kumo</code>:
</p>
<Snippet code={cloneCode} lang="bash" />
<p>
  If you do not have write access, contact your manager or Kumo maintainers.
</p>

<hr />

<h2>2. Pick the Right Contribution Type</h2>
<p>Use this to decide where your change belongs:</p>
<ul>
  <li><strong>Component</strong>: reusable UI primitive in <code>packages/kumo/src/components/</code></li>
  <li><strong>Block</strong>: installable composition pattern in <code>packages/kumo/src/blocks/</code></li>
  <li><strong>Docs only</strong>: docs/demo/navigation updates in <code>packages/kumo-docs-astro/</code></li>
</ul>
<p>
  When adding a new <strong>component</strong>, scaffold it (do not create files
  manually):
</p>
<Snippet code={scaffoldCode} lang="bash" />

<!--
  The instruction above is the single most misleading line on this page for a
  reader of THIS package: there is no `new:component` script here, so "do not
  create files manually" leaves them with no way to proceed. Measured: package.json
  has no `new:component` script and scripts/ has no scaffolder.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> there is no scaffolder
  here, so a new component <em>is</em> created by hand. Five files, all named after the
  component:
  <pre class="mt-2 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>src/lib/custom/Name.svelte          # komponennya
src/lib/custom/name-variants.js     # peta varian + kelas
src/lib/components/name.js          # entry granular
src/lib/docs/NameDoc.svelte         # halaman dokumen
tests/name.test.js                  # test</code></pre>
  Lalu daftarkan di tiga tempat: <code>src/lib/custom/index.js</code> (barrel),
  <code>src/lib/docs/component-registry.js</code> (kalau tidak, PropsTable merender kotak
  kosong tanpa error), dan <code>PAGES</code> di <code>src/App.svelte</code>. Konvensi
  lengkapnya ada di <code>src/lib/custom/AGENTS.md</code>.
</div>

<hr />

<h2>3. Start the Dev Loop</h2>
<p>Run these in separate terminals:</p>
<Snippet code={devLoopCode} lang="bash" />
<p>
  This gives you a fast loop while verifying your change in the actual docs
  environment.
</p>

<hr />

<h2>4. Implement the Change</h2>
<p>Typical internal change flow:</p>
<ol>
  <li>Build the feature in <code>packages/kumo/src/...</code>.</li>
  <li>Add or update demos in <code>packages/kumo-docs-astro/src/components/demos/</code>.</li>
  <li>Add/update tests in <code>packages/kumo</code>.</li>
  <li>Add or update docs pages in <code>packages/kumo-docs-astro/src/pages/</code>.</li>
</ol>
<p>If your demos should appear in registry metadata, keep demo naming exact:</p>
<ul>
  <li>File: <code>{'{Component}Demo.tsx'}</code></li>
  <li>Export names must end with <code>Demo</code></li>
</ul>
<p>Implementation expectations:</p>
<ul>
  <li>Preserve accessibility semantics and keyboard behavior.</li>
  <li>Keep APIs focused and avoid one-off abstractions.</li>
  <li>Follow existing Kumo patterns for variants, props, and structure.</li>
</ul>

<hr />

<h2>5. Run Validation Before PR</h2>
<p>Run these from repo root before opening or updating your PR:</p>
<Snippet code={validationCode} lang="bash" />
<p>If you changed exports/build behavior, also run:</p>
<Snippet code={buildCode} lang="bash" />
<p>Optional (when relevant):</p>
<Snippet code={optionalCode} lang="bash" />
<p>
  Windsurf and hooks catch additional issues, but you should still run checks
  locally before requesting review.
</p>

<hr />

<h2>6. Handle Changesets Correctly</h2>
<p>
  If your change touches <code>packages/kumo/</code> and should ship, add a
  changeset:
</p>
<Snippet code={changesetCode} lang="bash" />
<p>Changeset guidance:</p>
<ul>
  <li>Use <code>patch</code> for bug fixes and low-risk improvements.</li>
  <li>Use <code>minor</code> for new backward-compatible features.</li>
  <li>Use <code>major</code> only for breaking changes.</li>
  <li>Keep the summary focused on user-visible impact.</li>
</ul>
<p>
  If your change is docs-only or non-releasable package work, a changeset is
  usually not required.
</p>

<hr />

<h2>7. Open and Maintain the PR</h2>
<ul>
  <li>Branch from <code>main</code> and push to <code>origin</code>.</li>
  <li>
    Use PR title format: <code>[package] short description</code> (example:
    <code>[kumo] add meter warning variant</code>).
  </li>
  <li>Fill in the PR template with testing details and impact.</li>
  <li>
    After review starts, prefer follow-up commits over force-pushing rewritten
    history.
  </li>
</ul>
<p>Git hygiene expectations:</p>
<ul>
  <li>Keep commit history readable before first review.</li>
  <li>After reviews begin, avoid rewriting already-reviewed commits.</li>
  <li>Add follow-up commits for feedback (<code>fixup</code> commits are fine).</li>
</ul>
<p>PR review is required before merge.</p>

<hr />

<h2>PR Previews and Tests</h2>
<ul>
  <li>PRs publish prerelease artifacts via <code>pkg.pr.new</code> links in CI comments.</li>
  <li>Every PR should include tests for behavior changes.</li>
  <li>Most Kumo tests are Vitest-based and live under <code>packages/kumo</code>.</li>
</ul>

<hr />

<h2>Release Process (How Your Change Ships)</h2>
<ul>
  <li>Releases are managed through Changesets.</li>
  <li>Merged changesets on <code>main</code> feed the automated versioning/publish flow.</li>
  <li>If you need an urgent out-of-cadence release, contact maintainers.</li>
</ul>

<hr />

<h2>Practical Guidelines</h2>
<ul>
  <li>Use semantic Kumo tokens and avoid raw Tailwind color classes.</li>
  <li>Compose class names with <code>cn(...)</code>.</li>
  <li>Prefer extending existing patterns over introducing one-off API designs.</li>
  <li>Include tests for behavior changes, not just rendering snapshots.</li>
</ul>
<p>Common pitfalls to avoid:</p>
<ul>
  <li>Do not scaffold components manually; use <code>new:component</code>.</li>
  <li>Do not rely on raw Tailwind color classes (<code>bg-blue-500</code>, etc.).</li>
  <li>Do not skip changesets for releasable <code>packages/kumo</code> changes.</li>
</ul>

<hr />

<h2>Related Docs</h2>
<p>
  Follow the
  <a href="https://github.com/cloudflare/kumo/blob/main/.changeset/README.md">
    changeset guide
  </a>
  to document releasable library changes and see the
  <a href="https://github.com/cloudflare/kumo/blob/main/packages/kumo/AGENTS.md">
    AGENTS.md
  </a>
  for conventions and patterns.
</p>
