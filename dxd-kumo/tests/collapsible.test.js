import { render, cleanup } from "@testing-library/svelte";
import { describe, expect, it, afterEach } from "vitest";
import CollapsibleFixture from "./fixtures/CollapsibleFixture.svelte";
import { COMPONENT_REGISTRY } from "../src/lib/docs/component-registry.js";

afterEach(cleanup);

const tick = () => new Promise((r) => setTimeout(r, 60));

describe("Collapsible disclosure behaviour", () => {
  it("starts closed and exposes collapsed disclosure semantics", () => {
    const { container } = render(CollapsibleFixture, {});

    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveAttribute("aria-controls");
    // A closed panel stays in the DOM but is hidden from layout and a11y.
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toHaveAttribute("data-state", "closed");
    expect(panel).toHaveAttribute("hidden");
  });

  it("opens on trigger click and reports state through aria", async () => {
    const { container } = render(CollapsibleFixture, {});
    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveAttribute("data-state", "open");
    expect(panel?.textContent).toContain("Panel content");
    // aria-controls must point at the rendered panel.
    expect(panel?.id).toBe(trigger.getAttribute("aria-controls"));
  });

  it("toggles with the keyboard from the trigger", async () => {
    const { container } = render(CollapsibleFixture, {});
    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    await tick();
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: " ", bubbles: true }),
    );
    await tick();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("renders the pre-styled trigger with a caret icon and exact default classes", () => {
    const { container } = render(CollapsibleFixture, {});
    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );

    expect(trigger?.textContent).toContain("Show details");
    expect(trigger?.querySelector("svg")).toBeInTheDocument();
    expect(trigger).toHaveClass("cursor-pointer");
    expect(trigger).toHaveClass("font-medium");
    expect(trigger).toHaveClass("text-kumo-default");
    expect(trigger).toHaveClass("select-none");
    expect(trigger).toHaveClass("bg-transparent");
    expect(trigger).toHaveClass("shadow-none");
    // Upstream rotates the caret on the panel-open marker.
    const caret = trigger?.querySelector("svg");
    expect(caret?.getAttribute("class")).toContain("rotate-180");
    expect(caret).toHaveClass("duration-100");
    expect(caret).toHaveClass("ease-out");
    // Upstream uses Phosphor's bold CaretDownIcon, not the regular glyph.
    expect(caret?.querySelector("path")?.getAttribute("d")).toBe(
      "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z",
    );
  });

  it("gives the default panel a left border accent", async () => {
    const { container } = render(CollapsibleFixture, { defaultOpen: true });
    await tick();

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel?.getAttribute("class")).toContain("duration-100");
    expect(panel?.getAttribute("class")).toContain("ease-out");
    expect(panel).toHaveClass("overflow-hidden");
    expect(panel?.className).toContain("transition-[height,opacity]");
    expect(panel?.querySelector(".border-l-2")).toBeInTheDocument();
    expect(panel?.querySelector(".border-kumo-fill")).toBeInTheDocument();
  });

  it("honours defaultOpen for the uncontrolled case", async () => {
    const { container } = render(CollapsibleFixture, { defaultOpen: true });
    await tick();

    expect(
      container.querySelector('[data-kumo-part="default-trigger"]'),
    ).toHaveAttribute("aria-expanded", "true");
  });

  it("stays in sync when the parent owns the open state", async () => {
    const { container, rerender } = render(CollapsibleFixture, { open: false });
    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await rerender({ open: true });
    await tick();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("does not open while disabled", async () => {
    const { container } = render(CollapsibleFixture, { disabled: true });
    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveAttribute("data-disabled");
  });

  it("keeps the panel mounted when keepMounted is set", () => {
    const { container } = render(CollapsibleFixture, { keepMounted: true });

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveAttribute("data-state", "closed");
    // Mounted does not mean visible: bits-ui leaves `hidden` undefined when
    // forceMount is on, so the panel used to stay at full height after
    // collapsing. It is hidden now, and stays in the DOM.
    expect(panel).toHaveAttribute("hidden");
    expect(panel).toHaveAttribute("aria-hidden", "true");
    expect(panel).toHaveAttribute("inert");
    // Mounted panels collapse through the same height/opacity transition as the nav.
    expect(panel.className).toContain("transition-[height,opacity]");
  });

  it("preserves input value across collapse when keepMounted is set", async () => {
    const { container } = render(CollapsibleFixture, {
      mode: "input",
      keepMounted: true,
      open: true,
    });
    await tick();

    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );
    const input = container.querySelector('[data-testid="panel-input"]');
    input.value = "preserved";

    trigger.click();
    await tick();
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    trigger.click();
    await tick();
    const input2 = container.querySelector('[data-testid="panel-input"]');
    expect(input2.value).toBe("preserved");
  });
});

describe("Collapsible custom trigger (render snippet)", () => {
  it("renders caller markup while keeping disclosure semantics", async () => {
    const { container } = render(CollapsibleFixture, { mode: "render" });
    const trigger = container.querySelector('[data-testid="custom-trigger"]');

    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveAttribute("type", "button");
    expect(trigger.getAttribute("data-kumo-part")).toBe("trigger");

    trigger.click();
    await tick();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });
});

describe("Collapsible raw parts", () => {
  it("renders the unstyled trigger and panel through the same semantics", async () => {
    const { container } = render(CollapsibleFixture, { mode: "raw" });

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    trigger.click();
    await tick();

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(
      container.querySelector('[data-kumo-part="panel"]')?.textContent,
    ).toContain("Raw panel content");
    const panel = container.querySelector('[data-kumo-part="panel"]');
    // Upstream's raw Panel is intentionally unstyled; animation/overflow
    // belongs only to DefaultPanel.
    expect(panel).not.toHaveClass("overflow-hidden");
    expect(panel?.className).not.toContain("--bits-collapsible-content-height");
  });
});

describe("Collapsible rest-attribute precedence", () => {
  it("does not let caller rest attributes clobber primitive aria/data state", () => {
    const { container } = render(CollapsibleFixture, { mode: "raw" });

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    // No caller attribute may blank out the primitive accessibility contract.
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.getAttribute("data-state")).toBe("closed");
    expect(trigger.getAttribute("type")).toBe("button");
    const panel = container.querySelector('[data-kumo-part="panel"]');
    expect(panel.getAttribute("data-state")).toBe("closed");
  });

  it("keeps primitive semantics when the caller passes conflicting attributes", async () => {
    const { container } = render(CollapsibleFixture, { mode: "conflict" });

    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    // Caller values are passed through rest, but the primitive contract wins.
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.getAttribute("data-state")).toBe("closed");
    expect(trigger.getAttribute("type")).toBe("button");

    const panel = container.querySelector('[data-kumo-part="panel"]');
    expect(panel.getAttribute("data-state")).toBe("closed");
    expect(panel).toHaveAttribute("hidden");

    // Benign caller attributes are still forwarded.
    expect(trigger.getAttribute("data-caller")).toBe("yes");
    expect(panel.getAttribute("data-caller")).toBe("yes");

    // And the disclosure still toggles through the primitive handler.
    trigger.click();
    await tick();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});

describe("Collapsible Svelte-native surface", () => {
  it("documents class/Snippet props instead of React naming", () => {
    for (const name of [
      "Collapsible",
      "CollapsibleTrigger",
      "CollapsiblePanel",
      "CollapsibleDefaultTrigger",
      "CollapsibleDefaultPanel",
    ]) {
      const entry = COMPONENT_REGISTRY[name];
      expect(entry, `missing registry entry for ${name}`).toBeDefined();
      const propNames = entry.props.map((p) => p.name);
      const types = entry.props.map((p) => p.type).join(" ");
      expect(types, `${name} still documents ReactNode`).not.toContain(
        "ReactNode",
      );
      expect(propNames, `${name} still documents className`).not.toContain(
        "className",
      );
      expect(propNames, `${name} missing class prop`).toContain("class");
    }
  });

  it("documents keepMounted on the panel parts and render on the trigger", () => {
    expect(
      COMPONENT_REGISTRY.CollapsiblePanel.props.map((p) => p.name),
    ).toContain("keepMounted");
    expect(
      COMPONENT_REGISTRY.CollapsibleDefaultPanel.props.map((p) => p.name),
    ).toContain("keepMounted");
    expect(
      COMPONENT_REGISTRY.CollapsibleTrigger.props.map((p) => p.name),
    ).toContain("render");
  });

  it("exports every part from the granular entry point, including the Panel alias", async () => {
    const mod = await import("@dxd/kumo/components/collapsible");

    for (const name of [
      "Collapsible",
      "CollapsibleTrigger",
      "CollapsiblePanel",
      "CollapsibleContent",
      "CollapsibleDefaultTrigger",
      "CollapsibleDefaultPanel",
    ]) {
      expect(mod[name], `${name} not exported`).toBeDefined();
    }
    expect(mod.KUMO_COLLAPSIBLE_VARIANTS).toBeDefined();
    expect(mod.KUMO_COLLAPSIBLE_DEFAULT_VARIANTS).toBeDefined();
  });
});
