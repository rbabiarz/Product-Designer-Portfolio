---
name: token-sync
description: Propagate a design-token change across this portfolio's token files so the canonical CSS, the JSON mirror, the three-tier split, and the read-only foundations mirror stay in lockstep. Use whenever the user edits tokens.css, adds or renames a token, reports token drift or a stale mirror, or asks to "sync the tokens" / "update design-tokens.json" — even if they don't say "token-sync". Prevents the silent divergence that breaks theming and portability.
---

# token-sync

One token, four representations. When any token changes, all four must move together or the
system drifts — a value fixed in `tokens.css` but stale in `design-tokens.json` means the
portable mirror lies to every downstream tool. This skill keeps them in lockstep.

## The sync order (canonical → mirrors)

Always edit in this direction; never patch a downstream mirror in isolation.

1. **`tokens.css`** — the canonical live scale. **Edit here first.**
2. **`design-tokens.json`** — portable mirror. Update the matching value + `_meta`/`live_sources`.
   Structure follows the DTCG intent (`$value` / `$type` / `$description` where present).
3. **`tokens/`** three-tier — update the right tier only:
   - `primitives.json` — raw hex / space / radius / font names
   - `semantic.json` — `--bg/--fg/--ac` role maps (must reference a primitive)
   - `themes/{dark,light}.json` — Interactive palettes
4. **`design-system/foundations/colors_and_type.css`** — read-only mirror of `tokens.css`.
   Re-sync every changed value (a 2026-07-27 audit caught it drifting on 2 values).

## Procedure

1. Identify what changed and at which tier (primitive value? new semantic role? theme remap?).
2. Apply the change in `tokens.css`.
3. Propagate to `design-tokens.json`, the relevant `tokens/*.json`, and `colors_and_type.css`.
4. **Verify no drift** — hand to the **token-check** skill, or diff the four sources for the
   changed keys. Confirm every `semantic.json` reference still resolves.
5. If the change affects an inline per-surface palette (`--c-*`, Interactive `:root`), note it
   in [`design-system/foundations/foundations.md`](../../../design-system/foundations/foundations.md);
   those are declared per page and are not auto-mirrored.

## Guardrails

- Never introduce a literal-named token (`--teal-300`); keep semantic naming.
- Never edit `colors_and_type.css` as a source — it is a mirror; changes there get overwritten.
- Log token changes in [`design-system/releases/CHANGELOG.md`](../../../design-system/releases/CHANGELOG.md).

## Deeper reference

- Prompt body: [`design-system/prompts/token-sync.md`](../../../design-system/prompts/token-sync.md)
- Token architecture: [`design-system/tokens/tokens.md`](../../../design-system/tokens/tokens.md)
