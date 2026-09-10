---
name: component-spec
description: Write or update a component contract in this portfolio's component catalog — the machine-checkable spec of anatomy, variants, states, token bindings, and accessibility. Use whenever the user wants to document, spec, or define a UI component, add an entry to components.md, capture a component's API/props/variants/states, or asks "spec this button/card/modal" — even if they don't say "component-spec". A component isn't done until its contract is written.
---

# component-spec

Produce the **contract** for a component: the single source of truth an engineer builds from
without guessing, and a reviewer checks against. This portfolio ships component implementations
**inline** in each page — so the contract in
[`design-system/components/components.md`](../../../design-system/components/components.md) *is*
the component library. Write the spec there.

## The contract model

Follow the standard component-contract shape (anatomy → variants → states → tokens → a11y →
events → related). Use this exact template for a new entry:

```markdown
### <Component name> (`.<class>` / where it lives)
One-sentence purpose — what job it does for the reader.

- **Anatomy:** the subparts — container, label, icon slot, focus ring, etc.
- **Variants:** each named variant + its trigger (e.g. primary / secondary / ghost).
- **States:** ● default · ● hover · ● focus-visible · ● active · ● disabled · ○ n/a — mark
  which are implemented (●) vs not applicable (○).
- **Tokens:** the `var(--…)` this component binds (color, space, radius, motion). No literals.
- **Accessibility:** roles, labels, keyboard path, focus behaviour, `aria-live` if dynamic.
- **Motion:** transitions + the `prefers-reduced-motion` behaviour.
- **Related:** sibling components / patterns.
```

## Rules that make a spec valid here

- **Every interactive control declares `:focus-visible`** (2–3px accent ring, 2–3px offset).
  State it in the spec, not just the code.
- **Tokens, never literals** — the `Tokens` line lists `var(--…)`; if the implementation has
  hardcoded values, fix them first (run **token-check**).
- **Meaning never rides on hue alone** — if the component signals status, the spec must pair
  color with text/shape/icon. Coral `#e64d3c` is the strongest risk signal; never
  stoplight red/amber/green.
- **Icons are Material Symbols** — `<span class="msi" aria-hidden="true">name</span>`; icon-only
  controls keep an `aria-label`. Name the icons used.
- **Surfaces** — note which surface(s) the component targets (Interactive, case-study shell,
  SOC dashboard, Dossier/Retro, Minimalist) and the token prefix each uses.

## Workflow

1. Read the component's actual implementation in the page that ships it.
2. Draft the entry against the template — describe what's *shipped*, not aspirational.
3. Verify tokens (**token-check**) and accessibility (**a11y-audit**) before finalizing.
4. Add the entry to `components.md` under the right group (Navigation & chrome, Actions,
   Content blocks, Surface-specific). Keep the file's `●/○` state convention.

## Deeper reference

- Catalog + conventions: [`design-system/components/components.md`](../../../design-system/components/components.md)
- Cross-cutting patterns: [`design-system/patterns/patterns.md`](../../../design-system/patterns/patterns.md)
- Rule: [`.claude/rules/design-system.md`](../../rules/design-system.md)
