---
name: token-check
description: Audit this portfolio's HTML/CSS for hardcoded visual values that should be design tokens, and verify token-file integrity. Use whenever the user mentions tokens, hardcoded hex/px/radius, "are we using variables", magic numbers, token drift, token naming, or is about to ship or review a page or component — even if they don't say "token-check". This is the guardrail that keeps every color, space, and radius flowing from tokens.css / var(--…) instead of literals.
---

# token-check

Verify that prototype code references design tokens (`var(--…)`) instead of hardcoded
hex / px / radius, and that the token source files are internally consistent. Hardcoded
values silently fork the system: they break theming, dodge the audit trail, and drift from
the canonical scale. This skill is the standing guardrail.

## Token architecture (the source of truth)

Read [`design-system/tokens/tokens.md`](../../../design-system/tokens/tokens.md) for the full
hierarchy. In short:

1. **`tokens.css`** — canonical foundational scale (live CSS). Edit here first.
2. **`design-tokens.json`** — portable mirror (`_meta`, `live_sources`).
3. **`tokens/`** — three-tier split: `primitives.json` → `semantic.json` → `themes/{dark,light}.json`.
   This is the DTCG-consensus primitive → semantic → theme structure.
4. **`design-system/foundations/colors_and_type.css`** — read-only mirror of `tokens.css`.

Naming is **semantic over literal**: `--ac2`, `--c-accent`, `fg.muted` — never `--teal-300`.

## What to check

1. **Hardcoded literals in component code.** Any `#hex`, `px`, `rem`, or radius written
   inline in a prototype instead of `var(--…)`. Run:
   ```bash
   rg -n '#[0-9a-fA-F]{3,8}\b' --glob '*.html' --glob '*.css' \
     --glob '!tokens.css' --glob '!design-tokens.json' --glob '!tokens/**' \
     --glob '!minimalist/**'
   ```
   Repeat for spacing/radius (`[^-]\b\d{1,3}px\b` in `padding|margin|gap|border-radius`).
2. **Semantic naming.** Flag literal-named custom properties (`--teal-300`, `--gray-9`).
3. **Three-tier integrity.** Every `semantic.json` value should reference a primitive; every
   theme should map semantic roles. Flag broken references and orphan tokens (a broken
   reference breaks token transformation everywhere — treat as a build error).
4. **Mirror drift.** If `foundations/colors_and_type.css` or `design-tokens.json` disagree
   with `tokens.css`, do **not** fix here — hand off to the **token-sync** skill.

## Legitimate exceptions — do NOT flag

- `tokens.css`, `design-tokens.json`, `tokens/**` — these **define** tokens.
- Per-surface palette **declarations**: Interactive `--bg/--fg/--ac` in `:root`/`.light`,
  case-study shell `--c-*` in `.cs`/`.cs.dark`. These declare tokens once per surface (see
  `tokens.md`); flag their *use*, not their declaration.
- Dossier / Retro homepage hardcoded hex — documented-intentional in `DESIGN.md`.
- `minimalist/` — isolated token set (`--color-*`, `--space-*`), audited separately.

## Output

A table, most-actionable first:

| File:line | Hardcoded value | Suggested token | Tier |
|---|---|---|---|
| `dali-2-showcase.html:214` | `#4ca88f` | `var(--ac)` | semantic |

Then a one-line integrity verdict (tiers consistent / drift found → run token-sync).

## Deeper reference

- Prompt body: [`design-system/prompts/audit-tokens.md`](../../../design-system/prompts/audit-tokens.md) (also `/audit-tokens`)
- Rule: [`.claude/rules/design-system.md`](../../rules/design-system.md)
