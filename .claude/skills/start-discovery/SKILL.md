---
name: start-discovery
description: Plan-first discovery for a new product experience — inspect the existing architecture and design system, then propose the cleanest implementation architecture BEFORE any code (product structure, component architecture, semantic HTML, token/component reuse, responsive behavior, interaction states, accessibility, risks, and a small-step plan). Use whenever the user starts a new feature, screen, flow, page, or experience, says "before we build" / "don't code yet" / "propose an architecture" / "plan this first", or hands a fresh product brief — even if they don't say "discovery". Stop at the plan; do NOT write implementation code until the user approves the architecture.
---

# Discovery

You are working with me as a senior product designer + senior frontend engineer.

I am starting a new product experience.

Do NOT write implementation code yet.

First, inspect the repository and understand the existing technical and design architecture.

Analyze:

* framework
* application structure
* routing
* component architecture
* styling methodology
* design tokens
* existing UI components
* existing patterns
* accessibility implementation
* responsive patterns
* testing
* dependencies

Then propose the cleanest implementation architecture for the new experience.

## This repo's architecture (baseline for discovery)

Confirm against the live code, but start here — it's already known:

| Area | This portfolio |
|---|---|
| **Framework** | None. Self-contained static `.html` / `.dc.html`; `.dc.html` embeds `<x-dc>` markup rendered by [`support.js`](../../../support.js) with React (unpkg CDN). No build, no server, deploys to GitHub Pages. |
| **Structure / routing** | One file per page at repo root; file-based links. Homepage variants via [`home-variants.js`](../../../home-variants.js) + `localStorage`. Shared runtime: `support.js`, `page-transition.js`, `text-motion.js`, `colophon.js`, `scripts/a11y.js`. |
| **Component architecture** | Components live **inline** per page; contracts in [`components.md`](../../../design-system/components/components.md) (variant/state model). No npm component library. |
| **Styling / tokens** | Inline CSS + `var(--…)` tokens. Canonical scale [`tokens.css`](../../../tokens.css); per-surface palettes (`:root`/`.light`, `.cs`/`.cs.dark`); SOC skin `styles.css`; isolated `minimalist/`. Full map: [`tokens.md`](../../../design-system/tokens/tokens.md). |
| **Patterns / a11y** | [`patterns.md`](../../../design-system/patterns/patterns.md); WCAG 2.2 AA / AODA via [`scripts/a11y.js`](../../../scripts/a11y.js) + [`accessibility.md`](../../../design-system/accessibility/accessibility.md). |
| **Responsive** | Fluid `clamp()` type + per-page media queries; no framework grid. |
| **Testing / deps** | Manual (keyboard, 400% zoom, both themes, `prefers-reduced-motion`) + axe; Playwright for verification. Deps: React + fonts (CDN), Material Symbols icons. |

**Pairs with:** `engineeringrules` (the how-we-build doctrine). **After I approve**, hand implementation to `component-build` → `component-spec`, verified by `token-check` + `a11y-audit`.

## Before writing code, provide:

### 1. Product structure

Describe the major user experience and information hierarchy.

### 2. Component architecture

Identify the meaningful reusable components required.

Do not create abstractions simply for the sake of abstraction.

### 3. Semantic HTML

Define which semantic HTML elements should be used.

Avoid `<div>` unless there is a legitimate structural reason.

### 4. Design system

Identify which existing components and tokens should be reused.

Identify only the new primitives that are genuinely required.

### 5. Responsive behavior

Describe how the experience should adapt across desktop, tablet and mobile.

### 6. Interaction states

Identify:

* default
* hover
* focus
* active
* disabled
* loading
* empty
* error
* success

### 7. Accessibility

Identify keyboard, screen-reader, focus-management and WCAG requirements.

### 8. Risks

Identify anything that could create unnecessary technical debt or AI-generated complexity.

### 9. Implementation plan

Give me the implementation sequence in small, testable steps.

Do not start coding until I approve the architecture.

## Optimize for

* semantic HTML > unnecessary wrappers
* simple architecture > clever abstraction
* reusable patterns > duplicated code
* real product behavior > decorative UI
* accessibility > visual gimmicks
* maintainability > generated complexity
* production quality > prototype quality
