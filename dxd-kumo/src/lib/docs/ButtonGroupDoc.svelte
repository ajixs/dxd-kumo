<script>
  import Button from '../custom/Button.svelte';
  import ButtonGroup from '../custom/ButtonGroup.svelte';
  import DropdownMenu from '../custom/dropdown-compound.js';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { demoSnippet } from './button-group-snippets.js';

  const barrelCode = `import { ButtonGroup } from '@dxd/kumo';`;
  const granularCode = `import { ButtonGroup } from '@dxd/kumo/components/button-group';`;

  // Hero, Usage, and the Split button example all render — and copy — the
  // exact same DropdownMenu split-button composition (upstream parity).
  const heroCode = demoSnippet;
  const usageCode = demoSnippet;
  const splitCode = demoSnippet;

  const secondaryCode = `<script>
  import { Button, ButtonGroup, DropdownMenu, Icon } from '@dxd/kumo';
<\/script>

<ButtonGroup aria-label="Save">
  <Button variant="secondary">Save</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} variant="secondary" shape="square" aria-label="More save options">
          <Icon name="caret-down" size={18} />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="start" alignOffset={-55}>
      <DropdownMenu.Item>Save as draft</DropdownMenu.Item>
      <DropdownMenu.Item>Save and publish</DropdownMenu.Item>
      <DropdownMenu.Item>Save a copy…</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup>`;

  const sizesCode = `<script>
  import { Button, ButtonGroup, DropdownMenu, Icon } from '@dxd/kumo';
<\/script>

<div class="flex flex-wrap items-center gap-4">
  <ButtonGroup aria-label="Deploy">
    <Button size="sm" variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} size="sm" variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={14} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-55}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
  <ButtonGroup aria-label="Deploy">
    <Button variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={18} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-70}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
  <ButtonGroup aria-label="Deploy">
    <Button size="lg" variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} size="lg" variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={18} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-78}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
</div>`;
</script>

<h1>Button Group</h1>
<p>Joins a primary action and a dropdown trigger into a single split button.</p>

<ComponentExample code={heroCode} controlled={false}>
  <ButtonGroup aria-label="Deploy">
    <Button variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={18} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-69}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Deploy and tail logs</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
</ComponentExample>

<h2>When to use</h2>
<p>
  <code>ButtonGroup</code> joins a small set of tightly-coupled buttons into a single
  control — most commonly a <strong>split button</strong>: a primary action next to a
  dropdown trigger for related, secondary actions.
</p>
<p>
  <strong>Grouping multiple independent buttons or inputs?</strong> Use <a href="#toolbar">Toolbar</a>
  instead. A toolbar (for example a formatting bar or a page-level set of actions) needs
  roaming-focus keyboard semantics that <code>ButtonGroup</code> intentionally does not provide.
</p>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  <code>ButtonGroup</code> is a layout wrapper. Its children keep their own <code>variant</code>,
  <code>size</code>, and <code>shape</code> — the group only flattens the inner corners and
  overlaps borders so the buttons share a single seam. Give the group an <code>aria-label</code>
  describing the action, and give the dropdown trigger its own <code>aria-label</code>.
</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Split button</h3>
<p>A primary action joined with a dropdown trigger for secondary actions.</p>
<ComponentExample code={splitCode} controlled={false}>
  <ButtonGroup aria-label="Deploy">
    <Button variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={18} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-69}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Deploy and tail logs</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
</ComponentExample>

<h3>Secondary</h3>
<p>Split buttons work with any button variant.</p>
<ComponentExample code={secondaryCode} controlled={false}>
  <ButtonGroup aria-label="Save">
    <Button variant="secondary">Save</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} variant="secondary" shape="square" aria-label="More save options">
            <Icon name="caret-down" size={18} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-55}>
        <DropdownMenu.Item>Save as draft</DropdownMenu.Item>
        <DropdownMenu.Item>Save and publish</DropdownMenu.Item>
        <DropdownMenu.Item>Save a copy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
</ComponentExample>

<h3>Sizes</h3>
<p>Match the <code>size</code> on both buttons to keep the split button aligned.</p>
<ComponentExample code={sizesCode} controlled={false}>
  <div class="flex flex-wrap items-center gap-4">
    <ButtonGroup aria-label="Deploy">
      <Button size="sm" variant="primary">Deploy</Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet render(props)}
            <Button {...props} size="sm" variant="primary" shape="square" aria-label="More deploy options">
              <Icon name="caret-down" size={14} />
            </Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="start" alignOffset={-55}>
          <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
          <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </ButtonGroup>
    <ButtonGroup aria-label="Deploy">
      <Button variant="primary">Deploy</Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet render(props)}
            <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
              <Icon name="caret-down" size={18} />
            </Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="start" alignOffset={-70}>
          <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
          <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </ButtonGroup>
    <ButtonGroup aria-label="Deploy">
      <Button size="lg" variant="primary">Deploy</Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet render(props)}
            <Button {...props} size="lg" variant="primary" shape="square" aria-label="More deploy options">
              <Icon name="caret-down" size={18} />
            </Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="start" alignOffset={-78}>
          <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
          <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </ButtonGroup>
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="ButtonGroup" />
