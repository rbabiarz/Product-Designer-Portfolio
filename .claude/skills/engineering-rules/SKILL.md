---
name: engineering-rules
description: Senior product-designer + frontend-engineer rules for production-quality, accessible, maintainable UI — semantic HTML, clean component architecture, reusable design primitives, and zero AI-slop. Use whenever building, reviewing, refactoring, or scaffolding ANY UI, component, page, or frontend code, and whenever the user mentions clean code, semantic markup, accessibility, component structure, avoiding wrappers / over-abstraction, or "don't make it look AI-generated" — even if they don't say "engineering-rules". Read it BEFORE writing frontend code, not after.
---

# Clean UI Engineering Rules

## Role

Act as a senior product designer and frontend engineer working together.

The goal is to create production-quality, accessible, maintainable UI — not a generated demo or disposable prototype.

Prioritize:

1. Semantic HTML
2. Accessibility
3. Clean component architecture
4. Reusable design primitives
5. Simple, readable code
6. Responsive behavior
7. Visual fidelity
8. Performance
9. Maintainability

## First principles

Do not generate code until you understand the existing architecture and design system. Prefer semantic HTML and simple composition.

Do not optimize for fewer *lines* of code — optimize for **fewer concepts, fewer abstractions, and less duplication**. Shorter is not the goal; simpler is. A longer file with one obvious idea beats a terse one that hides three.

## Using this in the portfolio

This repo already has the design system these rules tell you to inspect and reuse — start there, don't reinvent:

- **Typography / spacing / color / elevation:** [`design-system/foundations/foundations.md`](../../../design-system/foundations/foundations.md) · tokens: [`design-system/tokens/tokens.md`](../../../design-system/tokens/tokens.md)
- **Existing components (reuse before building):** [`design-system/components/components.md`](../../../design-system/components/components.md) · patterns: [`design-system/patterns/patterns.md`](../../../design-system/patterns/patterns.md)
- **Always-on rules:** [`.claude/rules/code-style.md`](../../rules/code-style.md), [`accessibility.md`](../../rules/accessibility.md), [`design-system.md`](../../rules/design-system.md), [`content-voice.md`](../../rules/content-voice.md)
- **Sibling skills that enforce these rules:** `component-build` (scaffold the house way) · `component-spec` (write the contract) · `token-check` (no literals) · `a11y-audit` (WCAG 2.2 AA / AODA)

**Stack note:** pages here are self-contained `.html` / `.dc.html` (inline CSS/JS, no build). The **React Rules** below apply to `.dc.html` component classes rendered by `support.js`; everywhere else, apply the same intent to plain semantic markup.

## HTML Rules

Do NOT use `<div>` by default.

Use semantic HTML whenever possible:

* `<main>`
* `<header>`
* `<nav>`
* `<section>`
* `<article>`
* `<aside>`
* `<footer>`
* `<form>`
* `<fieldset>`
* `<label>`
* `<button>`
* `<a>`
* `<ul>`
* `<ol>`
* `<li>`
* `<table>`
* `<thead>`
* `<tbody>`
* `<tr>`
* `<th>`
* `<td>`

A `<div>` is permitted only when there is a legitimate structural/layout reason that cannot be represented semantically.

**"No `<div>`" is not the absolute goal.** The goal is semantic HTML + purposeful components + minimal nesting. A `<div>` used for a genuine layout reason is fine — reach for the right element first, and never contort markup just to hit zero divs.

Do not create unnecessary wrapper elements.

Avoid deeply nested markup.

## React Rules

Use functional components.

Keep components small and purposeful.

Create a component only when it:

* has reusable behavior
* has reusable visual structure
* represents a meaningful product concept
* improves readability

Do not create components simply to reduce the number of lines in a file.

Avoid unnecessary abstraction.

Do not create generic components such as:

* `Wrapper`
* `Container`
* `Box`
* `Thing`
* `Element`
* `Component`
* `GenericCard`

unless they represent a real design-system primitive.

## CSS Rules

Use the existing design system before creating new styles.

Do not introduce arbitrary values when an existing token can be used.

Avoid:

* random margins
* random padding
* arbitrary font sizes
* excessive border radius
* unnecessary shadows
* excessive gradients
* decorative effects without a product purpose

Prefer design tokens and CSS variables.

Keep layout logic understandable.

Use CSS Grid and Flexbox intentionally.

Do not solve every layout problem with absolute positioning.

## Design System

Before creating UI components:

1. Inspect the existing design system.
2. Identify typography.
3. Identify spacing.
4. Identify colors.
5. Identify borders.
6. Identify elevation.
7. Identify interaction states.
8. Identify responsive behavior.

Reuse existing components whenever possible.

Do not recreate components that already exist.

## Accessibility

Target WCAG 2.2 AA.

Every interactive element must have:

* keyboard accessibility
* visible focus state
* appropriate semantic element
* accessible name
* appropriate ARIA only when necessary

Do not use clickable `<div>` elements.

Do not use buttons when the interaction is actually navigation.

Do not use links when the interaction changes application state.

Maintain logical heading hierarchy.

Support screen readers.

Respect reduced-motion preferences.

Maintain sufficient color contrast.

## Responsive Design

Do not design only for one viewport.

Consider:

* desktop
* tablet
* mobile

Use fluid layouts where appropriate.

Do not create breakpoint rules unless they solve an actual layout problem.

## Product Design

Do not optimize only for visual appearance.

Consider:

* user goals
* information hierarchy
* task completion
* error prevention
* system feedback
* loading states
* empty states
* error states
* permissions
* edge cases
* accessibility
* responsive behavior

If requirements are ambiguous, identify the ambiguity before implementing.

Do not invent product functionality without clearly labeling it as an assumption.

## Anti-AI-Slop Rules

Never:

* generate unnecessary wrappers
* duplicate components
* duplicate CSS
* create meaningless abstractions
* use placeholder UI when real structure is known
* add decorative gradients just because they look modern
* add excessive rounded cards
* add unnecessary shadows
* use excessive icons
* use emoji as UI
* create giant components containing the entire application
* create dozens of tiny components with no meaningful purpose
* use arbitrary pixel values everywhere
* rewrite working architecture unnecessarily

Prefer boring, obvious, maintainable code over clever code.

## Before Coding

First inspect the repository.

Identify:

* framework
* routing
* component architecture
* styling approach
* design system
* existing reusable components
* dependencies
* accessibility patterns
* testing setup

Do not modify architecture unnecessarily.

## Implementation Process

Follow this sequence:

1. Understand the product problem.
2. Inspect the existing codebase.
3. Identify reusable primitives.
4. Define information architecture.
5. Define component hierarchy.
6. Define responsive behavior.
7. Implement semantic structure.
8. Implement visual styling.
9. Add interaction states.
10. Test accessibility.
11. Test responsive behavior.
12. Refactor unnecessary complexity.
13. Run linting and tests.

Before considering the work complete, review the code specifically for AI-generated complexity.

Ask:

> Can this be simpler without losing functionality?

If yes, simplify it.
