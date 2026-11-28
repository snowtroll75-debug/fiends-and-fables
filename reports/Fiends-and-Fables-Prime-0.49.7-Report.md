# Fiends & Fables Prime 0.49.7 — report

**Date:** 28 November 2026. **Branch:** `fix/rulings-0.49.7` (from `fix/rulings-0.49.6`, which it includes). Not merged, not released. Follows Graham's further rulings of 28 November 2026; needs TRG Prime Codex 0.3.8 for the ledgers to agree.

Only stored Development Points, their audit record, one Effective Level and the template values change. No statistic, sense, attack, item, description, artwork or document id changes.

## The rulings

1. **Life Sense costs 3 DP, not 8.** It is a Tertiary sense. All 27 creatures that have it are 5 DP less.
2. **A Secondary or Tertiary sense printed at the creature's Primary range is intended.** At the range of a Primary special sense (the creature's Darkvision range) it costs +1; at the full Primary range, +2. 12 creatures: Scent on Bugbear, Bugbear Soldier, Cave Bear, Grizzly Bear, Polar Bear and Magnuslamnia; Blindsight on River Troll; Life Sense on Banshee, Banshee Dirge Singer and Wrathmorta (+1 each); Life Sense on Wraith and Human Zombie (+2 each).
3. **The other 33 printed ranges that fit no step are left as printed** and treated as normal. Nothing changes for them.

## Creatures (34)

| Creature | Life Sense | Range | DP | Effective Level |
|---|---|---|---|---|
| Banshee | −5 | +1 | 324 to 320 | 18 |
| Banshee Dirge Singer | −5 | +1 | 364 to 360 | 20 |
| Bugbear |  | +1 | 183.5 to 184.5 | 1 |
| Bugbear Soldier |  | +1 | 179 to 180 | 3 |
| Cave Bear |  | +1 | 173.5 to 174.5 | 4 |
| Dread Shadow | −5 |  | 223 to 218 | 7 |
| Ghast | −5 |  | 213.8 to 208.8 | 3 |
| Ghoul | −5 |  | 200.4 to 195.4 | 1 |
| Grizzly Bear |  | +1 | 157.5 to 158.5 | 2 |
| Human Ghost | −5 |  | 313.5 to 308.5 | 5 |
| Magnuslamnia |  | +1 | 262 to 263 | 14 |
| Mortivor | −5 |  | 503 to 498 | 21 |
| Mournkin | −5 |  | 187.5 to 182.5 | 5 |
| Nocturnus | −5 |  | 466 to 461 | 14 |
| Noxmortis | −5 |  | 583.5 to 578.5 | 30 |
| Polar Bear |  | +1 | 182.5 to 183.5 | 4 |
| Queldor | −5 |  | 394 to 389 | 10 |
| Reaver | −5 |  | 558 to 553 | 32 |
| River Troll |  | +1 | 243.6 to 244.6 | 9 |
| Shade Stalker | −5 |  | 469 to 464 | 22 |
| Shade Walker | −5 |  | 428 to 423 | **19 to 18** |
| Shade Wing | −5 |  | 439 to 434 | 16 |
| Shade Wraith | −5 |  | 497 to 492 | 30 |
| Shadow | −5 |  | 206 to 201 | 3 |
| Skeleton Champion | −5 |  | 200.1 to 195.1 | 3 |
| Skeleton Warrior | −5 |  | 183.9 to 178.9 | 0 |
| Soul Shade | −5 |  | 649 to 644 | 39 |
| Spectre | −5 |  | 265 to 260 | 7 |
| Tenebrax | −5 |  | 338.1 to 333.1 | 7 |
| Violith | −5 |  | 299 to 294 | 3 |
| Wight | −5 |  | 273.2 to 268.2 | 6 |
| Wraith | −5 | +2 | 349.5 to 346.5 | 12 |
| Wrathmorta | −5 | +1 | 450.5 to 446.5 | 16 |
| Zombie, Human | −5 | +2 | 152 to 149 | 0 |

One Effective Level changes: **Shade Walker, 19 to 18** (423 DP at level 14).

## Templates

Life Sense is a row in four templates, so each is 5 DP less than first approved. The module applies these when a template is put on a creature.

| Template | Was | Now |
|---|---|---|
| Ghost | +150.5 | +145.5 |
| Skeleton | +74.5 | +69.5 |
| Zombie | +41 | +36 |
| Mournkin | +27 | +22 |

`reports/Template-DP-Values.md` carries a note to this effect; its tables and worked examples were written before the ruling.

## Verification

- `tools/rulings-0.49.7.mjs`: 34 creatures corrected; a second run changes nothing.
- `tools/verify-rulings-0.49.7.mjs`: 1088 passed, 0 failed.
- `tests/effective-level.test.mjs`: 25 passed.
- Earlier verifiers still pass, with these figures recorded as later changes (0.47.2, 0.49.1 to 0.49.6, and the 0.46 verifiers).
- TRG Prime Codex 0.3.8 tests pass; all 294 ledgers are complete and equal the stored DP and Effective Level.
