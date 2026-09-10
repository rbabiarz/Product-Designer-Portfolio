---
name: a11y-audit
description: Audit a page or component in this portfolio against WCAG 2.2 AA / AODA and record the findings. Use whenever the user mentions accessibility, a11y, WCAG, AODA, contrast, focus order, keyboard navigation, screen readers, hit targets, reduced motion, or asks "is this accessible" / "check accessibility" / is about to ship a page — even if they don't say "a11y-audit". Accessibility is part of done, not a later pass.
---

# a11y-audit

Check a page or component against **WCAG 2.2 AA / AODA** and log what you find. Accessibility
here is a ship gate, not a cleanup phase — meaning must survive without color, every action
must have a keyboard path, and motion must be optional.

## The checklist

| Criterion | Target |
|---|---|
| **Contrast** | ≥ 4.5:1 body text; ≥ 3:1 large text / UI — in **both** themes |
| **Focus** | Visible `:focus-visible` ring on every control (2–3px accent, 2–3px offset); logical order; no traps (except intentional modals with Esc) |
| **Hit targets** | ≥ 44×44px on nav, switchers, verb rails, touch controls |
| **Keyboard** | Full path for every action; menus, dialogs, games all operable |
| **Motion** | Every animation gates on `prefers-reduced-motion`; `scripts/a11y.js` forces global ≈0ms |
| **Color** | Meaning never hue-alone — pair with text/icon/shape; no stoplight red/amber/green as status |
| **Labels** | Every control labelled; icon-only controls have `aria-label`; dynamic state via `aria-live="polite"` |
| **Images** | Meaningful `alt`; decorative `alt=""` / `aria-hidden` |
| **Scroll containers** | Horizontal-overflow rows: `tabindex="0"`, `role="group"`, descriptive `aria-label` |
| **Landmarks** | `<main>` present (injected by `scripts/a11y.js`), skip link reachable |

## Method

1. **Static pass** — grep the page for the failure modes: missing `aria-label` on icon-only
   buttons, hardcoded colors that may fail contrast, animation without a PRM guard,
   `role="dialog"` without `aria-modal`/labelled title.
2. **Keyboard-only pass** — Tab through every control; confirm visible focus, logical order,
   Esc closes modals, no traps.
3. **Zoom** — 400% reflow; no loss of content or horizontal-scroll traps.
4. **Both themes** — re-check contrast if the page has a theme toggle.
5. **Motion** — set `prefers-reduced-motion: reduce`; confirm the page is fully usable and the
   retro CRT flicker/scan is removed, boot/reveal snap to final state.
6. **Screen reader spot-check** — skip link, modals, live regions (e.g. AEGIS `#ag-live`).
7. **Automated** — axe-core on the page where available.

## Output

Findings, most-severe first:

| File:line | Criterion | Issue | Fix |
|---|---|---|---|
| `ctoc-showcase.html:88` | 1.4.3 Contrast | `--c-fg2` on `--c-bg` = 3.9:1 | raise to `var(--c-fg)` or darken token |

Then update the standing audit: [`WCAG-2.2-AODA-AUDIT.md`](../../../WCAG-2.2-AODA-AUDIT.md), and
log dated one-off sweeps in [`design-system/audits/audits.md`](../../../design-system/audits/audits.md).

## Deeper reference

- Standards: [`design-system/accessibility/accessibility.md`](../../../design-system/accessibility/accessibility.md)
- Rule: [`.claude/rules/accessibility.md`](../../rules/accessibility.md)
- Runtime: [`scripts/a11y.js`](../../../scripts/a11y.js) · Motion contract: [`design-system/motion/motion.md`](../../../design-system/motion/motion.md)
