<script>
  import { setContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { inputVariants } from "./input-variants.js";
  import {
    INPUT_GROUP_HAS_CLASSES,
    INPUT_GROUP_MODE_CLASSES,
  } from "./input-group-variants.js";
  import { uniqueId } from "./field-variants.js";
  import Field from "./Field.svelte";

  let {
    size = "base",
    children,
    class: klass = "",
    disabled = false,
    label = null,
    description = null,
    error = null,
    required = undefined,
    labelTooltip = null,
    ...rest
  } = $props();

  const inputId = uniqueId("ig");
  const ZONE_SLOT = "input-group-container-zone";

  // Focus mode mirrors the authoritative direct-child analysis, but reads the
  // rendered DOM because Svelte cannot introspect `children` the way React can.
  // A child counts as direct when no addon sits between it and the group root.
  let focusMode = $state("container");

  const ADDON_SELECTOR =
    '[data-slot="input-group-addon-start"], [data-slot="input-group-addon-end"]';

  function detectFocusMode(root) {
    if (!root) return "container";
    const direct = (selector) =>
      Array.from(root.querySelectorAll(selector)).filter(
        (el) =>
          el.closest('[data-slot="input-group"]') === root &&
          !el.parentElement?.closest(ADDON_SELECTOR)
      );

    const hasAddon = direct(ADDON_SELECTOR).length > 0;
    const hasNonGhostButton = direct('[data-slot="input-group-button"]').some(
      (el) => el.dataset.variant !== undefined && el.dataset.variant !== "ghost"
    );

    if (hasNonGhostButton && hasAddon) return "hybrid";
    if (hasNonGhostButton) return "individual";
    return "container";
  }

  // Hybrid mode mirrors upstream partitionChildren: Addon/Input/Suffix are
  // wrapped in a container-zone div that owns a single border, while direct
  // Button children stay outside the zone as siblings with their own border.
  // Svelte cannot introspect the children snippet, so the partition is done
  // on the rendered DOM. Moving the top-level nodes is safe: Svelte tracks
  // each node by reference and only appends/removes at this level.
  function repartition(root) {
    const existing = root.querySelector(`:scope > [data-slot="${ZONE_SLOT}"]`);
    if (focusMode === "hybrid") {
      if (existing) return;
      const kids = Array.from(root.children).filter(
        (el) =>
          el.getAttribute("data-slot") !== ZONE_SLOT &&
          !(el.tagName === "LABEL" && el.getAttribute("aria-hidden") === "true")
      );
      const isDirectButton = (el) =>
        el.getAttribute("data-slot") === "input-group-button";
      const firstContainer = kids.find((el) => !isDirectButton(el));
      const zone = document.createElement("div");
      zone.dataset.slot = ZONE_SLOT;
      zone.className = zoneClass;
      if (firstContainer) root.insertBefore(zone, firstContainer);
      else root.appendChild(zone);
      for (const el of kids) {
        if (!isDirectButton(el)) zone.appendChild(el);
      }
    } else if (existing) {
      const parent = existing.parentNode;
      while (existing.firstChild) parent.insertBefore(existing.firstChild, existing);
      existing.remove();
    }
  }

  function watchMode(root) {
    if (!root || typeof MutationObserver === "undefined") return;
    const update = () => {
      const next = detectFocusMode(root);
      if (next !== focusMode) focusMode = next;
      repartition(root);
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-variant"],
    });
    return () => observer.disconnect();
  }

  const hasError = $derived(Boolean(error));
  const hasDescription = $derived(Boolean(description));
  const errorId = $derived(`${inputId}-error`);
  const descriptionId = $derived(`${inputId}-description`);
  const describedBy = $derived(
    hasError ? errorId : hasDescription ? descriptionId : undefined
  );

  setContext("input-group", {
    get size() { return size; },
    get focusMode() { return focusMode; },
    get disabled() { return disabled; },
    get error() { return error; },
    get inputId() { return inputId; },
    get describedBy() { return describedBy; },
  });

  // Zone wrapper for hybrid mode — mirrors upstream input-group.tsx:
  // shares one border/ring for Addon+Input+Suffix while sibling buttons
  // keep their own borders.
  const zoneClass = $derived(
    cn(
      inputVariants({ size }),
      "overflow-hidden",
      "has-[input[aria-invalid=true]]:ring-kumo-danger",
      "px-0",
      "flex min-w-0 flex-1 items-center gap-0",
      "shadow-none ring-0",
      "border border-kumo-line",
      "focus-within:border-kumo-focus/50 has-focus-visible:outline-hidden",
      "focus-within:z-2",
      "not-first:-ml-px",
      "rounded-none first:rounded-l-[inherit] last:rounded-r-[inherit]",
      INPUT_GROUP_HAS_CLASSES[size] ?? "",
      "has-data-[slot=input-group-suffix]:[&_input]:field-sizing-content",
      "has-data-[slot=input-group-suffix]:[&_input]:max-w-full",
      "has-data-[slot=input-group-suffix]:[&_input]:grow-0",
      "has-data-[slot=input-group-suffix]:[&_input]:pr-0"
    )
  );

  const containerClass = $derived(
    cn(
      "relative w-full cursor-text",
      inputVariants({ size }),
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      INPUT_GROUP_MODE_CLASSES[focusMode],
      "has-[input[aria-invalid=true]]:ring-kumo-danger",
      "px-0",
      "flex items-center gap-0",
      "has-[[data-slot=input-group-suffix]]:[&_input]:[field-sizing:content]",
      "has-[[data-slot=input-group-suffix]]:[&_input]:max-w-full",
      "has-[[data-slot=input-group-suffix]]:[&_input]:grow-0",
      "has-[[data-slot=input-group-suffix]]:[&_input]:pr-0",
      INPUT_GROUP_HAS_CLASSES[size] ?? "",
      "!mb-0",
      klass
    )
  );

  // Standalone container mode keeps a native <label> for click-to-focus.
  // With `label`, Field owns the visible label, so we render a <div> plus an
  // invisible overlay instead of nesting one <label> inside another.
  const useLabelContainer = $derived(!label && focusMode === "container");
</script>

{#snippet overlay()}
  {#if label}
    <label for={inputId} class="absolute inset-0 z-0 mb-0! cursor-text" aria-hidden="true"></label>
  {/if}
{/snippet}

{#if label}
  <Field fieldId={inputId} {label} {description} {error} {required} {labelTooltip}>
    <div
      data-slot="input-group"
      data-focus-mode={focusMode}
      data-disabled={disabled ? "" : undefined}
      class={containerClass}
      {@attach watchMode}
      {...rest}
    >
      {@render overlay()}
      {@render children?.()}
    </div>
  </Field>
{:else if useLabelContainer}
  <label
    data-slot="input-group"
    data-focus-mode={focusMode}
    data-disabled={disabled ? "" : undefined}
    class={cn(containerClass, "mb-0!")}
    {@attach watchMode}
    {...rest}
  >
    {@render children?.()}
  </label>
{:else}
  <div
    data-slot="input-group"
    data-focus-mode={focusMode}
    data-disabled={disabled ? "" : undefined}
    class={containerClass}
    {@attach watchMode}
    {...rest}
  >
    {@render children?.()}
  </div>
{/if}
