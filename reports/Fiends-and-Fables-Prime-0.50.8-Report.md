# Fiends & Fables Prime 0.50.8

28 December 2026.

Graham asked for the Effective Level of every creature to be recalculated with the updated TRG Prime Codex. All 294 stored figures already equalled the Codex's, in the source and in the installed compendium. Checking whether the Codex counted everything found one thing it left out: a built-in Initiative bonus beyond Dexterity, Wisdom and feats. He ruled that a bonus counts at 2 DP for each +5 and a penalty earns no credit (Codex 3.18, Chapter 10).

| Creature | Level | Initiative bonus | DP | EL |
| --- | --- | --- | --- | --- |
| Athach | 12 | +5 | 251.8 to 253.8 | 12 |
| Clay Golem | 10 | +20 | 216.5 to 224.5 | 9 |
| Cockatrice | 3 | +5 | 133.5 to 135.5 | 2 |
| Cold Dragon, Sovereign | 16 | +15 | 573.5 to 579.5 | **25 to 27** |
| Cold Dragon, Talon | 10 | +10 | 459 to 463 | 14 |
| Earth Primal - Aerph | 15 | +5 | 365 to 367 | 18 |
| Fancalia | 10 | +20 | 401 to 409 | 13 |
| Guardian Dragon, Talon | 14 | +10 | 566 to 570 | 22 |
| Kobold Elite | 4 | +5 | 121.5 to 123.5 | 2 |
| Mummy | 7 | +5 | 208.8 to 210.8 | 6 |
| Oryceps | 4 | +30 | 168 to 180 | 3 |
| Shade Dragon, Talon | 13 | +10 | 481 to 485 | 19 |

- Ten creatures have an Initiative penalty, and nothing changes for them.
- **Dragon advancement** gives the same results as before. On four published dragons the bonus is on the Dragon Advancement ability, which advancing replaces, so its DP is not carried forward.
- **The compendium filter** reads `data/creature-type-index.json`, which was not rebuilt in 0.50.4. Glimmerwick now shows EL 2 (was 1) and Oceanidh Hunter EL 4 (was 5).
- No statistic, ability, item or ID changes.

`tools/initiative-0.50.8.mjs` (idempotent; `--check`) and `tools/verify-initiative-0.50.8.mjs`, which also checks the filter's index against the pack.
