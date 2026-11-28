# Fiends & Fables Prime 0.47.2 — every creature at its Codex Effective Level

28 November 2026. Branch `feature/codex-el-0.47.2`, on top of `feature/codex-el-0.47.1`. Not merged to `main`, not released.

## What changed

Graham approved a second set of component values, 13 to 33, for the 18 creatures 0.47.1 held at their printed EL. All 18 now have a firm Codex result and store it; 13 of them change, and 5 were already at that EL. Every one of the 294 creatures now stores its Codex-derived EL and its audited DP total.

Only `system.gm.challenge`, `system.gm.dp` and the `flags.fiends-and-fables-prime.codex` audit record changed. The verifier compares the pack with 0.46.2 row by row: 294 actor rows differ, each only in the EL, DP, EL 0 marker and audit fields, and the other 8,179 rows are identical.

| | Creatures |
|---|---|
| At a firm Codex EL | 294 |
| … above the printed EL | 188 |
| … below the printed EL | 8 |
| … equal to the printed EL | 98 |
| EL above 20 | 33 |
| EL above 30 | 9 |
| EL 0 | 21 |

## The 18 creatures

| Creature | Level | Printed EL | 0.47.1 | 0.47.2 | Change from printed | DP | % of 250 | XPM |
|---|---|---|---|---|---|---|---|---|
| Aboleth Magi | 8 | 8 | 8 | 10 | +2 | 378 | 151.2 | +0.3 |
| Archangel | 20 | 28 | 28 | 34 | +6 | 623 | 249.2 | +0.7 |
| Azur | 2 | 1 | 1 | 1 | 0 | 224 | 89.6 | -0.1 |
| Azure Muck | 8 | 6 | 6 | 7 | +1 | 176 | 70.4 | -0.1 |
| Basilisk | 6 | 4 | 4 | 5 | +1 | 175 | 70.0 | -0.1 |
| Cloaker | 5 | 4 | 4 | 4 | 0 | 223 | 89.2 | -0.1 |
| Earth Primal - Pebbal | 3 | 2 | 2 | 2 | 0 | 220 | 88.0 | -0.1 |
| Glimmerwick | 2 | 1 | 1 | 1 | 0 | 224.5 | 89.8 | -0.1 |
| Gorgon | 10 | 10 | 10 | 11 | +1 | 322 | 128.8 | +0.1 |
| Nightray | 8 | 9 | 9 | 10 | +1 | 377.5 | 151.0 | +0.3 |
| Phoenix | 15 | 18 | 18 | 24 | +6 | 525.5 | 210.2 | +0.6 |
| Rumellor | 16 | 17 | 17 | 22 | +5 | 472.5 | 189.0 | +0.4 |
| Seraphim | 16 | 22 | 22 | 28 | +6 | 632 | 252.8 | +0.8 |
| Shade Stalker | 16 | 19 | 19 | 22 | +3 | 469 | 187.6 | +0.4 |
| Somnichan | 20 | 28 | 28 | 38 | +10 | 679.5 | 271.8 | +0.9 |
| Stone Giant Shaman | 10 | 9 | 9 | 10 | +1 | 227 | 90.8 | 0 |
| Stone Golem | 12 | 8 | 8 | 10 | +2 | 221.5 | 88.6 | -0.1 |
| Titan | 20 | 28 | 28 | 28 | 0 | 449.3 | 179.7 | +0.4 |


The values themselves, with their reasoning and the creatures that sit close to a band edge, are in `reports/Codex-Approved-Values-13-to-33.md`.

## Value 13 as applied

Value 13 is a rule, so here is what it gave each attack. None of the creatures already rated changed EL.

| Creature | Attack as recorded | DP | Reduction |
|---|---|---|---|
| Nocturnus | Soul Blast: 1d10+5, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Thornkin | Thorn Slash: 2d6 | 7.5 | 2d6 less 0 level bonus dice is 2d6 |
| Archangel | Archangel Blade: 5d8+13 | 7 | 5d8 less 3 level bonus dice and the flat modifier is 2d8 |
| Arcane Lich | Bony Hand: 1d8+5 | 5 | 1d8 less 0 level bonus dice and the flat modifier is 1d8 |
| Djinn | Wind Blast: 1d8+6, ranged | 6 | 1d8 less 0 level bonus dice and the flat modifier is 1d8 |
| Draeglir Halya | Xithra: 5d6, ranged | 8 | 5d6 less 3 level bonus dice is 2d6 |
| Violith | Spines: 1d6+3, ranged | 5 | 1d6 less 0 level bonus dice and the flat modifier is 1d6 |
| Frost Giant Shaman | Rock: 1d10+7, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Guardian | Guardian Mace: 1d8+4 | 4 | 1d8 less 0 level bonus dice and the flat modifier is 1d8 |
| Cloud Giant Shaman | Rock: 1d12+8, ranged | 8 | 1d12 less 0 level bonus dice and the flat modifier is 1d12 |
| Draeglir Aelin | Screech: 3d10, ranged | 10 | 3d10 less 1 level bonus die is 2d10 |
| Fire Primal - Pyroclas | Fiery Blast: 1d8-1, ranged | 6 | 1d8 less 0 level bonus dice and the flat modifier is 1d8 |
| Titan | Elemental Blast: 3d8, ranged | 6 | 3d8 less 2 level bonus dice is 1d8 |
| Dusky Muck | Acidic Spit: 3d6-5, ranged | 11 | 3d6 less 0 level bonus dice and the flat modifier is 3d6 |
| Crimson Muck | Molten Spit: 3d6, ranged | 8 | 3d6 less 1 level bonus die is 2d6 |
| Storm Giant Shaman | Rock: 1d10+8, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Earth Primal - Aerph | Rock: 1d10-2, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Seraphim | Seraphim Greatsword: 4d8+10 | 7 | 4d8 less 2 level bonus dice and the flat modifier is 2d8 |
| Hill Giant Shaman | Rock: 1d10+6, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Fire Primal - Flaim | Fiery Blast: 1d5, ranged | 5 | 1d5 less 0 level bonus dice is 1d5 |
| Soul Shade | Soul Claws: 1d16+4 | 9 | 1d16 less 0 level bonus dice and the flat modifier is 1d16 |
| Soul Shade | Shadowy Tendril: 1d10+7 | 6 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Sequoia Allium | Vine: 1d12+4 | 6 | 1d12 less 0 level bonus dice and the flat modifier is 1d12 |
| Draeglir Tyel | Shadowblade: 1d6-1, ranged | 6 | 1d6 less 0 level bonus dice and the flat modifier is 1d6 |
| Stone Giant Shaman | Rock: 1d10+6, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |
| Fire Giant Shaman | Rock: 1d10+7, ranged | 7 | 1d10 less 0 level bonus dice and the flat modifier is 1d10 |


**One difference from the approved table.** I told you the Titan's Elemental Blast reduced to 2d8. The module records it as 3d8, which the rule reduces to 1d8, so it is +6 with range and the Titan's total is 449.3 DP, not 452.3. Its EL is 28 either way.

## Estimates that remain

97 creatures still have at least one ledger line that is my estimate and not a Codex or approved value (Swarm, Shift Form, Animal Empathy and similar). None of them can move its creature's EL: each EL is the same at the low and high end of every remaining estimate. They matter only if the Codex is to publish a value for everything.

## Verification

- `node tools/codex-el-0.47.2.mjs` applied once; `--check` then reports no changes.
- `node tools/verify-codex-el-0.47.2.mjs <0.46.2 pack>`: PASS, 294 at a firm Codex EL. Every EL is recomputed in the verifier from its DP by Chapter 9.
- `verify-rulings-0.46.1`: 171 passed. `verify-joint-audit-0.46.0`: 422 passed.
- Not yet live-tested in Foundry.

## Installing

Shut Foundry down, delete `Data/modules/fiends-and-fables-prime`, then unzip. Copying over the old folder while Foundry is open left a mixed pack when 0.47.1 was first installed.
