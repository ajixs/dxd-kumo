import { cleanup, fireEvent, render } from "@testing-library/svelte";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import DropdownSubmenuOffsetFixture from "./fixtures/DropdownSubmenuOffsetFixture.svelte";
import { offsetsForSide, isBlockSide } from "../src/lib/custom/dropdown-offsets.js";
import DropdownMenuSubContent from "../src/lib/custom/DropdownMenuSubContent.svelte";

const testDir = fileURLToPath(import.meta.url).replace(/[^/\\]+$/, "");
const source = readFileSync(testDir + "../src/lib/custom/DropdownMenuSubContent.svelte", "utf8");

const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
afterEach(cleanup);

const SUB = '[data-testid="submenu-content"]';
const latestSub = () => document.querySelectorAll(SUB)[document.querySelectorAll(SUB).length - 1];

describe("dropdown-offsets helper", () => {
  it("isBlockSide returns true for top/bottom, false for left/right", () => {
    expect(isBlockSide("top")).toBe(true);
    expect(isBlockSide("bottom")).toBe(true);
    expect(isBlockSide("left")).toBe(false);
    expect(isBlockSide("right")).toBe(false);
  });

  it("offsetsForSide maps block sides to 8/0 and inline sides to 2/-6", () => {
    for (const side of ["top", "bottom"]) {
      expect(offsetsForSide(side)).toEqual({ sideOffset: 8, alignOffset: 0 });
    }
    for (const side of ["left", "right"]) {
      expect(offsetsForSide(side)).toEqual({ sideOffset: 2, alignOffset: -6 });
    }
  });

  it("offsetsForSide defaults to inline pair for undefined side", () => {
    expect(offsetsForSide(undefined)).toEqual({ sideOffset: 2, alignOffset: -6 });
  });

  it("keys cover every side", () => {
    for (const side of ["top", "bottom", "left", "right"]) {
      const offsets = offsetsForSide(side);
      expect(typeof offsets.sideOffset).toBe("number");
      expect(typeof offsets.alignOffset).toBe("number");
      expect(offsets.sideOffset).toBe(isBlockSide(side) ? 8 : 2);
      expect(offsets.alignOffset).toBe(isBlockSide(side) ? 0 : -6);
    }
  });
});

describe("DropdownMenu.SubContent resolved-side offset mapping (rendered fixture)", () => {
  it("renders the submenu surface with data-kumo-side-offset and data-kumo-align-offset", async () => {
    const { unmount } = render(DropdownSubmenuOffsetFixture);
    await settle();
    await fireEvent.click(document.querySelector("button"));
    await settle();
    const el = latestSub();
    expect(el).toBeInTheDocument();
    expect(el.getAttribute("data-kumo-part")).toBe("submenu-content");
    expect(el.getAttribute("data-kumo-side-offset")).not.toBeNull();
    expect(el.getAttribute("data-kumo-align-offset")).not.toBeNull();
    unmount();
  });

  it("maps the reported data-side to offsets (block -> 8/0, inline -> 2/-6)", async () => {
    // jsdom never positions the floating primitive, so `data-side` reflects the
    // requested side here; the component still drives its offsets from that
    // attribute, which is what it sees in a real DOM.
    for (const side of ["left", "right", "top", "bottom"]) {
      const { unmount } = render(DropdownSubmenuOffsetFixture, { side });
      await settle();
      await fireEvent.click(document.querySelector("button"));
      await settle();
      const el = latestSub();
      const reported = el.getAttribute("data-side");
      const expected = isBlockSide(reported)
        ? { sideOffset: "8", alignOffset: "0" }
        : { sideOffset: "2", alignOffset: "-6" };
      expect({
        sideOffset: el.getAttribute("data-kumo-side-offset"),
        alignOffset: el.getAttribute("data-kumo-align-offset"),
      }).toEqual(expected);
      unmount();
    }
  });

  it("caller-sideOffset/alignOffset win over the map regardless of the reported side", async () => {
    const { unmount } = render(DropdownSubmenuOffsetFixture, {
      side: "top",
      sideOffset: 20,
      alignOffset: 5,
    });
    await settle();
    await fireEvent.click(document.querySelector("button"));
    await settle();
    const el = latestSub();
    expect(["top", "bottom", "left", "right"]).toContain(el.getAttribute("data-side"));
    expect(el.getAttribute("data-kumo-side-offset")).toBe("20");
    expect(el.getAttribute("data-kumo-align-offset")).toBe("5");
    unmount();
  });

  it("partial caller offsets fall back to the map of the reported side", async () => {
    const { unmount } = render(DropdownSubmenuOffsetFixture, { side: "top", sideOffset: 20 });
    await settle();
    await fireEvent.click(document.querySelector("button"));
    await settle();
    const el = latestSub();
    expect(el.getAttribute("data-kumo-side-offset")).toBe("20");
    const expectedAlign = isBlockSide(el.getAttribute("data-side")) ? "0" : "-6";
    expect(el.getAttribute("data-kumo-align-offset")).toBe(expectedAlign);
    unmount();
  });
});

describe("DropdownMenu.SubContent onPlaced composition", () => {
  it("forwards the caller's onPlaced to bits-ui SubContent instead of discarding it", () => {
    // the component composes the callback into the primitive's onPlaced
    expect(source).toMatch(/onPlaced=\{handlePlaced\}/);
    // and handlePlaced delegates to the caller's own onPlaced
    expect(source).toMatch(/callerOnPlaced\?\.?\(\);/m);
    expect(source).toMatch(/callerOnPlaced = undefined/);
  });

  it("does not throw when onPlaced is not provided", async () => {
    const { unmount } = render(DropdownSubmenuOffsetFixture);
    await settle();
    await fireEvent.click(document.querySelector("button"));
    // Must not throw; settling gives the component time to run its onPlaced
    await settle();
    expect(latestSub()).toBeInTheDocument();
    unmount();
  });
});
