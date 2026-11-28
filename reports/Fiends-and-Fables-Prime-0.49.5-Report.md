# Fiends & Fables Prime 0.49.5 — report

**Date:** 28 November 2026. **Branch:** `fix/placeholders-and-constant-spells-0.49.5` (from 0.49.4). Not merged, not released. Approved by Graham, 28 November 2026.

## A. Placeholder text

Sixteen items on five creatures carried "[INTERIM PLACEHOLDER — content restored from a donor creature during the Aug 2026 pack repair; needs re-tuning against this creature's real stat block before use.]". Each was checked against the Fiends & Fables 3.0 book.

| Creature | Items | Result |
|---|---|---|
| Cave Bear | Bite, Claw, Skill Focus (Swim) | All three match the book (Bite +14, 1d10+7 piercing, finesse; Claw +14, 1d8+7 slashing, agile, finesse). Marker removed. |
| Behir | Bite, Claw, Constrict, Electricity Breath, Storm of Claws, Monstrous Grab, Swallow, Wise Skills, Skill Focus (Awareness) | All nine match the book (Bite +19, 2d12+7; Claw +19, 2d10+7; Constrict 1 AP 2d10+10; Electricity Breath 2 AP, 60-foot line, 9d6, basic Reflex; Storm of Claws 3 AP, four claw strikes). Marker removed. |
| Bulette | Bite, Claw | The attacks' own numbers were right (+17). **The descriptions still quoted the Behir's "+19"** and now read +17, as the book prints. |
| Blink Dog | Bite | Matches the book (+7, 1d8+4 piercing, finesse, magical). Marker removed. |
| Blink Dog, Alpha | Bite | The attack's own numbers were right (+11, 1d10). **The description still quoted the Blink Dog's "+7, 1d8+4"** and now reads +11, 1d10+4. |

So the content was already correct apart from three description lines; nothing in play changes. Behir's Wise Skills has no definition in the book and none is invented (it is 0 DP by approved value 16).

No placeholder marker remains in any of the module's six packs.

## B. Azur

The record of the printed block said DR 2. The book prints DR 6 (Chest 4, Natural 2). The record is corrected. The creature already has both, and its Development Points do not change: the natural 2 comes from its Iron Hide feat.

## C. Constant innate spells

The core has no "constant" frequency, so the module stores a spell the book prints as "(constant)" as unlimited and records "constant" in its own usage flag. The audit read the stored field and priced those spells as at will, which is 2 DP too few for each (and, on the two Blink Dogs, as costing Power Points, 6 DP too few). **This was an error in the audit, not in the module**, and no creature data changes for it.

46 spells on 38 creatures. Each creature's DP rises by 2 to 5. **No Effective Level changes.**

| Creature | Constant spells | DP before | DP now | EL |
|---|---|---|---|---|
| Archangel | See Invisible | 623 | 625 | 34 |
| Aroch | See Invisible | 332.5 | 334.5 | 8 |
| Avoral | Speak with Animals, See Invisible | 415.8 | 419.8 | 11 |
| Balor | True Seeing | 613.5 | 615.5 | 34 |
| Blink Dog | Blink | 200.5 | 205.5 | 1 |
| Blink Dog, Alpha | Blink | 219 | 222.5 | 4 |
| Dracoral | Speak with Animals, See Invisible | 700 | 704 | 38 |
| Draeglir Vyair | See Invisible | 487.5 | 489.5 | 21 |
| Dryad | Speak with Animals, Speak with Plants | 256 | 260 | 4 |
| Eclipse | True Seeing | 438 | 440 | 21 |
| Feloral | See Invisible, Speak with Animals | 289.5 | 293.5 | 2 |
| Forest Troll | Pass Without Trace | 285 | 287 | 7 |
| Jann | Shape of the Humanoid | 269 | 271 | 6 |
| Khavar | True Seeing | 513.5 | 515.5 | 22 |
| Luporal | See Invisible, Speak with Animals | 383 | 387 | 7 |
| Marilith | True Seeing | 497 | 499 | 25 |
| Morndulir Soldier | See Invisible | 172.9 | 174.9 | 4 |
| Mortivor | See Invisible | 500 | 502 | 21 |
| Nettlehide | Speak with Plants, Speak with Animals | 363 | 367 | 10 |
| Nimblespring | Speak with Animals | 276 | 278 | 5 |
| Nocturnus | See Invisible | 463 | 465 | 14 |
| Noxmortis | True Seeing | 580.5 | 582.5 | 30 |
| Nubifor | Obscuring Mist | 535 | 537 | 24 |
| Phasmus | Shapechange | 280 | 282 | 15 |
| Phoenix | See Invisible, Detect Aura | 525.5 | 529.5 | 24 |
| Pyroral | Speak with Animals | 521.5 | 523.5 | 19 |
| Queldor | See Invisible | 391 | 393 | 10 |
| Reaver | True Seeing, See Invisible | 553 | 557 | 32 |
| Seraphim | See Invisible | 632 | 634 | 28 |
| Somnichan | True Seeing | 642.5 | 644.5 | 36 |
| Soul Shade | True Seeing | 646 | 648 | 39 |
| Storm Giant | Anchor | 349 | 351 | 21 |
| Storm Giant Shaman | Anchor | 402 | 404 | 23 |
| Tenebrax | See Invisible | 336.1 | 338.1 | 7 |
| Thel | See Invisible | 419.5 | 421.5 | 13 |
| Vampire | Spider Climb | 407.5 | 409.5 | 13 |
| Violith | See Invisible | 297 | 299 | 3 |
| Wrathmorta | See Invisible | 448.5 | 450.5 | 16 |

## Verification

- `tools/placeholders-0.49.5.mjs` is idempotent.
- `tools/verify-placeholders-0.49.5.mjs`: 1,042 checks pass. They cover no marker left in any pack; each of the eight attacks against the book's line (bonus, traits, damage, type); Behir's five abilities; Azur's record; the 38 corrected figures; and stored DP and Effective Level on all 294 creatures.
- A full before-and-after comparison of all six packs: 42 creatures changed; the only item changes are the 16 descriptions; no item added or removed.
- The 0.49.4, 0.49.3, 0.49.2, 0.49.1 and 0.47.2 verifiers and `tests/effective-level.test.mjs` pass.
- TRG Prime Codex 0.3.6 against this pack: all 294 creatures have complete ledgers, each equal to the stored DP and Effective Level.
