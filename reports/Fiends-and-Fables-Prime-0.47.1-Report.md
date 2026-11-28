# Fiends & Fables Prime 0.47.1 — the provisional creatures recalculated

28 November 2026. Branch `feature/codex-el-0.47.1`, on top of `feature/codex-el-0.47.0`. Not merged to `main`, not released, not installed.

## What changed

Graham approved the twelve proposed Development Point values for components the Codex does not price. With those values fixed, 50 of the 68 creatures that 0.47.0 left at their printed EL now have a firm Codex result and take it. 18 remain at their printed EL.

Only these fields on each creature actor changed, and nothing else in the module:

- **EL-01** `system.gm.challenge`: 42 stored ELs changed from 0.47.0.
- **EL-02** `system.gm.dp`: the audited DP total, on firm creatures.
- **EL-03** `flags.fiends-and-fables-prime.codex`: the audit record, now counting approved-value components separately from estimates.
- **EL-05** `system.gm.challengeZero`: true on the 21 creatures whose EL is 0. Core 3.719.1 reads this as EL 0; older cores ignore it and still budget those creatures at their level.

No level, statistic, ability, item, effect, description, artwork or document ID changed. The verifier compares the pack with 0.46.2 row by row: 294 actor rows differ, each only in those fields, and the other 8,179 rows are identical.

## Result

| | Creatures |
|---|---|
| At a firm Codex EL | 276 |
| … raised from the printed EL | 175 |
| … lowered from the printed EL | 8 |
| … Codex EL equals the printed EL | 93 |
| At the printed EL, Codex result still provisional | 18 |
| Stored EL changed from 0.47.0 | 42 |
| EL above 20 | 30 |
| EL above 30 | 7 |
| EL 0 | 21 |

The highest ELs are Soul Shade 39, Dracoral 38, Guardian Dragon, Sovereign 36, Balor 34, Kraken 34, Draeglir Halya 32.

## The twelve approved values, as applied

"Lines" is the number of ledger lines across all 294 creatures that use the value.

| # | Component | Value | Lines | Creatures |
|---|---|---|---|---|
| 1 | Ability modifier beyond ±4 | +5 30, +6 39, +7 49, +8 60 (each further point one more than the last); −5 −11, then −2 a point | 116 | 72 |
| 2 | Casting on a class with no magic variant | +17 | 8 | 8 |
| 3 | Flat attack bonus against the construction rules | +2 per point; −1.5 per point of shortfall | 37 | 37 |
| 4 | Flat Defence bonus against the construction rules | +3 per point; −2 per point of shortfall | 46 | 46 |
| 5 | Saving-throw penalty against the construction rules | −1 per point | 52 | 48 |
| 6 | Incorporeal | +20 | 13 | 13 |
| 7 | High Magic | +10 | 15 | 15 |
| 8 | True dragon breath | +16 | 24 | 24 |
| 9 | Other damaging abilities with fixed dice (Chapter 8 §24 method) | spell value for the damage, plus the availability premium, +1 for 1 AP, +2 to +4 per condition rider | 61 | 58 |
| 10 | Secondary damage on a natural attack | +3 per d6 on one attack profile, maximum +10 | 81 | 81 |
| 11 | Resistance to all damage; resistance to magic | +18; +10 | 18 | 18 |
| 12 | Ranged natural attacks | base-damage table value +2 | 21 | 21 |


### Value 9: the individual results, for sign-off

Value 9 is a method, so each ability gets its own figure. These are the 56 figures the method produced. Change any of them and the creatures named are recalculated.

| Ability | DP | How the method arrived at it | Creatures |
|---|---|---|---|
| Acidic Spittle | 8 | 3d6 (average 10.5) as a spell-equivalent base +5; +3 Focus. | Ankheg |
| Acidic Spittle | 11 | 9d6 (average 31.5) as a spell-equivalent base +8; +3 Focus. | Ankheg, Queen |
| Aura of Ashes | 15 | 8d8 (average 36) as a spell-equivalent base +8; +7 constant aura. | Yulussil |
| Aura of Flames | 15 | 3d8+10 (average 23.5) as a spell-equivalent base +6; +7 constant aura; +2 condition riders. | Balor |
| Azur Aura | 9 | 1d4 (average 2.5) as a spell-equivalent base +3; +7 constant aura; -1 single target. | Azur |
| Banshee Wail | 12 | 8d10 (average 44) as a spell-equivalent base +9; +3 Focus. | Banshee, Banshee Dirge Singer |
| Breath Weapon | 9 | 2d6 (average 7) as a spell-equivalent base +4; +5 no stated limit: at will. | Air, Earth, Fire |
| Breath Weapon | 9 | 6d6 (average 21) as a spell-equivalent base +6; +3 Focus. | Akrexe |
| Breath Weapon | 16 | 21d6 (average 73.5) as a spell-equivalent base +13; +3 Focus. | Dracoral |
| Breath Weapon | 9 | 1d6 (average 3.5) as a spell-equivalent base +4; +5 no stated limit: at will. | Ice |
| Breath Weapon | 8 | 2d6 (average 7) as a spell-equivalent base +4; +5 no stated limit: at will; -1 single target. | Water |
| Cloud of Spores | 9 | 2d8 (average 9) as a spell-equivalent base +4; +3 Focus; +1 1 AP or free; -1 single target; +2 condition riders. | Vrock |
| Dance of Ruin | 10 | 4d12 (average 26) as a spell-equivalent base +7; +3 Focus. | Vrock |
| Darkness Unleashed | 15 | 10d10 (average 55) as a spell-equivalent base +11; +1 PP cost, no casting check; +3 condition riders. | Soul Shade |
| Deafening Screech | 12 | 5d10 (average 27.5) as a spell-equivalent base +7; +5 no stated limit: at will. | Mirneth |
| Death Throes | 12 | 20d8 (average 90) as a spell-equivalent base +13; -1 triggers once, on death. | Balor |
| Dream Weave Breath | 18 | 20d10 (average 110) as a spell-equivalent base +13; +5 no stated limit: at will. | Somnichan |
| Earth Drake Breath | 11 | 8d8 (average 36) as a spell-equivalent base +8; +3 Focus. | Earth Drake |
| Earthquake Stomp | 13 | 4d8+10 (average 28) as a spell-equivalent base +7; +5 no stated limit: at will; +1 condition riders. | Terradon |
| Electricity Breath | 13 | 9d6 (average 31.5) as a spell-equivalent base +8; +5 no stated limit: at will. | Behir |
| Envelop | 12 | 3d6 (average 10.5) as a spell-equivalent base +5; +5 no stated limit: at will; +1 1 AP or free; -1 single target; +2 condition riders. | Cloaker |
| Fiery Death | 6 | 8d6 (average 28) as a spell-equivalent base +7; -1 triggers once, on death. | Crimson Muck |
| Fiery Death | 4 | 3d6 (average 10.5) as a spell-equivalent base +5; -1 triggers once, on death. | Fire Primal - Emba |
| Fiery Death | 6 | 7d6 (average 24.5) as a spell-equivalent base +7; -1 triggers once, on death. | Fire Primal - Flaim |
| Fiery Death | 8 | 11d6 (average 38.5) as a spell-equivalent base +9; -1 triggers once, on death. | Fire Primal - Intheno |
| Fiery Death | 10 | 15d6 (average 52.5) as a spell-equivalent base +11; -1 triggers once, on death. | Fire Primal - Pyroclas |
| Fire Breath | 11 | 10d6 (average 35) as a spell-equivalent base +8; +3 Focus. | Inferno Spider |
| Flame Drake Breath | 12 | 9d8 (average 40.5) as a spell-equivalent base +9; +3 Focus. | Flame Drake |
| Forge Fire | 8 | 4d6 (average 14) as a spell-equivalent base +5; +3 Focus. | Angrenilir |
| Frost Drake Breath | 11 | 8d8 (average 36) as a spell-equivalent base +8; +3 Focus. | Frost Drake |
| Garlic Breath | 11 | 8d8 (average 36) as a spell-equivalent base +8; +3 Focus. | Sequoia Allium |
| Grave Touch | 8 | 1d6+1 (average 4.5) as a spell-equivalent base +4; +5 no stated limit: at will; -1 single target. | Mournkin |
| Iron Golem Breath | 10 | 4d10 (average 22) as a spell-equivalent base +6; +4 once per minute. | Iron Golem |
| Lightning Strike | 11 | 3d12 (average 19.5) as a spell-equivalent base +6; +5 no stated limit: at will. | Storm Giant, Storm Giant Shaman |
| Mandibles | 16 | 3d6 (average 10.5) as a spell-equivalent base +5; +5 no stated limit: at will; +1 1 AP or free; -1 single target; +6 condition riders. | Chuul |
| Molten Blood | 7 | 2d6 (average 7) as a spell-equivalent base +4; +3 automatic or reaction trigger; +1 1 AP or free; -1 single target. | Pyraquenil |
| Mountain's Wrath | 10 | 6d6 (average 21) as a spell-equivalent base +6; +3 Focus; +1 condition riders. | Gondathel |
| Necrotic Scream | 12 | 6d8 (average 27) as a spell-equivalent base +7; +5 no stated limit: at will. | Wrathmorta |
| Necrotic Spew | 18 | 13d8 (average 58.5) as a spell-equivalent base +11; +5 no stated limit: at will; +2 condition riders. | Blightborn |
| Nightray Breath | 13 | 8d8 (average 36) as a spell-equivalent base +8; +5 no stated limit: at will. | Nightray |
| Radiant Eyes | 7 | 2d6 (average 7) as a spell-equivalent base +4; +3 Focus. | Cherubim |
| Reactive Slime | 6 | 2d6 (average 7) as a spell-equivalent base +4; +3 automatic or reaction trigger; -1 single target. | Aroch |
| Screech | 9 | 4d10 (average 22) as a spell-equivalent base +6; +3 Focus. | Draeglir Aelin |
| Soul Eclipse | 13 | 6d6 (average 21) as a spell-equivalent base +6; +7 constant aura. | Soul Shade |
| Storm Drake Breath | 12 | 9d8 (average 40.5) as a spell-equivalent base +9; +3 Focus. | Storm Drake |
| Suffocate | 9 | 3d6 (average 10.5) as a spell-equivalent base +5; +5 no stated limit: at will; -1 single target. | Belkar |
| Suffocate | 10 | 5d6 (average 17.5) as a spell-equivalent base +6; +5 no stated limit: at will; -1 single target. | Belkar Storm Lord |
| Thorny Defence | 6 | 1d6 (average 3.5) as a spell-equivalent base +4; +3 automatic or reaction trigger; -1 single target. | Thornkin |
| Thunder Strike | 10 | 4d10 (average 22) as a spell-equivalent base +6; +3 Focus; +1 condition riders. | Storm Crow |
| Thundering Strike | 11 | 4d8 (average 18) as a spell-equivalent base +6; +5 no stated limit: at will. | Cloud Giant, Cloud Giant Shaman |
| Violet Spore | 14 | 10d6 (average 35) as a spell-equivalent base +8; +5 no stated limit: at will; -1 single target; +2 condition riders. | Oryceps |
| Watery Blast | 17 | 10d10+10 (average 65) as a spell-equivalent base +12; +5 no stated limit: at will. | Water Primal - Synarmi |
| Watery Blast | 14 | 6d10+6 (average 39) as a spell-equivalent base +9; +5 no stated limit: at will. | Water Primal - Tydal |
| Wind Lash | 10 | 3d12+6 (average 25.5) as a spell-equivalent base +7; +3 Focus. | Rumellor |
| Xithra | 9 | 8d6 (average 28) as a spell-equivalent base +7; +3 Focus; -1 single target. | Draeglir Halya |
| Xort Defence | 6 | 2d6 (average 7) as a spell-equivalent base +4; +3 automatic or reaction trigger; -1 single target. | Xort |


## Creatures whose stored EL changed from 0.47.0 (42)

| Creature | Level | Printed EL | 0.47.0 | 0.47.1 | Change from printed | DP | % of 250 | XPM |
|---|---|---|---|---|---|---|---|---|
| Fire Dragon, Sovereign | 18 | 21 | 21 | 30 | +9 | 576 | 230.4 | +0.7 |
| Dracoral | 20 | 30 | 30 | 38 | +8 | 700 | 280.0 | +0.9 |
| Guardian Dragon, Sovereign | 20 | 28 | 28 | 36 | +8 | 673.5 | 269.4 | +0.8 |
| Light Dragon, Sovereign | 17 | 20 | 20 | 27 | +7 | 573.5 | 229.4 | +0.6 |
| Balor | 20 | 28 | 28 | 34 | +6 | 613.5 | 245.4 | +0.7 |
| Guardian Dragon, Talon | 14 | 16 | 16 | 22 | +6 | 566 | 226.4 | +0.6 |
| Shade Wraith | 20 | 22 | 22 | 28 | +6 | 459 | 183.6 | +0.4 |
| Soul Shade | 22 | 33 | 33 | 39 | +6 | 641 | 256.4 | +0.8 |
| Cold Dragon, Sovereign | 16 | 20 | 20 | 25 | +5 | 573.5 | 229.4 | +0.6 |
| Shade Dragon, Talon | 13 | 14 | 14 | 19 | +5 | 481 | 192.4 | +0.5 |
| Vampire | 10 | 8 | 8 | 13 | +5 | 407.5 | 163.0 | +0.3 |
| Forest Dragon, Talon | 11 | 11 | 11 | 15 | +4 | 433.5 | 173.4 | +0.4 |
| Light Dragon, Talon | 11 | 11 | 11 | 15 | +4 | 463.5 | 185.4 | +0.4 |
| Snow Troll | 13 | 10 | 10 | 14 | +4 | 280.2 | 112.1 | +0.1 |
| Water Primal - Tydal | 11 | 8 | 8 | 12 | +4 | 277 | 110.8 | +0.1 |
| Yulussil | 20 | 34 | 34 | 30 | -4 | 480 | 192.0 | +0.5 |
| Banshee | 17 | 15 | 15 | 18 | +3 | 324 | 129.6 | +0.1 |
| Cave Dragon, Talon | 10 | 11 | 11 | 14 | +3 | 465 | 186.0 | +0.4 |
| Cold Dragon, Talon | 10 | 11 | 11 | 14 | +3 | 459 | 183.6 | +0.4 |
| Fire Dragon, Talon | 12 | 13 | 13 | 16 | +3 | 468.5 | 187.4 | +0.4 |
| Pyroral | 13 | 16 | 16 | 19 | +3 | 521.5 | 208.6 | +0.5 |
| Shade Walker | 14 | 16 | 16 | 19 | +3 | 428 | 171.2 | +0.4 |
| Shade Wing | 12 | 13 | 13 | 16 | +3 | 438 | 175.2 | +0.4 |
| Wraith | 10 | 9 | 9 | 12 | +3 | 366.5 | 146.6 | +0.2 |
| Banshee Dirge Singer | 17 | 18 | 18 | 20 | +2 | 364 | 145.6 | +0.2 |
| Clay Golem | 10 | 7 | 7 | 9 | +2 | 216.5 | 86.6 | -0.1 |
| Cloud Giant Shaman | 16 | 17 | 17 | 19 | +2 | 335 | 134.0 | +0.2 |
| Gondathel | 12 | 13 | 13 | 15 | +2 | 423.4 | 169.4 | +0.3 |
| Light Dragon, Scaleborn | 5 | 4 | 4 | 6 | +2 | 335 | 134.0 | +0.2 |
| Mountain Troll | 10 | 8 | 8 | 10 | +2 | 228.5 | 91.4 | 0 |
| Tenebrax | 6 | 5 | 5 | 7 | +2 | 336.1 | 134.4 | +0.2 |
| Werecat | 8 | 5 | 5 | 7 | +2 | 184 | 73.6 | -0.1 |
| Animus Statue, Giant | 6 | 4 | 4 | 5 | +1 | 207.5 | 83.0 | -0.1 |
| Ankheg, Queen | 9 | 7 | 7 | 8 | +1 | 222.8 | 89.1 | -0.1 |
| Cyclops | 5 | 5 | 5 | 4 | -1 | 194.5 | 77.8 | -0.1 |
| Dread Shadow | 8 | 6 | 6 | 7 | +1 | 222 | 88.8 | -0.1 |
| Fire Dragon, Scaleborn | 6 | 5 | 5 | 6 | +1 | 324 | 129.6 | +0.1 |
| Human Ghost | 5 | 4 | 4 | 5 | +1 | 303.5 | 121.4 | +0.1 |
| Lustrian Khrissk | 6 | 6 | 6 | 5 | -1 | 215.4 | 86.2 | -0.1 |
| Oceanidh Hunter | 6 | 6 | 6 | 5 | -1 | 188.4 | 75.4 | -0.1 |
| Thel | 10 | 12 | 12 | 13 | +1 | 419.5 | 167.8 | +0.3 |
| Xort | 8 | 6 | 6 | 7 | +1 | 180 | 72.0 | -0.1 |


8 more became firm at the EL they already held: Fire Giant Shaman (14), Hill Giant Shaman (7), Kobold Elite (2), Morndulir Soldier (4), Mournkin (5), Noxmortis (28), Triclops (16), Zylar (7).

## Still at the printed EL (18)

Each of these depends on a component outside the twelve.

| Creature | Level | Printed EL (stored) | Codex EL range | What it waits on |
|---|---|---|---|---|
| Aboleth Magi | 8 | 8 | 9–10 | Mucus Cloud (4 to 9); Affliction: Slime (3 to 8) |
| Archangel | 20 | 28 | 34–36 | Archangel Aura (6 to 12); Form Weapon, Greater (0 to 2); Archangel Blade (attack profile) (2 to 6) |
| Azur | 2 | 1 | 1–2 | Smithing Specialty (0 to 2) |
| Azure Muck | 8 | 6 | 6–7 | Affliction: Paralytic Venom (3 to 8) |
| Basilisk | 6 | 4 | 4–5 | Wise Skills (0 to 4); Petrifying Gaze (16 to 28) |
| Cloaker | 5 | 4 | 4–5 | Fast Healing 1 (1 to 6) |
| Earth Primal - Pebbal | 3 | 2 | 2–3 | Earth Glide (8 to 14); Earthbound (0 to 4) |
| Glimmerwick | 2 | 1 | 1–2 | Gleam-Dart Escape (2 to 5); Irritating Glamour (1 to 4); Luminous Aura (0 to 2); Prankster’s Cruelty (1 to 4) |
| Gorgon | 10 | 10 | 11–12 | Petrifying Breath (10 to 20) |
| Nightray | 8 | 9 | 9–10 | Regeneration 8 (Moonlight only) (conditional: estimate) (5 to 12) |
| Phoenix | 15 | 18 | 22–24 | Reborn from the Ashes (6 to 15) |
| Rumellor | 16 | 17 | 22–24 | Wind Rider (4 to 9) |
| Seraphim | 16 | 22 | 27–28 | Form Weapon (0 to 2); Seraphim Aura (6 to 12); Seraphim Greatsword (attack profile) (2 to 6) |
| Shade Stalker | 16 | 19 | 22–24 | Sneak Attack (6d6) (11.5 to 24); Immunity: death effects (3 to 8) |
| Somnichan | 20 | 28 | 36–38 | Aureate Resonance (6 to 12); Celestial Flight (2 to 6) |
| Stone Giant Shaman | 10 | 9 | 9–10 | Rock (attack profile) (4 to 8) |
| Stone Golem | 12 | 8 | 10–12 | Stone Golem Breath (7 to 14); Immunity: alteration (3 to 8) |
| Titan | 20 | 28 | 28–32 | All Metamagic Feats (24 to 72); Universal Divinity Repertoire (16 to 40); Elemental Blast (attack profile) (4 to 8) |


## Verification

- `node tools/codex-el-0.47.1.mjs` applied once; a second run and `--check` report no changes.
- `node tools/verify-codex-el-0.47.1.mjs <0.46.2 pack>`: PASS. Every Codex EL in the table is recomputed in the verifier from its DP by Chapter 9.
- `verify-rulings-0.46.1`: 171 passed. `verify-joint-audit-0.46.0`: 422 passed.
- Reference ledger regression suite: 15 tests pass.
- Not yet live-tested in Foundry.
