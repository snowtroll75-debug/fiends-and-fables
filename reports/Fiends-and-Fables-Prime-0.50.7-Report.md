# Fiends & Fables Prime 0.50.7

28 December 2026. Not released.

Found by the TRG Prime Codex 0.28.0 when advancing a creature: seven casters had a Primary caster's class table, except on the row of their own level. The Hill Giant Shaman's gave Caster Level 7 at 7th, 4 at 8th and 9 at 9th. Asked which progression they should have, Graham answered "Primary" (28 December 2026).

| Creature | Caster Level | Spellcraft | PP printed | PP in play before | PP now |
| --- | --- | --- | --- | --- | --- |
| Banshee Dirge Singer | 12 to 17 | +17 to +22 | 50 | 105 | 73 |
| Cloud Giant Shaman | 12 to 16 | +18 to +22 | 53 | 112 | 70 |
| Fire Giant Shaman | 8 to 14 | +13 to +21 | 37 | 81 | 63 |
| Frost Giant Shaman | 6 to 12 | +11 to +18 | 30 | 66 | 54 |
| Hill Giant Shaman | 4 to 8 | +8 to +12 | 20 | 44 | 36 |
| Stone Giant Shaman | 8 to 10 | +12 to +14 | 36 | 76 | 44 |
| Storm Giant Shaman | 14 to 18 | +20 to +24 | 62 | 130 | 78 |

- The row takes the table's own Caster Level, Base Spell Bonus and Power Points (4 a level); the actor's Caster Level follows it. The core adds the casting ability to the Power Points, as for every class caster.
- **Power Points were counted twice.** The printed figure was in the class row and in the actor's own base, so the core added both.
- The repertoire card's maximum PP was the Caster Level on all seven, and still is. **The number of spells is as printed**: Chapter 8 of the Codex would give a Primary caster 4 for each Caster Level.
- The printed figures stay in the notes and in `published.variantMagic`.
- No Development Points or Effective Level change: the Codex ledger gives the same totals before and after.

`tools/primary-casters-0.50.7.mjs` (idempotent; `--check`) and `tools/verify-primary-casters-0.50.7.mjs`. The Spellcraft and Power Points above were read from the core (TRG Prime 3.721.106 in world "Test") on unsaved copies carrying the same change. The rebuilt compendium itself has not been loaded in Foundry.
