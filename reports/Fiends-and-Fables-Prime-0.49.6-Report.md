# Fiends & Fables Prime 0.49.6 — report

**Date:** 28 November 2026. **Branch:** `fix/rulings-0.49.6` (from 0.49.5). Not merged, not released. Follows Graham's rulings of 28 November 2026 on the open Codex rules questions; needs TRG Prime Codex 0.3.7 for the ledgers to agree.

Only stored Development Points, their audit record and one Effective Level change. No statistic, sense, attack, item, description, artwork or document id changes.

## A. A natural attack's size adjustment stops at four steps

Ruling: the adjustment caps where the published table stops. Three creatures have attacks five size steps above the attack's base size and lose 1 DP an attack.

| Creature | Attacks | DP | Effective Level |
|---|---|---|---|
| Kraken | Tentacle | 597 to 596 | 34 (unchanged) |
| Roc | Claw, Wings | 276.3 to 274.3 | **16 to 15** (inside the 90–110% band) |
| Somnichan | Claw | 644.5 to 643.5 | 36 (unchanged) |

## B. A sense printed at double the normal range costs 1 DP more

Ruling: the normal range of a sense is the core rulebook's (its category's range in Wisdom, halved for a special sense other than Nightvision), Life Sense is a Tertiary sense, and a sense printed at double the normal range is charged. 22 creatures, +1 DP each, no Effective Level change.

| Sense | Creatures (printed range against normal) |
|---|---|
| Life Sense | Dread Shadow (45/22), Ghast (40/20), Ghoul (40/20), Human Ghost (45/22), Mortivor (50/25), Mournkin (45/22), Nocturnus (50/25), Noxmortis (65/32), Queldor (40/20), Reaver (50/25), Shade Wing (55/27), Shadow (40/20), Skeleton Warrior (35/17), Soul Shade (60/30), Wight (45/22) |
| Echolocation | Bat Swarm (130/65), Giant Bat (120/60), Werebat (130/65) |
| Scent | Boar (70/35), Bulette (70/35), Kothorn (70/35) |
| Blight Sense | Blightborn (40/20) |

## Not changed, for ruling

45 printed sense ranges on 33 creatures are neither the normal range nor half, double or four times it. Each matches the book. They are not priced and are listed in the project document `claude/sense-ranges-for-ruling.md`.

## Verification

- `tools/rulings-0.49.6.mjs`: 25 creatures corrected; a second run changes nothing.
- `tools/verify-rulings-0.49.6.mjs`: 991 passed, 0 failed.
- Earlier verifiers still pass, with the 25 figures recorded as later changes: 0.47.2, 0.49.1, 0.49.2, 0.49.3, 0.49.4, 0.49.5, and the 0.46 joint-audit and rulings verifiers.
- TRG Prime Codex 0.3.7 tests: 27 pass (1 skipped); all 294 ledgers are complete and equal the stored DP and Effective Level.
