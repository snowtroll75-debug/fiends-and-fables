# Fiends & Fables Prime 0.49.3 — report

**Date:** 28 November 2026. **Branch:** `fix/casting-records-0.49.3` (from 0.49.2). Not merged, not released.

## A. Base Spell Bonus

### The defect

Sixteen published casters held a Base Spell Bonus in the actor's own field. TRG Prime treats that field as owned by the class: whenever it applies a class's grants, which happens when any item is added to the actor or its level changes, it sets the field to 0, because the class table is meant to supply the number. The creature's Spellcraft then dropped. It was found through the Codex, but it does not need the Codex to happen.

### What the field was doing

Measured live on each creature, before and after the core cleared the field, against the printed Spellcraft:

| Creature | Own field | Class table | Spellcraft before | Printed | After the core clears it |
|---|---|---|---|---|---|
| Banshee Dirge Singer | 12 | 12 | 29 | 17 | 17 |
| Cloud Giant Shaman | 12 | 12 | 30 | 18 | 18 |
| Fire Giant Shaman | 6 | 6 | 19 | 13 | 13 |
| Frost Giant Shaman | 5 | 5 | 16 | 11 | 11 |
| Hill Giant Shaman | 4 | 4 | 12 | 8 | 8 |
| Stone Giant Shaman | 8 | 8 | 20 | 12 | 12 |
| Storm Giant Shaman | 14 | 14 | 34 | 20 | 20 |
| Cyclops | 2 | 0 | 5 | 5 | 3 |
| Doctus | 2 | 2 | 9 | 9 | 7 |
| Nixie | 3 | 1 | 5 | 5 | 2 |
| Oceanidh Hunter | 3 | 0 | 7 | 7 | 4 |
| Pixie | 2 | 5 | 8 | 8 | 6 |
| Triclops | 14 | 0 | 20 | 20 | 6 |
| Zylar | 8 | 0 | 13 | 13 | 5 |
| Lustrian Khrissk | 3 | 0 | 6 | not printed | 3 |
| Unicorn | 3 | 5 | 14 | not printed | 11 |

So there were two different cases.

- **Seven creatures (the first seven rows):** the own field repeated the class table. Their Spellcraft as published was too high by exactly that amount, and the core's clearing brought it to the printed figure.
- **Nine creatures:** the own field is what reaches the printed Spellcraft (or the book prints none), and the clearing took them below it.

### Changes

- **The seven:** the own field is set to 0. **Their Spellcraft changes to the printed figure** (Stone Giant Shaman 20 to 12, and so on in the table). This is a correction to the published creature, not a rules change.
- **The nine:** the same amount moves out of the own field into a "Source Stat Calibration" ability with an effect, which is how the module already holds printed HP, Defence and saves, and which the core never clears. **Their Spellcraft is unchanged.** Tried live on Zylar and Doctus before building: Spellcraft stays at 13 and 9 through the class grant pass, a grant reconcile and a level up and down.

After this no published creature keeps anything in a field the core clears.

## B. Power Points

Graham, 28 November 2026: "Feats apply: 21 and 27."

| Creature | Feats | Before | Now |
|---|---|---|---|
| Lustrian Khrissk (level 6) | Aura of Power | 15 PP | 21 PP, with the core's record |
| Mournkin (level 6) | Aura of Power, Divine Knight | 15 PP | 27 PP, with both records |

The book's 15 is kept in each creature's published-statistics record as `ppBook`.

## Development Points and Effective Level

No change. Spellcraft is not priced, and a class caster's Power Points are part of the class casting cost. TRG Prime Codex 0.3.3 gives the same total over the catalogue before and after (83,050 DP) and the same 202 complete ledgers.

## Not changed

No document id, no artwork, no description. Nine creatures gain one item each (the calibration); no existing item is altered.

## Verification

- `tools/casting-records-0.49.3.mjs` is idempotent.
- `tools/verify-casting-records-0.49.3.mjs`: 1,221 checks pass (it fails on the 0.49.2 pack). On all 294 creatures: nothing in any class-owned own field, calibration items exactly where expected, unique 16-character item ids; the two creatures' Power Points and records; and every creature with Aura of Power, Divine Knight or Inner Reserve has the matching record.
- A full before-and-after comparison of all six packs: 17 creatures changed, exactly the fields listed.
- The 0.49.2, 0.49.1 and 0.47.2 verifiers and `tests/effective-level.test.mjs` pass.

## To test live

An apply with no changes, and the class grant pass on its own, should leave Spellcraft, Power Points and every stored field unchanged on all 294 creatures.
