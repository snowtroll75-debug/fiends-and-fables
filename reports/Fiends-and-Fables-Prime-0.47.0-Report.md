# Fiends & Fables Prime 0.47.0 — Effective Levels from the balance audit

28 November 2026. Branch `feature/codex-el-0.47.0` from `main` at 0.46.2 (759506f). Not pushed, not released, not installed.

## What changed

Only these fields on each creature actor, and nothing else in the module:

- **EL-01** `system.gm.challenge`, the Effective Level that the core encounter tools read.
- **EL-02** `system.gm.dp`, the audited Development Point total (firm creatures only).
- **EL-03** `flags.fiends-and-fables-prime.codex`, the audit record: DP and its range, percentage of the 250-DP benchmark, XPM, Codex EL and its range, and whether it was applied.
- **EL-04** Flame Drake: the recorded published EL is 8, as Fiends & Fables 3.0 prints (it was 9).

No level, statistic, ability, item, effect, description, artwork or document ID changed. The verifier compares the pack with 0.46.2 row by row: 294 actor rows differ, each only in those fields, and the other 8,179 rows are identical.

## Graham's decisions applied

1. Creatures whose Codex-derived EL is firm take that EL. "Firm" means the EL is the same at the low and high end of every estimate in the audit ledger.
2. Creature Class feats are free (0 DP), like a PC's scheduled Class feats.
3. The Codex's open-ended XP Multiplier bands are followed, however high the EL.
4. The eight creatures that Fiends & Fables 3.0 does not print (six Giant Shamans, Banshee Dirge Singer, Belkar Storm Lord) are additions and stay.

## Result

| | Creatures |
|---|---|
| At a firm Codex EL | 226 |
| … raised from the printed EL | 137 |
| … lowered from the printed EL | 4 |
| … Codex EL equals the printed EL | 85 |
| At the printed EL, Codex result provisional | 68 |
| … of which the stored field was wrong and now holds the printed EL | 32 |
| Stored field changed in all | 198 |
| EL above 20 | 27 |

## Known limit: EL 0

Core reads a 0 in the field as blank and uses the creature's level. 21 level-1 creatures have EL 0 and are therefore still budgeted as EL 1: Air, Bat Swarm, Dancing Broom, Eagle, Earth, Fire, Flame Beetle, Giant Gecko, Giant Rat, Giant Spider, Goblin Warrior, Guard Dog, Ice, Kobold Sneak, Lynxara, Raven, Riding Dog, Skeleton Warrior, Viper, Water, Zombie, Human. This needs a core change (an explicit 0 distinct from blank); the module cannot fix it.

## Verification

- `node tools/codex-el-0.47.0.mjs` applied once; a second run and `--check` report no changes.
- `node tools/verify-codex-el-0.47.0.mjs <0.46.2 pack>`: PASS. Every Codex EL in the table is recomputed in the verifier from its DP by Chapter 9.
- `verify-rulings-0.46.1`: 171 passed. `verify-joint-audit-0.46.0`: 422 passed.
- Not live-tested in Foundry. The post-install check is still owed: open three creatures, confirm the EL on the GM tab, and add them to a Party sheet encounter.

## Creatures re-rated (141)

| Creature | Level | Printed EL | Was stored | New EL | Change from printed | DP | % of 250 | XPM |
|---|---|---|---|---|---|---|---|---|
| Cave Dragon, Sovereign | 16 | 20 | blank | 27 | +7 | 592 | 236.8 | +0.7 |
| Forest Dragon, Sovereign | 17 | 20 | blank | 27 | +7 | 537.5 | 215.0 | +0.6 |
| Sea Dragon, Sovereign | 16 | 20 | blank | 27 | +7 | 582.5 | 233.0 | +0.7 |
| Kraken | 20 | 28 | blank | 34 | +6 | 597 | 238.8 | +0.7 |
| Shade Dragon, Mature | 19 | 24 | blank | 30 | +6 | 563 | 225.2 | +0.6 |
| Air Primal - Tempast | 15 | 13 | 6 | 18 | +5 | 345 | 138.0 | +0.2 |
| Draeglir Vyair | 14 | 16 | 4 | 21 | +5 | 487.5 | 195.0 | +0.5 |
| Earth Primal - Aerph | 15 | 13 | 6 | 18 | +5 | 364 | 145.6 | +0.2 |
| Mortivor | 14 | 16 | 16 | 21 | +5 | 500 | 200.0 | +0.5 |
| Nubifor | 15 | 19 | 6 | 24 | +5 | 572 | 228.8 | +0.6 |
| Obsidral | 15 | 13 | 4 | 18 | +5 | 338 | 135.2 | +0.2 |
| Air Primal - Stourm | 11 | 8 | 6 | 12 | +4 | 292 | 116.8 | +0.1 |
| Draeglir Halya | 20 | 28 | 4 | 32 | +4 | 568.5 | 227.4 | +0.6 |
| Earth Primal - Maoton | 11 | 8 | 6 | 12 | +4 | 299 | 119.6 | +0.1 |
| Fire Primal - Pyroclas | 15 | 12 | 6 | 16 | +4 | 287 | 114.8 | +0.1 |
| Reaver | 20 | 28 | 28 | 32 | +4 | 553 | 221.2 | +0.6 |
| Roc | 15 | 12 | 4 | 16 | +4 | 276.3 | 110.5 | +0.1 |
| Terradon | 14 | 11 | 11 | 15 | +4 | 297.5 | 119.0 | +0.1 |
| Water Primal - Synarmi | 15 | 12 | 6 | 16 | +4 | 308.8 | 123.5 | +0.1 |
| Animus Colossus | 12 | 10 | 10 | 13 | +3 | 310.5 | 124.2 | +0.1 |
| Cave Troll | 11 | 8 | 8 | 11 | +3 | 243.4 | 97.4 | 0 |
| Cloud Giant | 16 | 14 | 14 | 17 | +3 | 288 | 115.2 | +0.1 |
| Eclipse | 15 | 18 | 18 | 21 | +3 | 438 | 175.2 | +0.4 |
| Fire Primal - Intheno | 11 | 8 | 6 | 11 | +3 | 250 | 100.0 | 0 |
| Hantya | 13 | 15 | 16 | 18 | +3 | 463.5 | 185.4 | +0.4 |
| Iron Golem | 14 | 11 | 11 | 14 | +3 | 239.5 | 95.8 | 0 |
| Khavar | 15 | 19 | 16 | 22 | +3 | 513.5 | 205.4 | +0.5 |
| Laeleth | 14 | 11 | 11 | 14 | +3 | 249 | 99.6 | 0 |
| Magnuslamnia | 14 | 11 | 4 | 14 | +3 | 244 | 97.6 | 0 |
| Marilith | 17 | 22 | 16 | 25 | +3 | 497 | 198.8 | +0.5 |
| Mirneth | 11 | 8 | 8 | 11 | +3 | 268 | 107.2 | 0 |
| Mountain Serpent | 11 | 8 | 8 | 11 | +3 | 253 | 101.2 | 0 |
| Nightmare Lord | 12 | 13 | 6 | 16 | +3 | 443 | 177.2 | +0.4 |
| Phasmus | 14 | 12 | 6 | 15 | +3 | 280 | 112.0 | +0.1 |
| Sea Dragon, Talon | 10 | 11 | blank | 14 | +3 | 445.5 | 178.2 | +0.4 |
| Sequoia Allium | 12 | 10 | 4 | 13 | +3 | 304 | 121.6 | +0.1 |
| Storm Giant | 18 | 18 | 18 | 21 | +3 | 349 | 139.6 | +0.2 |
| Wrathmorta | 12 | 13 | 13 | 16 | +3 | 448.5 | 179.4 | +0.4 |
| Air Primal - Gayl | 7 | 5 | 6 | 7 | +2 | 251 | 100.4 | 0 |
| Athach | 12 | 10 | 10 | 12 | +2 | 251.8 | 100.7 | 0 |
| Belkar Storm Lord | 10 | 10 | 10 | 12 | +2 | 339.5 | 135.8 | +0.2 |
| Crimson Muck | 12 | 8 | 8 | 10 | +2 | 197 | 78.8 | -0.1 |
| Earth Primal - Stown | 7 | 5 | 6 | 7 | +2 | 259 | 103.6 | 0 |
| Elephant | 8 | 5 | 4 | 7 | +2 | 202 | 80.8 | -0.1 |
| Fire Giant | 14 | 12 | 12 | 14 | +2 | 243.5 | 97.4 | 0 |
| Flame Drake | 9 | 8 | 4 | 10 | +2 | 342.5 | 137.0 | +0.2 |
| Flesh Golem | 8 | 5 | 5 | 7 | +2 | 182.5 | 73.0 | -0.1 |
| Flying Rug | 7 | 4 | 4 | 6 | +2 | 182.5 | 73.0 | -0.1 |
| Frost Giant | 12 | 8 | 8 | 10 | +2 | 215 | 86.0 | -0.1 |
| Guardian | 10 | 11 | 11 | 13 | +2 | 410 | 164.0 | +0.3 |
| Guardian Dragon, Hatchling | 8 | 8 | blank | 10 | +2 | 403 | 161.2 | +0.3 |
| Hill Troll | 8 | 5 | 5 | 7 | +2 | 188.7 | 75.5 | -0.1 |
| Inferno Spider | 10 | 7 | 7 | 9 | +2 | 213.5 | 85.4 | -0.1 |
| Mammoth | 11 | 7 | 4 | 9 | +2 | 219.2 | 87.7 | -0.1 |
| Marid | 10 | 11 | 4 | 13 | +2 | 383 | 153.2 | +0.3 |
| Nightmare | 7 | 7 | 6 | 9 | +2 | 400 | 160.0 | +0.3 |
| Nocturnus | 10 | 12 | 12 | 14 | +2 | 462 | 184.8 | +0.4 |
| Queldor | 8 | 8 | 8 | 10 | +2 | 391 | 156.4 | +0.3 |
| River Troll | 9 | 7 | 7 | 9 | +2 | 243.6 | 97.4 | 0 |
| Salamander | 7 | 5 | 4 | 7 | +2 | 231.5 | 92.6 | 0 |
| Smilodon | 8 | 5 | 7 | 7 | +2 | 176.5 | 70.6 | -0.1 |
| Titasuchus | 10 | 8 | 7 | 10 | +2 | 234 | 93.6 | 0 |
| Vrock | 12 | 13 | 13 | 15 | +2 | 388.5 | 155.4 | +0.3 |
| Water Primal - Waive | 7 | 5 | 6 | 7 | +2 | 228 | 91.2 | 0 |
| Wysp | 7 | 5 | 5 | 7 | +2 | 299 | 119.6 | +0.1 |
| Wyvern | 7 | 5 | 4 | 7 | +2 | 252.5 | 101.0 | 0 |
| Aboleth | 8 | 8 | 8 | 9 | +1 | 346 | 138.4 | +0.2 |
| Angrenilir | 8 | 8 | 4 | 9 | +1 | 333.5 | 133.4 | +0.2 |
| Ape Lord | 8 | 6 | 6 | 7 | +1 | 200 | 80.0 | -0.1 |
| Arcane Lich | 15 | 19 | blank | 18 | -1 | 359 | 143.6 | +0.2 |
| Aroch | 7 | 7 | 16 | 8 | +1 | 332.5 | 133.0 | +0.2 |
| Avoral | 9 | 10 | 10 | 11 | +1 | 415.8 | 166.3 | +0.3 |
| Behir | 8 | 7 | 7 | 8 | +1 | 295 | 118.0 | +0.1 |
| Belkar | 6 | 5 | 5 | 6 | +1 | 293.5 | 117.4 | +0.1 |
| Blightborn | 13 | 14 | 14 | 15 | +1 | 334.5 | 133.8 | +0.2 |
| Bulette | 8 | 7 | 7 | 8 | +1 | 242 | 96.8 | 0 |
| Camel | 3 | 1 | 1 | 2 | +1 | 133 | 53.2 | -0.2 |
| Cave Dragon, Scaleborn | 4 | 3 | blank | 4 | +1 | 322.5 | 129.0 | +0.1 |
| Cheetah | 3 | 1 | 7 | 2 | +1 | 125.5 | 50.2 | -0.2 |
| Cherubim | 2 | 1 | 1 | 2 | +1 | 276 | 110.4 | +0.1 |
| Chuul | 8 | 7 | 8 | 8 | +1 | 243.7 | 97.5 | 0 |
| Constrictor | 6 | 4 | 4 | 5 | +1 | 182 | 72.8 | -0.1 |
| Crocodile | 4 | 2 | 7 | 3 | +1 | 151 | 60.4 | -0.2 |
| Cursarion | 5 | 6 | 6 | 7 | +1 | 435 | 174.0 | +0.4 |
| Dao | 7 | 7 | 4 | 8 | +1 | 354 | 141.6 | +0.2 |
| Djinn | 8 | 8 | 4 | 9 | +1 | 362 | 144.8 | +0.2 |
| Draeglir Tyel | 9 | 10 | 4 | 11 | +1 | 418.5 | 167.4 | +0.3 |
| Druhari | 6 | 4 | 4 | 5 | +1 | 183.5 | 73.4 | -0.1 |
| Dryad | 4 | 3 | 4 | 4 | +1 | 256 | 102.4 | 0 |
| Earth Drake | 8 | 8 | 4 | 9 | +1 | 340.5 | 136.2 | +0.2 |
| Efreet | 9 | 9 | 4 | 10 | +1 | 365 | 146.0 | +0.2 |
| Fancalia | 10 | 12 | 6 | 13 | +1 | 401 | 160.4 | +0.3 |
| Feloral | 2 | 1 | 1 | 2 | +1 | 289.5 | 115.8 | +0.1 |
| Fire Primal - Flaim | 7 | 5 | 6 | 6 | +1 | 209 | 83.6 | -0.1 |
| Forest Dragon, Scaleborn | 5 | 4 | blank | 5 | +1 | 315 | 126.0 | +0.1 |
| Forest Troll | 7 | 6 | 6 | 7 | +1 | 257.5 | 103.0 | 0 |
| Frost Drake | 8 | 7 | 4 | 8 | +1 | 317 | 126.8 | +0.1 |
| Frost Giant Shaman | 12 | 11 | 11 | 12 | +1 | 243 | 97.2 | 0 |
| Frostsnarl | 11 | 11 | 11 | 12 | +1 | 320 | 128.0 | +0.1 |
| Giant Eagle | 8 | 5 | 4 | 6 | +1 | 171.5 | 68.6 | -0.2 |
| Giant Frilled Lizard | 5 | 3 | blank | 4 | +1 | 176 | 70.4 | -0.1 |
| Goblin Elite | 4 | 2 | 2 | 3 | +1 | 146 | 58.4 | -0.2 |
| Golden Muck | 10 | 8 | 8 | 9 | +1 | 188 | 75.2 | -0.1 |
| Gravhek | 8 | 9 | 9 | 10 | +1 | 418.5 | 167.4 | +0.3 |
| Grey Spider | 7 | 5 | 5 | 6 | +1 | 205 | 82.0 | -0.1 |
| Gryphon | 6 | 4 | 4 | 5 | +1 | 189.5 | 75.8 | -0.1 |
| Huanling | 8 | 7 | 7 | 8 | +1 | 273.5 | 109.4 | 0 |
| Jann | 6 | 5 | 4 | 6 | +1 | 269 | 107.6 | 0 |
| Kothorn | 5 | 3 | 3 | 4 | +1 | 156 | 62.4 | -0.2 |
| Leopard | 4 | 2 | 7 | 3 | +1 | 150.5 | 60.2 | -0.2 |
| Luporal | 6 | 6 | 6 | 7 | +1 | 383 | 153.2 | +0.3 |
| Manticore | 8 | 6 | 6 | 7 | +1 | 220.5 | 88.2 | -0.1 |
| Marshlight | 9 | 9 | 9 | 10 | +1 | 338 | 135.2 | +0.2 |
| Mummy | 7 | 5 | 5 | 6 | +1 | 208.8 | 83.5 | -0.1 |
| Nettlehide | 9 | 9 | 6 | 10 | +1 | 367 | 146.8 | +0.2 |
| Nixie | 1 | 0 | 6 | 1 | +1 | 228 | 91.2 | 0 |
| Ochre Jelly | 6 | 4 | 6 | 5 | +1 | 202 | 80.8 | -0.1 |
| Oryceps | 4 | 2 | 6 | 3 | +1 | 168 | 67.2 | -0.2 |
| Pegasus | 4 | 3 | 6 | 4 | +1 | 245 | 98.0 | 0 |
| Pixie | 5 | 4 | 6 | 5 | +1 | 257.5 | 103.0 | 0 |
| Quasit | 1 | 0 | 16 | 1 | +1 | 258.5 | 103.4 | 0 |
| Sea Dragon, Scaleborn | 4 | 3 | blank | 4 | +1 | 317.5 | 127.0 | +0.1 |
| Shade Dragon, Scaleborn | 7 | 7 | blank | 8 | +1 | 354.5 | 141.8 | +0.2 |
| Shambler | 6 | 5 | 4 | 6 | +1 | 226 | 90.4 | 0 |
| Shark | 4 | 2 | 4 | 3 | +1 | 158 | 63.2 | -0.2 |
| Skeleton Champion | 4 | 4 | 4 | 3 | -1 | 200.1 | 80.0 | -0.1 |
| Skeleton Warrior | 1 | 1 | 1 | 0 | -1 | 182.9 | 73.2 | -0.1 |
| Spectre | 7 | 6 | 6 | 7 | +1 | 265 | 106.0 | 0 |
| Storm Drake | 9 | 9 | 4 | 10 | +1 | 338.5 | 135.4 | +0.2 |
| Storm Giant Shaman | 18 | 20 | 20 | 21 | +1 | 355 | 142.0 | +0.2 |
| Succubus | 8 | 9 | 16 | 10 | +1 | 414.5 | 165.8 | +0.3 |
| Titan Hound | 5 | 3 | 4 | 4 | +1 | 149 | 59.6 | -0.2 |
| Unicorn | 10 | 12 | 12 | 13 | +1 | 397 | 158.8 | +0.3 |
| Violith | 3 | 2 | 2 | 3 | +1 | 298 | 119.2 | +0.1 |
| Virtue | 6 | 6 | 6 | 7 | +1 | 389 | 155.6 | +0.3 |
| Werebat | 3 | 3 | 3 | 2 | -1 | 179.5 | 71.8 | -0.1 |
| Werebear | 6 | 4 | 4 | 5 | +1 | 193.4 | 77.4 | -0.1 |
| Wereraven | 7 | 5 | 5 | 6 | +1 | 192.8 | 77.1 | -0.1 |
| Wight | 6 | 5 | 5 | 6 | +1 | 272.2 | 108.9 | 0 |
| Wood Golem | 6 | 4 | 4 | 5 | +1 | 187.5 | 75.0 | -0.1 |
| Wulve | 4 | 2 | 2 | 3 | +1 | 161 | 64.4 | -0.2 |


## Creatures left at the printed EL while their Codex result is provisional (68)

| Creature | Level | Printed EL (stored now) | Was stored | Codex EL range | DP range | Estimated components |
|---|---|---|---|---|---|---|
| Aboleth Magi | 8 | 8 | 8 | 9–10 | 374–384 | 2 |
| Animus Statue, Giant | 6 | 4 | 4 | 5–6 | 203.5–225.5 | 4 |
| Ankheg, Queen | 9 | 7 | 7 | 8–9 | 216.8–230.8 | 3 |
| Archangel | 20 | 28 | 28 | 34–36 | 601–628 | 7 |
| Azur | 2 | 1 | 1 | 1–2 | 220–228 | 2 |
| Azure Muck | 8 | 6 | 6 | 6–7 | 174–179 | 1 |
| Balor | 20 | 28 | 16 | 32–36 | 573–632 | 8 |
| Banshee | 17 | 15 | 15 | 18–20 | 296.5–341.5 | 5 |
| Banshee Dirge Singer | 17 | 18 | 18 | 20–22 | 336.5–381.5 | 5 |
| Basilisk | 6 | 4 | 4 | 4–5 | 168–188 | 4 |
| Cave Dragon, Talon | 10 | 11 | blank | 14–15 | 452.5–481.5 | 3 |
| Clay Golem | 10 | 7 | 7 | 9–10 | 212.5–234.5 | 4 |
| Cloaker | 5 | 4 | 8 | 4–5 | 217–230 | 2 |
| Cloud Giant Shaman | 16 | 17 | 17 | 17–19 | 312–349 | 3 |
| Cold Dragon, Sovereign | 16 | 20 | blank | 25–27 | 561–590 | 3 |
| Cold Dragon, Talon | 10 | 11 | blank | 14–15 | 446.5–475.5 | 3 |
| Cyclops | 5 | 5 | 7 | 4–5 | 166–226 | 5 |
| Dracoral | 20 | 30 | 30 | 36–38 | 657–712 | 9 |
| Dread Shadow | 8 | 6 | 4 | 7–8 | 214–236 | 2 |
| Earth Primal - Pebbal | 3 | 2 | 6 | 2–3 | 216–226 | 2 |
| Fire Dragon, Scaleborn | 6 | 5 | blank | 6–7 | 311.5–340.5 | 3 |
| Fire Dragon, Sovereign | 18 | 21 | blank | 28–30 | 558.5–595.5 | 5 |
| Fire Dragon, Talon | 12 | 13 | blank | 16–18 | 456–485 | 3 |
| Fire Giant Shaman | 14 | 14 | 14 | 14–15 | 245.5–278.5 | 4 |
| Forest Dragon, Talon | 11 | 11 | blank | 14–15 | 425–444 | 4 |
| Glimmerwick | 2 | 1 | 1 | 1–2 | 213.5–238.5 | 5 |
| Gondathel | 12 | 13 | 4 | 15–16 | 420.4–426.4 | 1 |
| Gorgon | 10 | 10 | 10 | 11–12 | 316–328 | 2 |
| Guardian Dragon, Sovereign | 20 | 28 | blank | 36–38 | 656–693 | 6 |
| Guardian Dragon, Talon | 14 | 16 | blank | 22–23 | 553.5–582.5 | 3 |
| Hill Giant Shaman | 8 | 7 | 7 | 6–7 | 168–184 | 2 |
| Human Ghost | 5 | 4 | 4 | 5–6 | 278.5–339.5 | 8 |
| Kobold Elite | 4 | 2 | 2 | 2–3 | 112–129 | 3 |
| Light Dragon, Scaleborn | 5 | 4 | blank | 5–6 | 322.5–351.5 | 3 |
| Light Dragon, Sovereign | 17 | 20 | blank | 27–28 | 556.5–594.5 | 5 |
| Light Dragon, Talon | 11 | 11 | blank | 15–16 | 448–483 | 5 |
| Lustrian Khrissk | 6 | 6 | 6 | 5–6 | 190.9–240.9 | 4 |
| Morndulir Soldier | 6 | 4 | 4 | 4–5 | 163.4–179.4 | 3 |
| Mountain Troll | 10 | 8 | 8 | 9–10 | 216–238 | 4 |
| Mournkin | 6 | 5 | 5 | 4–5 | 164–212 | 4 |
| Nightray | 8 | 9 | 6 | 9–10 | 370.5–385.5 | 2 |
| Noxmortis | 18 | 28 | 28 | 27–28 | 517.5–531.5 | 3 |
| Oceanidh Hunter | 6 | 6 | 6 | 4–5 | 165.9–215.9 | 5 |
| Phoenix | 15 | 18 | 6 | 22–24 | 504.5–536.5 | 4 |
| Pyroral | 13 | 16 | 16 | 19–20 | 514.5–525.5 | 2 |
| Rumellor | 16 | 17 | 4 | 22–24 | 466–480 | 3 |
| Seraphim | 16 | 22 | 22 | 27–28 | 616–636 | 7 |
| Shade Dragon, Talon | 13 | 14 | blank | 18–19 | 474.5–487.5 | 2 |
| Shade Stalker | 16 | 19 | 4 | 22–24 | 438.5–503 | 8 |
| Shade Walker | 14 | 16 | 4 | 18–19 | 417–450 | 4 |
| Shade Wing | 12 | 13 | 4 | 15–16 | 422–462 | 6 |
| Shade Wraith | 20 | 22 | 4 | 28–30 | 448–477 | 3 |
| Snow Troll | 13 | 10 | 10 | 13–14 | 257.7–292.7 | 5 |
| Somnichan | 20 | 28 | 6 | 36–38 | 647.5–689.5 | 5 |
| Soul Shade | 22 | 33 | 4 | 37–39 | 603–669 | 8 |
| Stone Giant Shaman | 10 | 9 | 9 | 9–10 | 214–233 | 2 |
| Stone Golem | 12 | 8 | 8 | 10–12 | 214.5–245.5 | 5 |
| Tenebrax | 6 | 5 | 5 | 6–7 | 318.6–358.6 | 6 |
| Thel | 10 | 12 | 16 | 13–14 | 403–444 | 5 |
| Titan | 20 | 28 | 28 | 26–32 | 423.8–570.8 | 8 |
| Triclops | 14 | 16 | 7 | 15–16 | 300.6–370.6 | 5 |
| Vampire | 10 | 8 | 8 | 13–14 | 386.5–425.5 | 7 |
| Water Primal - Tydal | 11 | 8 | 6 | 11–12 | 272–283 | 2 |
| Werecat | 8 | 5 | 5 | 6–7 | 173.5–197.5 | 6 |
| Wraith | 10 | 9 | 9 | 12–13 | 349.5–391.5 | 4 |
| Xort | 8 | 6 | 6 | 6–7 | 171–191 | 5 |
| Yulussil | 20 | 34 | 4 | 28–30 | 457.5–486.5 | 4 |
| Zylar | 8 | 7 | 7 | 6–7 | 158.3–219.3 | 7 |

