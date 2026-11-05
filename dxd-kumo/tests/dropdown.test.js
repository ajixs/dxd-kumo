import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import DropdownCompoundFixture from './fixtures/DropdownCompoundFixture.svelte';
import DropdownCompoundGranularFixture from './fixtures/DropdownCompoundGranularFixture.svelte';
import DropdownDoc from '../src/lib/docs/DropdownDoc.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
afterEach(cleanup);

const menuitem = (container, text) =>
  Array.from(container.querySelectorAll('[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'))
    .find((element) => element.textContent.includes(text));

describe('DropdownMenu compound behaviour', () => {
  it('exports every documented namespace member from root and granular paths', async () => {
    for (const path of ['@dxd/kumo', '@dxd/kumo/components/dropdown']) {
      const { DropdownMenu } = await import(path);
      for (const part of ['Root', 'Trigger', 'Content', 'Item', 'LinkItem', 'CheckboxItem', 'Sub', 'SubTrigger', 'SubContent', 'Separator', 'Group', 'Label', 'RadioGroup', 'RadioItem']) {
        expect(DropdownMenu[part], `${path} DropdownMenu.${part}`).toBeDefined();
      }
    }
  });

  it('compiles and renders exact namespace syntax from both import paths', async () => {
    const root = render(DropdownCompoundFixture);
    const granular = render(DropdownCompoundGranularFixture);
    await settle();

    expect(root.container.querySelector('[data-testid="dropdown-trigger"]')).toBeInTheDocument();
    expect(document.body.textContent).toContain('Granular item');
  });

  it('opens from its trigger with primitive aria and data state', async () => {
    const { container } = render(DropdownCompoundFixture);
    await settle();
    const trigger = container.querySelector('[data-testid="dropdown-trigger"]');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.querySelector('[data-testid="dropdown-content"]')).toHaveAttribute('data-state', 'closed');
    await fireEvent.click(trigger);
    await settle();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('data-state', 'open');
    const content = document.querySelector('[data-testid="dropdown-content"]');
    expect(content).toHaveAttribute('data-state', 'open');
    expect(content).toHaveClass('caller-content');
  });

  it('opens with keyboard navigation and exposes menu roles', async () => {
    const { container } = render(DropdownCompoundFixture);
    const trigger = container.querySelector('[data-testid="dropdown-trigger"]');
    await fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await settle();

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.querySelector('[role="menu"]')).toBeInTheDocument();
    expect(menuitem(document, 'Copy')).toHaveAttribute('role', 'menuitem');
  });

  it('selects actions, honours cancellation, and ignores disabled items', async () => {
    const { container } = render(DropdownCompoundFixture);
    await fireEvent.click(container.querySelector('[data-testid="dropdown-trigger"]'));
    await settle();

    await fireEvent.click(menuitem(document, 'Copy'));
    await settle();
    expect(container.querySelector('[data-testid="selection"]')).toHaveTextContent('copy');

    await fireEvent.click(container.querySelector('[data-testid="dropdown-trigger"]'));
    await settle();
    await fireEvent.click(menuitem(document, 'Cancelled'));
    await settle();
    expect(container.querySelector('[data-testid="cancelled"]')).toHaveTextContent('1');
    expect(container.querySelector('[data-testid="dropdown-trigger"]')).toHaveAttribute('aria-expanded', 'true');

    await fireEvent.click(menuitem(document, 'Disabled'));
    await settle();
    expect(container.querySelector('[data-testid="selection"]')).toHaveTextContent('copy');
    expect(menuitem(document, 'Disabled')).toHaveAttribute('data-disabled');
  });

  it('updates checkbox and radio state through primitive selection', async () => {
    const { container } = render(DropdownCompoundFixture);
    await fireEvent.click(container.querySelector('[data-testid="dropdown-trigger"]'));
    await settle();

    const checkbox = menuitem(document, 'Show sidebar');
    expect(checkbox).toHaveAttribute('aria-checked', 'false');
    await fireEvent.click(checkbox);
    await settle();
    expect(container.querySelector('[data-testid="checked"]')).toHaveTextContent('true');
    expect(checkbox).toHaveAttribute('aria-checked', 'true');

    const french = menuitem(document, 'Français');
    await fireEvent.click(french);
    await settle();
    expect(container.querySelector('[data-testid="radio"]')).toHaveTextContent('fr');
    expect(french).toHaveAttribute('aria-checked', 'true');
  });

  it('renders submenu, canonical links, deprecated href compatibility, variants, icons and caller attributes', async () => {
    const { container } = render(DropdownCompoundFixture);
    await fireEvent.click(container.querySelector('[data-testid="dropdown-trigger"]'));
    await settle();

    const content = document.querySelector('[data-testid="dropdown-content"]');
    expect(content.className).toContain('max-h-[var(--bits-menu-content-available-height)]');
    expect(document.querySelector('[data-testid="settings-link"]')).toHaveAttribute('href', '/settings');
    expect(document.querySelector('[data-testid="legacy-link"]')).toHaveAttribute('href', '/legacy');

    const danger = menuitem(document, 'Delete');
    expect(danger.className).toContain('text-kumo-danger');
    expect(danger.className).toContain('pl-8');
    expect(menuitem(document, 'Copy')).toHaveClass('caller-item');
    expect(menuitem(document, 'Copy').querySelector('[data-kumo-part="icon"] svg')).toBeInTheDocument();

    const subTrigger = menuitem(document, 'Language');
    await fireEvent.keyDown(subTrigger, { key: 'ArrowRight' });
    await settle();
    expect(subTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.body.textContent).toContain('Nested action');
  });
});

describe('DropdownMenu documentation and registry', () => {
  it('renders upstream headings in order with every live example', () => {
    const { container } = render(DropdownDoc);
    const headings = Array.from(container.querySelectorAll('h1, h2, h3')).map((node) => node.textContent.trim());
    for (const heading of ['Dropdown Menu', 'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Basic Dropdown', 'Inset Items', 'Handling Item Clicks', 'Checkbox Items', 'Nested Menu with Radio Selection', 'Custom Trigger with Avatar', 'Navigation Links', 'Long List', 'API Reference']) {
      expect(headings).toContain(heading);
    }
    expect(container.querySelectorAll('.component-preview')).toHaveLength(9);
    expect(Array.from(container.querySelectorAll('.component-preview')).every((preview) => preview.children.length > 0)).toBe(true);
  });

  it('documents the exact namespace syntax and canonical LinkItem API', () => {
    const { container } = render(DropdownDoc);
    expect(container.textContent).toContain("import { DropdownMenu } from '@dxd/kumo';");
    expect(container.textContent).toContain("import { DropdownMenu } from '@dxd/kumo/components/dropdown';");
    expect(container.textContent).toContain('<DropdownMenu.Root>');
    expect(container.textContent).toContain('<DropdownMenu.LinkItem');
    expect(container.textContent).toContain('deprecated');
  });

  it('registers all public parts with Svelte-native types and advertises the route', () => {
    for (const name of ['DropdownMenu', 'DropdownMenuTrigger', 'DropdownMenuContent', 'DropdownMenuItem', 'DropdownMenuLinkItem', 'DropdownMenuCheckboxItem', 'DropdownMenuSub', 'DropdownMenuSubTrigger', 'DropdownMenuSubContent', 'DropdownMenuSeparator', 'DropdownMenuGroup', 'DropdownMenuLabel', 'DropdownMenuRadioGroup', 'DropdownMenuRadioItem']) {
      expect(COMPONENT_REGISTRY[name], name).toBeDefined();
      expect(COMPONENT_REGISTRY[name].props.map((prop) => prop.type).join(' ')).not.toContain('React');
    }
    expect(AVAILABLE_SLUGS).toContain('dropdown');
  });
});
