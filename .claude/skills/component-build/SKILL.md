---
name: component-build
description: Scaffold a new UI component for this portfolio the house way — inline, tokenized, accessible, motion-safe — then spec and register it. Use whenever the user wants to build, add, or create a component, control, or reusable UI block (button, card, modal, tab, badge, chip, toggle) in a page here, or asks to "build a …" for the site — even if they don't say "component-build". Reuse an existing pattern before inventing one.
---

# component-build

Build a component that looks like it belongs — matching the surrounding code's tokens, idiom,
and accessibility — not a templated default. Implementations live **inline** in the page that
uses them (no build step, no npm component library), so "build" means: write it into the page,
wire its states, then document the contract.

## Before you build

**Reuse first.** Check [`design-system/components/components.md`](../../../design-system/components/components.md)
and [`design-system/patterns/patterns.md`](../../../design-system/patterns/patterns.md) for an
existing component or pattern. Extend the variant/state model before inventing a new one.
Most "new component" needs are a new *variant* of something shipped.

## House conventions (non-negotiable)

- **Self-contained** — inline CSS/JS in the page; only the declared CDN deps (React, fonts).
- **Tokens, never literals** — `var(--bg)`, `var(--ac2)`, spacing/radius vars. No raw hex/px.
- **Icons** — Material Symbols only: `<span class="msi" aria-hidden="true">name</span>`; add
  new names to the page's `icon_names=` subset. Icon-only controls keep an `aria-label`.
  Never hand-author SVG paths for UI chrome.
- **Focus** — every interactive element is keyboard-reachable with a visible `:focus-visible`
  ring (2–3px accent, 2–3px offset).
- **Hit targets** — ≥44×44px for nav, switchers, verb rails, and touch controls.
- **Motion with intent** — animate only to explain a state change or direct attention; gate
  every animation on `@media (prefers-reduced-motion: reduce)`.
- **One accent per screen; one color block per viewport.** Status never rides on hue alone.
- **Robust in embeds** — don't rely on viewport-fixed positioning where an ancestor
  `transform` can break it; run isolated inits so one failure can't abort the rest.

## Build sequence

1. **Pick the surface** and its token prefix (Interactive `--bg/--ac`, case-study `--c-*`,
   SOC dashboard `--color-*/--sev-*`, Minimalist `--color-*/--space-*`).
2. **Author the markup + styles inline**, referencing tokens only.
3. **Wire every state** — default, hover, `:focus-visible`, active, disabled where applicable;
   dynamic output goes through `aria-live="polite"`.
4. **Add the reduced-motion block** and confirm the component is fully usable without motion.
5. **Spec it** — run the **component-spec** skill to add its contract to `components.md`.
6. **Verify** — run **token-check** (no literals) and **a11y-audit** (WCAG 2.2 AA / AODA).
7. **Register** if it introduces new page chrome — see
   [`design-system/workflows/adding-a-case-study.md`](../../../design-system/workflows/adding-a-case-study.md).

## Deeper reference

- Implementer prompt: [`design-system/prompts/implementer.md`](../../../design-system/prompts/implementer.md)
- Code style: [`.claude/rules/code-style.md`](../../rules/code-style.md)
- Content/voice for labels: [`.claude/rules/content-voice.md`](../../rules/content-voice.md)
