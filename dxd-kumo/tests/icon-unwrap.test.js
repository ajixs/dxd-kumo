import { describe, it, expect } from 'vitest';
import { mount, unmount, createRawSnippet } from 'svelte';
import Button from '../src/lib/custom/Button.svelte';
import Badge from '../src/lib/custom/Badge.svelte';
import DropdownMenuIcon from '../src/lib/custom/DropdownMenuIcon.svelte';
import Comp from './fixtures/IconProbe.svelte';

function render(Comp_, props) {
  const target = document.createElement('div');
  document.body.appendChild(target);
  const inst = mount(Comp_, { target, props });
  return { target, destroy: () => unmount(inst) };
}

describe('icon unwrap parity', () => {
  it('Button renders a component icon', () => {
    const { target, destroy } = render(Button, { icon: Comp });
    expect(target.querySelector('svg[data-probe]')).not.toBeNull();
    destroy();
  });

  it('Button renders a snippet icon', () => {
    const snippet = createRawSnippet(() => ({ render: () => '<svg data-snippet></svg>' }));
    const { target, destroy } = render(Button, { icon: snippet });
    expect(target.querySelector('svg[data-snippet]')).not.toBeNull();
    destroy();
  });

  it('Badge renders a component icon', () => {
    const { target, destroy } = render(Badge, { icon: Comp });
    expect(target.querySelector('svg[data-probe]')).not.toBeNull();
    destroy();
  });

  it('DropdownMenuIcon renders a component icon', () => {
    const { target, destroy } = render(DropdownMenuIcon, { icon: Comp });
    expect(target.querySelector('svg[data-probe]')).not.toBeNull();
    destroy();
  });

  it('DropdownMenuIcon keeps string icon names', () => {
    const { target, destroy } = render(DropdownMenuIcon, { icon: 'copy' });
    expect(target.querySelector('[data-kumo-part="icon"] svg')).not.toBeNull();
    destroy();
  });
});
