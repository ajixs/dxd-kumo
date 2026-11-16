import { render, cleanup } from "@testing-library/svelte";
import { describe, expect, it, afterEach } from "vitest";
import CollapsibleDoc from "../src/lib/docs/CollapsibleDoc.svelte";
import CodeDoc from "../src/lib/docs/CodeDoc.svelte";
import CloudflareLogoDoc from "../src/lib/docs/CloudflareLogoDoc.svelte";
import SurfaceDoc from "../src/lib/docs/SurfaceDoc.svelte";

afterEach(cleanup);

// Each M1c doc page must ship rendered previews, not code-only sections.
const pages = [
  ["Collapsible", CollapsibleDoc, 5],
  ["Code", CodeDoc, 4],
  ["Cloudflare logo", CloudflareLogoDoc, 7],
  ["Surface", SurfaceDoc, 2],
];

describe.each(pages)("%s doc page", (name, Doc, minPreviews) => {
  it("renders a heading and live preview boxes", () => {
    const { container } = render(Doc);

    expect(container.querySelector("h1")?.textContent).toContain(name);

    const previews = container.querySelectorAll(".component-preview");
    expect(previews.length).toBeGreaterThanOrEqual(minPreviews);

    // A preview must contain real markup, not just an empty shell.
    const filled = Array.from(previews).filter(
      (box) => box.children.length > 0,
    );
    expect(filled.length).toBe(previews.length);
  });

  it("lists Installation with both import paths", () => {
    const { container } = render(Doc);
    const headings = Array.from(container.querySelectorAll("h2, h3")).map((h) =>
      h.textContent.trim(),
    );

    expect(headings).toContain("Installation");
    expect(headings).toContain("Barrel");
    expect(headings).toContain("Granular");
    expect(headings).toContain("API Reference");
    expect(container.textContent).toContain("@dxd/kumo");
    expect(container.textContent).toContain("@dxd/kumo/components/");
  });
});

describe("Collapsible doc interactivity", () => {
  it("opens and closes a panel through its trigger", async () => {
    const { container } = render(CollapsibleDoc);

    const trigger = container.querySelector(
      '[data-kumo-part="default-trigger"]',
    );
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(trigger).toBeInTheDocument();
    expect(panel).toBeInTheDocument();

    // The hero demo mirrors upstream and starts expanded, so assert the toggle
    // flips state rather than pinning a fixed initial value.
    const initial = trigger.getAttribute("aria-expanded");
    trigger.click();
    await new Promise((r) => setTimeout(r, 50));
    expect(trigger.getAttribute("aria-expanded")).toBe(
      initial === "true" ? "false" : "true",
    );
  });

  it("mirrors the upstream section order", () => {
    const { container } = render(CollapsibleDoc);
    const headings = Array.from(container.querySelectorAll("h2, h3")).map((h) =>
      h.textContent.trim(),
    );

    const expected = [
      "Installation",
      "Barrel",
      "Granular",
      "Usage",
      "With Default Styling",
      "Custom Trigger",
      "Examples",
      "Basic",
      "Multiple Items",
      "Custom Trigger",
      "Keep Mounted",
      "Form Content",
      "Accordion Pattern",
      "Sub-components",
      "API Reference",
    ];
    let cursor = -1;
    for (const label of expected) {
      const index = headings.indexOf(label, cursor + 1);
      expect(
        index,
        `heading "${label}" missing or out of order (${headings.join(" | ")})`,
      ).toBeGreaterThan(cursor);
      cursor = index;
    }
  });

  it("matches the upstream full-width demo layout and body typography", () => {
    const { container } = render(CollapsibleDoc);
    const roots = Array.from(
      container.querySelectorAll(
        '[data-kumo-component="Collapsible"]:not([data-kumo-part])',
      ),
    );

    expect(roots.length).toBeGreaterThanOrEqual(8);
    for (const root of roots) expect(root).toHaveClass("w-full");

    const panels = container.querySelectorAll('[data-kumo-part="default-panel"]');
    for (const panel of panels) {
      // A closed panel must be hidden, not merely aria-hidden. This assertion
      // used to demand the opposite and was locking in a real bug: keepMounted
      // panels stayed fully visible after collapsing.
      if (panel.getAttribute("data-state") === "closed") {
        expect(panel).toHaveAttribute("hidden");
        expect(panel).toHaveAttribute("aria-hidden", "true");
        expect(panel).toHaveAttribute("inert");
      } else {
        expect(panel).not.toHaveAttribute("hidden");
      }
      expect(panel?.getAttribute("class")).toContain("duration-100");
      expect(panel?.getAttribute("class")).toContain("ease-out");
    }
    const customPanel = container.querySelector('[data-kumo-part="panel"]');
    expect(customPanel?.getAttribute("class")).toContain("duration-100");
    expect(customPanel?.getAttribute("class")).toContain("ease-out");
    if (customPanel.getAttribute("data-state") === "closed") {
      expect(customPanel).toHaveAttribute("hidden");
      expect(customPanel).toHaveAttribute("aria-hidden", "true");
      expect(customPanel).toHaveAttribute("inert");
    } else {
      expect(customPanel).not.toHaveAttribute("hidden");
    }

    const textBlocks = container.querySelectorAll(
      '[data-kumo-part="default-panel"] .text-kumo-default',
    );
    expect(textBlocks.length).toBeGreaterThanOrEqual(panels.length - 1);
  });

  it("ships live examples for multiple items, custom trigger, keep mounted, and forms", () => {
    const { container } = render(CollapsibleDoc);

    // Multiple Items -> several independent disclosure triggers.
    expect(
      container.querySelectorAll('[data-kumo-part="default-trigger"]').length,
    ).toBeGreaterThanOrEqual(8);
    // Two live panels in the Multiple Items + Accordion examples stay mounted.
    expect(
      container.querySelectorAll('[data-kumo-part="default-panel"]').length,
    ).toBeGreaterThanOrEqual(8);
    // Custom trigger demo renders caller markup that keeps the trigger contract.
    const customTrigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(customTrigger).toBeInTheDocument();
    expect(customTrigger).toHaveAttribute("aria-expanded");
    // Keep Mounted + Form Content ship real form controls.
    expect(container.querySelectorAll("input").length).toBeGreaterThanOrEqual(
      3,
    );
    // A keep-mounted panel is present without the `hidden` attribute.
    const mounted = Array.from(
      container.querySelectorAll('[data-kumo-part="default-panel"]'),
    ).find((panel) => !panel.hasAttribute("hidden"));
    expect(mounted).toBeDefined();
  });
});

describe("CloudflareLogo doc output", () => {
  it("renders brand, black, and white logos", () => {
    const { container } = render(CloudflareLogoDoc);

    const svgs = container.querySelectorAll(
      'svg[aria-label="Cloudflare logo"]',
    );
    expect(svgs.length).toBeGreaterThanOrEqual(3);

    const fills = new Set();
    for (const svg of svgs) {
      for (const path of svg.querySelectorAll("path"))
        fills.add(path.getAttribute("fill"));
    }
    expect(fills.has("#FF5E1F")).toBe(true);
    expect(fills.has("currentColor")).toBe(true);
  });
});
